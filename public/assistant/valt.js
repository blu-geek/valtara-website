/*!
 * Valt: Valtara AI's website assistant.
 *
 * One file for valtara.ai and every demo. Embed:
 *   <script src="https://valtara.ai/assistant/valt.js" data-site="omni" defer></script>
 *
 * Attributes (all optional):
 *   data-site          valtara | omni | legaly | lms | fleet | intellidoc | realtor | onboarding
 *   data-api           API base, default <script origin>/api
 *   data-wait-consent  localStorage key; stay hidden until it exists (valtara.ai's cookie banner)
 *
 * The look replicates the GoHighLevel widget it replaced, as captured from the
 * live site on 2026-12-12 (audit/valt-reference/). Rendered in a shadow root
 * so host-page CSS can't reach it. Messages are inserted as text nodes only.
 */
(function () {
  'use strict'
  if (window.ValtAssistant) return

  var script =
    document.currentScript ||
    document.querySelector('script[src*="/assistant/valt.js"]')
  var SRC = new URL((script && script.getAttribute('src')) || '/assistant/valt.js', location.href)
  var ASSETS = new URL('./', SRC).href
  var SITE = (script && script.getAttribute('data-site')) || 'valtara'
  var API = ((script && script.getAttribute('data-api')) || SRC.origin + '/api').replace(/\/$/, '')
  var WAIT_KEY = script && script.getAttribute('data-wait-consent')
  // Francis's Cal.com booking page (same one fo.valtara.ai embeds).
  var CAL_LINK = (script && script.getAttribute('data-cal')) || 'meet-fo/welcome'
  var LEAD_KEY = 'valt:lead'

  var BUDGETS = ['Under $5k', '$5k – $15k', '$15k – $50k', '$50k+', 'Not sure yet']
  var TIMELINES = ['As soon as possible', '1 – 3 months', '3 – 6 months', 'Just exploring']

  var STORE = 'valt:v1:' + SITE
  var PROMPT_SEEN = 'valt:prompted'
  var VISITED = 'valt:visited'
  var NAME_KEY = 'valt:name'
  var MAX_HISTORY = 20
  var MAX_INPUT = 400

  var TEXT = {
    heading: 'Questions?',
    prompt: 'Hi! I am Valt. How are you today?',
    revisit: 'Awesome! Welcome back{{name}}, how may I be of help to you today?',
    welcome: 'Hello! I am Valt, how may I be of help?',
    placeholder: 'Type a message',
    send: 'Send',
    formIntro: "Share a few details about your project and we'll come back with an estimate.",
    // Was GHL's SMS/e-mail consent line; Valt only emails (2026-12-21).
    legal: 'By submitting, you agree that Valtara AI may contact you by email about this request. Privacy: valtara.ai/legal/privacy',
    thanks: 'Thank You!',
    success: 'One of our representatives will contact you shortly.',
    successAck: 'One of our representatives will contact you shortly. We have emailed you a confirmation.',
    nextBook: 'Next step: pick a time below to walk through your project with us.',
    bookIntro: 'Pick a time that works for you.',
    booked: "You're booked! Check your email for the confirmation and meeting details.",
    calFallback: 'Calendar not loading?',
    calOpen: 'Open it in a new tab',
    notice: "Chats are processed by our AI provider and logged to improve answers. Please don't share sensitive information.",
    busy: "You're sending messages quickly. Give me a moment, then try again.",
    offline: "I can't connect right now. Please email info@valtara.ai or call +1 (306) 900-0830.",
    formError: "That didn't go through. Please check your details and try again, or email info@valtara.ai.",
  }

  var COUNTRIES = [
    ['CA', '+1', 'Canada'], ['US', '+1', 'United States'], ['GB', '+44', 'United Kingdom'],
    ['NG', '+234', 'Nigeria'], ['IN', '+91', 'India'], ['AU', '+61', 'Australia'],
    ['GH', '+233', 'Ghana'], ['KE', '+254', 'Kenya'], ['ZA', '+27', 'South Africa'],
    ['IE', '+353', 'Ireland'], ['DE', '+49', 'Germany'], ['FR', '+33', 'France'],
    ['AE', '+971', 'United Arab Emirates'], ['PH', '+63', 'Philippines'], ['MX', '+52', 'Mexico'],
  ]

  // ---------- storage (best effort: private mode can throw) ----------
  function sget(store, key) { try { return store.getItem(key) } catch (e) { return null } }
  function sset(store, key, val) { try { store.setItem(key, val) } catch (e) { /* ignore */ } }
  function loadHistory() {
    try { var v = JSON.parse(sget(sessionStorage, STORE) || '[]'); return Array.isArray(v) ? v : [] } catch (e) { return [] }
  }
  function saveHistory() { sset(sessionStorage, STORE, JSON.stringify(history.slice(-MAX_HISTORY))) }

  // ---------- helpers ----------
  function el(tag, attrs, children) {
    var node = document.createElement(tag)
    if (attrs) for (var k in attrs) {
      if (k === 'class') node.className = attrs[k]
      else if (k === 'text') node.textContent = attrs[k]
      else if (k.indexOf('on') === 0) node.addEventListener(k.slice(2), attrs[k])
      else node.setAttribute(k, attrs[k])
    }
    ;(children || []).forEach(function (c) { if (c) node.appendChild(c) })
    return node
  }
  function svg(path, size, vb) {
    var ns = 'http://www.w3.org/2000/svg'
    var s = document.createElementNS(ns, 'svg')
    s.setAttribute('viewBox', vb || '0 0 24 24'); s.setAttribute('width', size); s.setAttribute('height', size)
    s.setAttribute('aria-hidden', 'true'); s.setAttribute('focusable', 'false')
    var p = document.createElementNS(ns, 'path'); p.setAttribute('d', path)
    s.appendChild(p); return s
  }
  var ICON_CLOSE = 'M1 1l8 8M9 1L1 9'
  var ICON_CHEVRON = 'M6 9l6 6 6-6'
  var ICON_SEND = 'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z'

  function stamp(ts) {
    var d = new Date(ts)
    var mon = d.toLocaleString('en-US', { month: 'short' })
    var h = d.getHours() % 12 || 12
    var m = d.getMinutes()
    return mon + ' ' + d.getDate() + ', ' + (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m + ' ' + (d.getHours() < 12 ? 'am' : 'pm')
  }

  // Text with emails, phone numbers and web links made clickable. No HTML parsing.
  var LINK_RE = /([\w.+-]+@[\w-]+\.[\w.]+)|(\+?1?\s?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4})|((?:https?:\/\/)?(?:[\w-]+\.)*(?:valtara\.ai|cal\.com)(?:\/[^\s,)]*)?)/gi
  function linkify(parent, text) {
    var last = 0, m
    LINK_RE.lastIndex = 0
    while ((m = LINK_RE.exec(text))) {
      var raw = m[0].replace(/[.,;:!?]+$/, '')
      if (m.index > last) parent.appendChild(document.createTextNode(text.slice(last, m.index)))
      var href
      if (m[1]) href = 'mailto:' + raw
      else if (m[2]) href = 'tel:+' + (raw.replace(/\D/g, '').length === 10 ? '1' : '') + raw.replace(/\D/g, '')
      else href = /^https?:/i.test(raw) ? raw : 'https://' + raw
      var a = el('a', { href: href, text: raw })
      if (!m[1] && !m[2]) { a.target = '_blank'; a.rel = 'noopener' }
      parent.appendChild(a)
      last = m.index + raw.length
      LINK_RE.lastIndex = last
    }
    if (last < text.length) parent.appendChild(document.createTextNode(text.slice(last)))
  }

  // Short two-note chime for incoming replies (GHL: play-notification-sound).
  var audio
  function chime() {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)()
      var t = audio.currentTime
      ;[880, 1320].forEach(function (f, i) {
        var o = audio.createOscillator(), g = audio.createGain()
        o.type = 'sine'; o.frequency.value = f
        g.gain.setValueAtTime(0.0001, t + i * 0.09)
        g.gain.exponentialRampToValueAtTime(0.08, t + i * 0.09 + 0.01)
        g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.09 + 0.18)
        o.connect(g).connect(audio.destination)
        o.start(t + i * 0.09); o.stop(t + i * 0.09 + 0.2)
      })
    } catch (e) { /* no audio */ }
  }

  // ---------- styles (tokens captured from the live GHL widget) ----------
  var CSS = [
    ':host{all:initial}',
    '*{box-sizing:border-box}',
    '.root{position:fixed;right:20px;bottom:20px;z-index:2147483000;font-family:"Valt Roboto",Roboto,"Helvetica Neue",Arial,sans-serif;font-size:16px;line-height:normal;color:#F2F4F7;-webkit-font-smoothing:antialiased}',
    '.root[hidden]{display:none}',
    'button{font:inherit;cursor:pointer;border:0;background:none;color:inherit;padding:0;margin:0}',
    'img.av{display:block;border-radius:200px;object-fit:cover;background:#F2F4F7}',
    /* launcher */
    '.bubble{position:relative;width:58px;height:58px;border-radius:50%;background:#DE2FD3;display:flex;align-items:center;justify-content:center;transition:transform .15s ease}',
    '.bubble:hover{transform:scale(1.05)}',
    '.bubble:focus-visible,.x:focus-visible,.hclose:focus-visible,.send:focus-visible{outline:2px solid #fff;outline-offset:2px}',
    '.bubble img.av{width:40px;height:40px}',
    /* prompt card */
    '.prompt{position:absolute;right:0;bottom:78px;width:301px;min-height:72px;background:#211D1D;border-radius:8px;box-shadow:0 8px 20px 0 rgba(0,0,0,.24);display:flex;align-items:flex-start;gap:12px;padding:14px 32px 14px 12px;cursor:pointer;animation:rise .25s ease}',
    '.prompt img.av{width:40px;height:40px;flex:none}',
    '.prompt p{margin:-2px 0 0;font-size:16px;line-height:24px;color:#F2F4F7}',
    '.x{position:absolute;top:12px;right:12px;width:16px;height:20px;display:flex;align-items:center;justify-content:center;color:#F2F4F7}',
    '.x svg{stroke:currentColor;stroke-width:1.6;fill:none}',
    /* panel */
    '.panel{position:absolute;right:0;bottom:70px;width:340px;height:598px;max-width:calc(100vw - 40px);max-height:calc(100vh - 114px);background:#211D1D;border-radius:12px;box-shadow:0 10px 20px 0 rgba(0,0,0,.2);display:flex;flex-direction:column;overflow:hidden;animation:rise .2s ease}',
    '@supports (height:100svh){.panel{max-height:calc(100svh - 114px)}}',
    '.panel[hidden],.prompt[hidden]{display:none}',
    '.head{position:relative;flex:none;height:72px;padding:12px;border-radius:12px 12px 0 0;background:linear-gradient(270deg,#DE2FD3 0%,#AB00A0 100%);display:flex;align-items:center;justify-content:center}',
    '.head .ring{position:absolute;left:12px;top:12px;width:50px;height:50px;border:2px solid #211D1D;border-radius:200px;overflow:hidden;background:#F2F4F7}',
    '.head .ring img.av{width:46px;height:46px}',
    '.head h2{margin:0;font-size:16px;font-weight:500;color:#FFFFFF;letter-spacing:.1px}',
    '.hclose{position:absolute;right:12px;top:22px;width:43px;height:28px;display:flex;align-items:center;justify-content:center;color:#FFFFFF}',
    '.hclose svg{stroke:currentColor;stroke-width:2;fill:none;stroke-linecap:round;stroke-linejoin:round}',
    '.log{flex:1;overflow-y:auto;padding:0 0 12px;overscroll-behavior:contain}',
    '.row{display:flex;align-items:flex-start;gap:7px;padding:6px 16px}',
    '.row img.av{width:32px;height:32px;flex:none;margin-top:6px}',
    '.row.out{justify-content:flex-end}',
    '.msg{position:relative;max-width:240px;min-width:128px;background:#F2F4F7;color:#111828;border-radius:0 8px 8px;padding:14px 14px 24px;font-size:14px;line-height:20px;white-space:pre-wrap;overflow-wrap:anywhere}',
    '.row.out .msg{border-radius:8px 0 8px 8px;color:rgba(17,24,40,.96)}',
    '.msg a{color:#AB00A0;text-decoration:underline}',
    '.ts{position:absolute;right:9px;bottom:8px;font-size:11px;line-height:12px;color:#111828;padding-right:4px;white-space:nowrap}',
    '.typing{display:flex;gap:4px;padding:6px 0 0}',
    '.typing i{width:7px;height:7px;border-radius:50%;background:#111828;opacity:.35;animation:blink 1.2s infinite}',
    '.typing i:nth-child(2){animation-delay:.2s}.typing i:nth-child(3){animation-delay:.4s}',
    /* contact card */
    '.cardwrap{padding:4px 16px 6px 55px}',
    '.card{background:#FFFFFF;border-radius:4px;padding:10px}',
    '.field{display:flex;align-items:center;height:38px;border:1px solid #D0D5DD;border-radius:8px;margin-bottom:10px;background:#fff;position:relative}',
    '.field:last-child{margin-bottom:0}',
    '.field input{flex:1;min-width:0;height:36px;border:0;outline:0;background:transparent;padding:8px;font:inherit;font-size:14px;line-height:20px;color:#333333}',
    '.field input::placeholder{color:#667085}',
    '.field:focus-within{border-color:#DE2FD3}',
    '.field.bad{border-color:#F04438}',
    '.cc{position:relative;flex:none;width:44px;height:36px;display:flex;align-items:center;justify-content:center;gap:3px;font-size:16px;color:#333}',
    '.cc span.car{font-size:8px;color:#555}',
    '.cc select{position:absolute;inset:0;opacity:0;cursor:pointer;font-size:16px}',
    '.consent{margin-top:10px;background:#F2F4F7;border-radius:4px;padding:12px 12px 14px;display:flex;gap:10px;align-items:flex-start;color:#111828;font-size:12px;line-height:17px}',
    '.consent input{flex:none;width:16px;height:16px;margin:1px 0 0;accent-color:#DE2FD3}',
    '.consent.bad{outline:1px solid #F04438}',
    '.hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}',
    '.field.area{height:auto;align-items:stretch}',
    '.field textarea{flex:1;min-height:76px;border:0;outline:0;background:transparent;padding:8px;font:inherit;font-size:14px;line-height:20px;color:#333333;resize:vertical}',
    '.field textarea::placeholder{color:#667085}',
    '.field select.plain{flex:1;min-width:0;height:36px;border:0;outline:0;background:transparent;padding:0 6px;font:inherit;font-size:14px;color:#333333}',
    '.field select.plain.empty{color:#667085}',
    '.pair{display:flex;gap:8px;margin-bottom:10px}.pair .field{flex:1;min-width:0;margin-bottom:0}',
    /* booking card (Cal.com) */
    '.bookwrap{padding:4px 12px 6px}',
    '.book{background:#141414;border:1px solid rgba(242,244,247,.12);border-radius:8px;overflow:hidden}',
    '.book iframe{display:block;width:100%;height:400px;border:0;background:#141414}',
    '.book p{margin:0;padding:8px 10px;font-size:12px;line-height:16px;color:rgba(242,244,247,.75);text-align:center}',
    '.book a{color:#F2F4F7;text-decoration:underline}',
    '@media (max-width:767px){.book iframe{height:380px}}',
    '.formrow{display:flex;justify-content:flex-end;padding-top:10px}',
    '.send{height:44px;min-width:104px;padding:0 16px;border-radius:6px;background:#808D95;color:#fff;font-size:16px;font-weight:500;display:inline-flex;align-items:center;justify-content:center;gap:6px;transition:background .15s}',
    '.send.on{background:#DE2FD3}',
    '.send svg{stroke:currentColor;stroke-width:2;fill:none;stroke-linejoin:round;stroke-linecap:round}',
    '.send[disabled]{cursor:default}',
    /* composer */
    '.composer{flex:none;padding:10px 12px 8px;border-top:1px solid rgba(242,244,247,.08)}',
    '.composer form{display:flex;gap:8px;align-items:center}',
    '.composer .field{flex:1;margin:0;height:44px;border-color:#D0D5DD}',
    '.composer .field input{height:42px;padding:10px 12px}',
    '.notice{margin:8px 2px 0;font-size:11px;line-height:14px;color:rgba(242,244,247,.6)}',
    '.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
    '@keyframes rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}',
    '@keyframes blink{0%,80%,100%{opacity:.25}40%{opacity:.8}}',
    '@media (max-width:767px){.prompt{display:none}.panel{bottom:70px;max-height:calc(100vh - 114px)}}',
    '@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}',
    '@media print{.root{display:none}}',
  ].join('\n')

  // Fonts must be declared in the document, not the shadow root.
  function installFont() {
    if (document.getElementById('valt-font')) return
    var s = document.createElement('style')
    s.id = 'valt-font'
    s.textContent = '@font-face{font-family:"Valt Roboto";font-style:normal;font-weight:100 900;font-display:swap;src:url("' + ASSETS + 'roboto-latin.woff2") format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}'
    document.head.appendChild(s)
  }

  // ---------- state ----------
  // [{role:'user'|'assistant', text, ts, kind?:'welcome'|'reply'|'system'|'form'|'thanks'|'book'|'booked'}]
  var history = loadHistory()
  var host, root, panel, promptCard, log, input, sendBtn, liveRegion
  var open = false, busy = false, formShown = false, leadSent = false, booked = false
  // Lead topic tag. Private AI leads are "private-ai": set when the chat
  // starts on that page, or when /api/chat flags the conversation.
  var leadTopic = /^\/solutions\/private-ai\b/.test(location.pathname) ? 'private-ai' : ''
  history.forEach(function (m) {
    if (m.kind === 'form') formShown = true
    if (m.kind === 'thanks') leadSent = true
    if (m.kind === 'booked') booked = true
  })
  // Only the newest calendar card stays live; earlier ones collapse to a link.
  function latestBookTs() {
    for (var i = history.length - 1; i >= 0; i--) if (history[i].kind === 'book') return history[i].ts
    return 0
  }

  function avatar(size) {
    return el('img', {
      class: 'av', alt: '', width: String(size), height: String(size), decoding: 'async',
      src: ASSETS + (size > 48 ? 'valt-192.jpg' : 'valt-96.jpg'),
      srcset: ASSETS + 'valt-96.jpg 96w, ' + ASSETS + 'valt-192.jpg 192w',
      sizes: size + 'px',
    })
  }

  function build() {
    installFont()
    host = document.createElement('div')
    host.setAttribute('data-assistant', 'valt')
    var shadow = host.attachShadow({ mode: 'open' })
    shadow.appendChild(el('style', { text: CSS }))

    root = el('div', { class: 'root' })

    // Prompt card
    var promptText = el('p')
    promptCard = el('div', { class: 'prompt', hidden: '', role: 'button', tabindex: '0', 'aria-label': 'Open chat with Valt' }, [
      avatar(40), promptText,
      el('button', { class: 'x', type: 'button', 'aria-label': 'Dismiss', onclick: function (e) { e.stopPropagation(); hidePrompt() } }, [svg(ICON_CLOSE, 10, '0 0 10 10')]),
    ])
    promptCard.addEventListener('click', function () { setOpen(true) })
    promptCard.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(true) } })
    promptCard._text = promptText

    // Panel
    log = el('div', { class: 'log', role: 'log', 'aria-live': 'polite' })
    input = el('input', { type: 'text', maxlength: String(MAX_INPUT), placeholder: TEXT.placeholder, 'aria-label': 'Message Valt', autocomplete: 'off' })
    sendBtn = el('button', { class: 'send', type: 'submit', disabled: '' }, [el('span', { text: TEXT.send }), svg(ICON_SEND, 18)])
    input.addEventListener('input', function () { toggleSend(sendBtn, !!input.value.trim() && !busy) })
    var form = el('form', { onsubmit: function (e) { e.preventDefault(); ask() } }, [
      el('div', { class: 'field' }, [input]), sendBtn,
    ])
    panel = el('div', { class: 'panel', hidden: '', role: 'dialog', 'aria-label': 'Chat with Valt' }, [
      el('div', { class: 'head' }, [
        el('div', { class: 'ring' }, [avatar(46)]),
        el('h2', { text: TEXT.heading }),
        el('button', { class: 'hclose', type: 'button', 'aria-label': 'Close chat', onclick: function () { setOpen(false) } }, [svg(ICON_CHEVRON, 22)]),
      ]),
      log,
      el('div', { class: 'composer' }, [form, el('p', { class: 'notice', text: TEXT.notice })]),
    ])
    panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setOpen(false); bubble.focus() } })

    var bubble = el('button', { class: 'bubble', type: 'button', 'aria-label': 'Chat with Valt', 'aria-expanded': 'false', onclick: function () { setOpen(!open) } }, [avatar(40)])
    root._bubble = bubble
    liveRegion = el('div', { class: 'sr', 'aria-live': 'polite' })

    root.appendChild(promptCard)
    root.appendChild(panel)
    root.appendChild(bubble)
    root.appendChild(liveRegion)
    shadow.appendChild(root)
    document.body.appendChild(host)
  }

  function toggleSend(btn, on) {
    btn.classList.toggle('on', on)
    if (on) btn.removeAttribute('disabled'); else btn.setAttribute('disabled', '')
  }

  // ---------- rendering ----------
  function renderAll() {
    log.textContent = ''
    if (!history.length || history[0].kind !== 'welcome') {
      history.unshift({ role: 'assistant', text: TEXT.welcome, ts: Date.now(), kind: 'welcome' })
      saveHistory()
    }
    history.forEach(function (m) { renderItem(m) })
    scroll()
  }

  function renderItem(m) {
    if (m.kind === 'form') {
      renderBubble({ role: 'assistant', text: TEXT.formIntro, ts: m.ts })
      if (!leadSent) log.appendChild(projectCard(m))
      return
    }
    if (m.kind === 'thanks') {
      renderBubble({ role: 'assistant', text: TEXT.thanks, ts: m.ts })
      renderBubble({ role: 'assistant', text: m.text || TEXT.success, ts: m.ts })
      return
    }
    if (m.kind === 'book') {
      renderBubble({ role: 'assistant', text: m.text || TEXT.bookIntro, ts: m.ts })
      if (booked || m.ts !== latestBookTs()) {
        if (!booked) renderBubble({ role: 'assistant', text: 'cal.com/' + CAL_LINK, ts: m.ts })
      } else {
        log.appendChild(bookingCard())
      }
      return
    }
    renderBubble(m)
  }

  function renderBubble(m) {
    var bubble = el('div', { class: 'msg' })
    linkify(bubble, m.text)
    bubble.appendChild(el('span', { class: 'ts', text: stamp(m.ts) }))
    var row = m.role === 'user'
      ? el('div', { class: 'row out' }, [bubble])
      : el('div', { class: 'row' }, [avatar(32), bubble])
    log.appendChild(row)
    return row
  }

  function typingRow() {
    var dots = el('div', { class: 'typing', 'aria-label': 'Valt is typing' }, [el('i'), el('i'), el('i')])
    var bubble = el('div', { class: 'msg' }, [dots])
    bubble.style.padding = '12px 14px'
    return el('div', { class: 'row' }, [avatar(32), bubble])
  }

  function scroll() { log.scrollTop = log.scrollHeight }

  // ---------- project form (pricing / estimates), GHL contact-card look ----------
  // Pricing questions land here: the visitor describes the project, the lead is
  // stored (api/lead.js), then the Cal.com calendar opens with their details
  // filled in, so the estimate request flows straight into a booked call.
  function projectCard(m) {
    var name = el('input', { type: 'text', name: 'name', placeholder: 'Name *', autocomplete: 'name', maxlength: '120', 'aria-label': 'Name' })
    var email = el('input', { type: 'email', name: 'email', placeholder: 'E-mail *', autocomplete: 'email', maxlength: '200', 'aria-label': 'E-mail' })
    var cc = el('select', { 'aria-label': 'Country code' })
    COUNTRIES.forEach(function (c) { cc.appendChild(el('option', { value: c[0], text: flag(c[0]) + '  ' + c[2] + ' ' + c[1] })) })
    var ccShown = el('span', { text: flag('CA') })
    cc.addEventListener('change', function () { ccShown.textContent = flag(cc.value) })
    var phone = el('input', { type: 'tel', name: 'phone', placeholder: 'Phone', autocomplete: 'tel-national', maxlength: '20', 'aria-label': 'Phone (optional)', style: 'padding-left:4px' })
    var org = el('input', { type: 'text', name: 'org', placeholder: 'Company', autocomplete: 'organization', maxlength: '160', 'aria-label': 'Company (optional)' })
    var details = el('textarea', { name: 'message', rows: '3', maxlength: '1500', placeholder: 'Project details * (what you want to build or automate)', 'aria-label': 'Project details' })
    var budget = choice('Budget', BUDGETS)
    var timeline = choice('Timeline', TIMELINES)
    var hp = el('input', { class: 'hp', type: 'text', name: 'website', tabindex: '-1', autocomplete: 'off', 'aria-hidden': 'true' })
    var agree = el('input', { type: 'checkbox', 'aria-label': 'I agree' })
    var fName = el('div', { class: 'field' }, [name])
    var fEmail = el('div', { class: 'field' }, [email])
    var fPhone = el('div', { class: 'field' }, [el('label', { class: 'cc' }, [ccShown, el('span', { class: 'car', text: '▼' }), cc]), phone])
    var fDetails = el('div', { class: 'field area' }, [details])
    var consent = el('label', { class: 'consent' }, [agree, el('span', { text: TEXT.legal })])
    var btn = el('button', { class: 'send', type: 'submit', disabled: '' }, [el('span', { text: TEXT.send }), svg(ICON_SEND, 18)])
    var err = el('p', { class: 'notice', role: 'alert', style: 'color:#FDA29B;margin:8px 0 0', hidden: '' })

    function valid() {
      var okName = name.value.trim().length > 0
      var okEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value.trim())
      var digits = phone.value.replace(/\D/g, '').length
      var okPhone = digits === 0 || digits >= 7
      var okDetails = details.value.trim().length > 0
      return { all: okName && okEmail && okPhone && okDetails && agree.checked, okName: okName, okEmail: okEmail, okPhone: okPhone, okDetails: okDetails }
    }
    function refresh() { toggleSend(btn, valid().all) }
    ;[name, email, phone, details].forEach(function (i) { i.addEventListener('input', refresh) })
    agree.addEventListener('change', refresh)
    refresh()

    var form = el('form', { novalidate: '' }, [
      el('div', { class: 'card' }, [
        fName, fEmail, fPhone,
        el('div', { class: 'field' }, [org]),
        fDetails,
        el('div', { class: 'pair' }, [budget.field, timeline.field]),
        hp,
      ]),
      consent,
      err,
      el('div', { class: 'formrow' }, [btn]),
    ])
    form.addEventListener('submit', function (e) {
      e.preventDefault()
      var v = valid()
      fName.classList.toggle('bad', !v.okName); fEmail.classList.toggle('bad', !v.okEmail)
      fPhone.classList.toggle('bad', !v.okPhone); fDetails.classList.toggle('bad', !v.okDetails)
      consent.classList.toggle('bad', !agree.checked)
      if (!v.all) return
      toggleSend(btn, false)
      err.hidden = true
      var dial = (COUNTRIES.filter(function (c) { return c[0] === cc.value })[0] || COUNTRIES[0])[1]
      var lead = {
        name: name.value.trim(), email: email.value.trim(),
        phone: phone.value.trim() ? dial + ' ' + phone.value.trim() : '',
        org: org.value.trim(), topic: leadTopic || 'Pricing / estimate request',
        message: details.value.trim() + '\n\n--- Chat ---\n' + transcript(),
        budget: budget.select.value, timeline: timeline.select.value,
        consent: true, source: 'chat', site: SITE, website: hp.value,
      }
      fetch(API + '/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lead),
      }).then(function (r) {
        if (!r.ok) throw new Error(String(r.status))
        return r.json().catch(function () { return {} })
      }).then(function (res) {
        leadSent = true
        sset(localStorage, NAME_KEY, lead.name.split(/\s+/)[0].slice(0, 40))
        // Prefill for the calendar: who they are and what they want scoped.
        var notes = 'Estimate request: ' + details.value.trim().slice(0, 300) +
          (lead.budget ? ' | Budget: ' + lead.budget : '') + (lead.timeline ? ' | Timeline: ' + lead.timeline : '') +
          (lead.org ? ' | ' + lead.org : '')
        sset(sessionStorage, LEAD_KEY, JSON.stringify({ name: lead.name, email: lead.email, notes: notes }))
        wrap.remove()
        push({ role: 'assistant', text: res && res.ack ? TEXT.successAck : TEXT.success, ts: Date.now(), kind: 'thanks' })
        showBooking(TEXT.nextBook)
      }).catch(function () {
        err.textContent = TEXT.formError
        err.hidden = false
        refresh()
      })
    })
    var wrap = el('div', { class: 'cardwrap' }, [form])
    return wrap
  }

  function choice(label, options) {
    var select = el('select', { class: 'plain empty', 'aria-label': label + ' (optional)' })
    select.appendChild(el('option', { value: '', text: label }))
    options.forEach(function (o) { select.appendChild(el('option', { value: o, text: o })) })
    select.addEventListener('change', function () { select.classList.toggle('empty', !select.value) })
    return { select: select, field: el('div', { class: 'field' }, [select]) }
  }

  // ---------- booking card (Cal.com inline) ----------
  // A plain iframe: Cal's embed.js looks elements up in the page document and
  // can't reach into Valt's shadow root. Cal.com frames post their booking
  // events to the parent window, which onCalMessage below listens for.
  function calUrl(embed) {
    var lead = null
    try { lead = JSON.parse(sget(sessionStorage, LEAD_KEY) || 'null') } catch (e) { lead = null }
    var q = []
    if (lead) {
      if (lead.name) q.push('name=' + encodeURIComponent(lead.name))
      if (lead.email) q.push('email=' + encodeURIComponent(lead.email))
      if (lead.notes) q.push('notes=' + encodeURIComponent(lead.notes))
    }
    if (embed) q.push('embed=true', 'theme=dark', 'layout=month_view')
    return 'https://cal.com/' + CAL_LINK + (q.length ? '?' + q.join('&') : '')
  }

  function bookingCard() {
    var frame = el('iframe', { title: 'Book a call with Valtara AI', src: calUrl(true), loading: 'lazy', allow: 'payment' })
    var fallback = el('p', {}, [
      document.createTextNode(TEXT.calFallback + ' '),
      el('a', { href: calUrl(false), target: '_blank', rel: 'noopener', text: TEXT.calOpen }),
    ])
    return el('div', { class: 'bookwrap' }, [el('div', { class: 'book' }, [frame, fallback])])
  }

  function showBooking(text) {
    if (booked) return
    // Replace an earlier live calendar rather than stacking iframes.
    if (log) log.querySelectorAll('.bookwrap').forEach(function (n) { n.remove() })
    push({ role: 'assistant', text: text || TEXT.bookIntro, ts: Date.now(), kind: 'book' })
  }

  function onCalMessage(e) {
    if (!/^https:\/\/([\w-]+\.)?cal\.com$/.test(e.origin || '')) return
    var d = e.data || {}
    var t = d.type || (d.data && d.data.type) || ''
    if (typeof t !== 'string' || !/bookingSuccessful/.test(t) || booked) return
    booked = true
    if (log) log.querySelectorAll('.bookwrap').forEach(function (n) { n.remove() })
    push({ role: 'assistant', text: TEXT.booked, ts: Date.now(), kind: 'booked' })
  }
  window.addEventListener('message', onCalMessage)

  function flag(code) {
    return code.replace(/./g, function (ch) { return String.fromCodePoint(127397 + ch.charCodeAt(0)) })
  }

  // The visitor's side of the chat, for the lead email.
  function transcript() {
    return history.filter(function (m) { return !m.kind || m.kind === 'reply' }).slice(-8)
      .map(function (m) { return (m.role === 'user' ? 'Visitor: ' : 'Valt: ') + m.text }).join('\n').slice(0, 1500)
  }

  // ---------- chat ----------
  function push(m) {
    history.push(m)
    if (history.length > MAX_HISTORY + 1) history = [history[0]].concat(history.slice(-MAX_HISTORY))
    saveHistory()
    var before = log.children.length
    renderItem(m)
    // Cards (project form, calendar) scroll in from their top, so the intro
    // line and first fields are visible; plain messages pin to the bottom.
    var first = log.children[before]
    if ((m.kind === 'form' || m.kind === 'book') && first) log.scrollTop = Math.max(0, first.offsetTop - log.offsetTop - 8)
    else scroll()
    if (m.role === 'assistant') {
      liveRegion.textContent = m.kind === 'thanks' ? TEXT.thanks + ' ' + (m.text || TEXT.success) : m.text
      if (open && m.kind !== 'form' && m.kind !== 'book') chime()
    }
  }

  function showForm(topic) {
    if (leadSent) return
    // Asked again: drop the old unfinished form and show a fresh one at the bottom.
    if (formShown && log) log.querySelectorAll('.cardwrap').forEach(function (n) { n.remove() })
    formShown = true
    push({ role: 'assistant', text: TEXT.formIntro, ts: Date.now(), kind: 'form', topic: (topic || '').slice(0, 160) })
  }

  function ask() {
    var text = input.value.trim().slice(0, MAX_INPUT)
    if (!text || busy) return
    input.value = ''
    busy = true
    toggleSend(sendBtn, false)
    push({ role: 'user', text: text, ts: Date.now() })
    var typing = typingRow()
    log.appendChild(typing); scroll()

    var messages = history
      .filter(function (m) { return m.role === 'user' || m.kind === 'reply' })
      .map(function (m) { return { role: m.role, content: m.text } })

    fetch(API + '/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: messages, site: SITE }),
    }).then(function (r) {
      if (r.status === 429) return { reply: TEXT.busy }
      if (!r.ok) throw new Error(String(r.status))
      return r.json()
    }).then(function (data) {
      typing.remove()
      push({ role: 'assistant', text: String(data.reply || TEXT.offline), ts: Date.now(), kind: data.reply && data.reply !== TEXT.busy ? 'reply' : 'system' })
      // Booking intent opens the calendar now; pricing gets the project form,
      // unless they already sent it, in which case go straight to the calendar.
      // Topic tag from the API (e.g. "private-ai"); sticks for the session.
      if (data.topic && typeof data.topic === 'string') leadTopic = data.topic.slice(0, 40)
      if (data.action === 'book') showBooking()
      else if (data.action === 'quote') { if (leadSent) showBooking(TEXT.nextBook); else showForm(text) }
    }).catch(function () {
      typing.remove()
      push({ role: 'assistant', text: TEXT.offline, ts: Date.now(), kind: 'system' })
    }).then(function () {
      busy = false
      toggleSend(sendBtn, !!input.value.trim())
      input.focus()
    })
  }

  // ---------- open / prompt ----------
  function setOpen(v) {
    open = v
    panel.hidden = !v
    root._bubble.setAttribute('aria-expanded', String(v))
    if (v) {
      hidePrompt()
      renderAll()
      setTimeout(function () { input.focus() }, 30)
    }
  }

  function hidePrompt() {
    promptCard.hidden = true
    sset(sessionStorage, PROMPT_SEEN, '1')
  }

  function maybePrompt() {
    if (open || sget(sessionStorage, PROMPT_SEEN) || window.matchMedia('(max-width: 767px)').matches) return
    var returning = sget(localStorage, VISITED)
    var name = sget(localStorage, NAME_KEY)
    promptCard._text.textContent = returning
      ? TEXT.revisit.replace('{{name}}', name ? ' ' + name : '')
      : TEXT.prompt
    promptCard.hidden = false
    sset(sessionStorage, PROMPT_SEEN, '1')
  }

  // ---------- boot ----------
  var started = false
  function start() {
    if (started || !document.body) return
    started = true
    build()
    setTimeout(function () {
      maybePrompt()
      sset(localStorage, VISITED, '1')
    }, 3500)
  }

  function consentSettled() { return !WAIT_KEY || sget(localStorage, WAIT_KEY) !== null }
  function onConsent() { if (consentSettled()) { window.removeEventListener('valtara-consent-updated', onConsent); start() } }

  window.ValtAssistant = {
    open: function () { start(); setOpen(true) },
    close: function () { if (started) setOpen(false) },
    destroy: function () {
      window.removeEventListener('valtara-consent-updated', onConsent)
      window.removeEventListener('message', onCalMessage)
      if (host) host.remove()
      started = false; host = null; open = false
      delete window.ValtAssistant
    },
  }

  function boot() {
    if (consentSettled()) start()
    else window.addEventListener('valtara-consent-updated', onConsent)
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot)
  else boot()
})()
