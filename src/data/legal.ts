// Valtara's public policies, rendered by src/pages/LegalPage.tsx at
// /legal/:slug and listed at /legal.
//
// Rebuilt 2026-12-21 from the Aug 2025 drafts in the Digital Minute Book
// (Legal/ and Legal/GDPR/), which were hosted on GoHighLevel at
// legal.valtara.ai until the GHL account was terminated (2026-12-12).
// What changed: GHL, Webflow Analytics, OneTrust/Cookiebot and 1Prompt are
// gone; Vercel, Supabase, SendGrid, Anthropic (Valt), Cal.com and GA4 behind
// consent are named; Canadian law (PIPEDA, Quebec Law 25, CASL) leads, GDPR
// and UK GDPR apply where they reach; the GDPR Compliance Statement is folded
// into the Privacy Policy; the API Integration & Dependency Policy became
// Third-Party Services; Valtify (private AI) is covered; the home street
// address is removed.
//
// Copy rules: describe what we do, never certify. No "compliant with",
// "guarantee", uptime figures or certifications. Every vendor named here must
// be one Valtara actually uses. DRAFT: counsel review before production.
//
// Inline links: write [label](/path) or [label](https://...) or
// [label](mailto:...). LegalPage renders them; nothing else is parsed.

export const LEGAL_UPDATED = 'December 21, 2026'
export const LEGAL_EMAIL = 'info@valtara.ai'
export const LEGAL_ENTITY = 'Valtara Inc.'
export const LEGAL_LOCATION = 'Saskatoon, Saskatchewan, Canada'

// Block kinds mirror the components of the Aug 2025 legal.valtara.ai pages
// (Digital Minute Book/Legal/GDPR/*.html), which LegalPage reproduces:
// table → card grid (provider-item / right-item), accent → left-bordered
// cards (legal-basis), rows → retention-table, highlight → navy
// highlight-box, box → info box (legal-section), warning → warning-box.
export interface LegalCard {
  title: string
  text: string
}

export type LegalBlock =
  | { kind: 'p'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'table'; head: string[]; rows: string[][] }
  | { kind: 'accent'; cards: LegalCard[] }
  | { kind: 'rows'; title: string; rows: [string, string][] }
  | { kind: 'highlight'; text: string }
  | { kind: 'box'; title: string; items: string[]; tone?: 'info' | 'warning' }

export interface LegalSection {
  id: string
  heading: string
  blocks: LegalBlock[]
}

export interface LegalDoc {
  slug: string
  title: string
  /** Header subtitle, as on the original pages ("Valtara.ai - ..."). */
  subtitle: string
  /** One line for the /legal index and the meta description. */
  summary: string
  intro: string[]
  sections: LegalSection[]
}

const p = (text: string): LegalBlock => ({ kind: 'p', text })
const list = (...items: string[]): LegalBlock => ({ kind: 'list', items })
const table = (head: string[], rows: string[][]): LegalBlock => ({
  kind: 'table',
  head,
  rows,
})

const accent = (...cards: [string, string][]): LegalBlock => ({
  kind: 'accent',
  cards: cards.map(([title, text]) => ({ title, text })),
})
const rows = (title: string, ...r: [string, string][]): LegalBlock => ({
  kind: 'rows',
  title,
  rows: r,
})
const highlight = (text: string): LegalBlock => ({ kind: 'highlight', text })
const box = (
  title: string,
  items: string[],
  tone: 'info' | 'warning' = 'info',
): LegalBlock => ({ kind: 'box', title, items, tone })

// From the Dec 2026 capability statement
// (Claude Assistant/references/capability-statement/), street address
// withheld there too ("available on request").
const companyCards = table(
  ['Item', 'Detail'],
  [
    ['Company name', `${LEGAL_ENTITY} (dba Valtara AI)`],
    [
      'Incorporation',
      'Federally incorporated in Canada, May 8, 2025; extra-provincially registered in Saskatchewan',
    ],
    ['Location', LEGAL_LOCATION],
    ['Email', `[${LEGAL_EMAIL}](mailto:${LEGAL_EMAIL})`],
  ],
)

const contactSection: LegalSection = {
  id: 'contact',
  heading: 'Contact information',
  blocks: [
    p(
      'Questions about this policy, or a request about your information? Contact us. For privacy matters, address your message to our Privacy Officer.',
    ),
    table(
      ['Item', 'Detail'],
      [
        ['Company', LEGAL_ENTITY],
        ['Location', LEGAL_LOCATION],
        ['Email', `[${LEGAL_EMAIL}](mailto:${LEGAL_EMAIL})`],
      ],
    ),
  ],
}

// ---------------------------------------------------------------------------
// Privacy Policy (absorbs the former GDPR Compliance Statement)
// ---------------------------------------------------------------------------

const privacy: LegalDoc = {
  slug: 'privacy',
  title: 'Privacy Policy',
  subtitle: 'Valtara.ai - Data Protection & Privacy',
  summary:
    'What personal information we collect, why, who processes it for us, how long we keep it, and your rights.',
  intro: [
    `${LEGAL_ENTITY} ("Valtara", "we", "us") is a Canadian company, federally incorporated and based in Saskatchewan. This policy explains how we handle personal information on valtara.ai and its subdomains (including our assessment and demo sites), in Valt, our website assistant, and when we deliver services to clients.`,
    'We follow Canada’s Personal Information Protection and Electronic Documents Act (PIPEDA). Where they apply to you, we also respect Quebec’s Law 25, the EU General Data Protection Regulation (GDPR) and the UK GDPR.',
  ],
  sections: [
    {
      id: 'about',
      heading: '1. About us',
      blocks: [
        companyCards,
        p(
          'Valtara helps organizations adopt AI responsibly by combining AI enablement, AI governance and system architecture. We advise on readiness and strategy, build generative AI, agentic and automation systems, run private models on client hardware (Valtify), and design, build and operate our own AI products.',
        ),
        p(
          'Each Valtara product (such as Bequesta, Livestockr, FinSyt and Curanatics) has its own privacy notice, which applies to that product. This policy covers valtara.ai, its subdomains and our services.',
        ),
      ],
    },
    {
      id: 'accountability',
      heading: '2. Who is responsible',
      blocks: [
        p(
          `${LEGAL_ENTITY} is responsible for the personal information described in this policy. For GDPR purposes, we are the controller of website and enquiry data.`,
        ),
        p(
          `Our Privacy Officer is accountable for this policy and for answering requests about it. Reach them at [${LEGAL_EMAIL}](mailto:${LEGAL_EMAIL}) with “Privacy” in the subject line.`,
        ),
        p(
          'When we process personal information on a client’s behalf as part of a project, the client decides what is processed and why. We act as their service provider (a processor under the GDPR), under a written agreement. See section 9.',
        ),
      ],
    },
    {
      id: 'collect',
      heading: '3. What we collect',
      blocks: [
        table(
          ['Source', 'What we collect'],
          [
            [
              'Contact form (/contact)',
              'Name, email, and optionally organization, phone, topic, budget range, timeline and your message. Also your consent choice.',
            ],
            [
              'Valt, the website assistant',
              'The questions you type and the answers Valt gives. If you choose to share them in the chat, your name, email and notes.',
            ],
            [
              'Assessment and intake sites',
              'The answers you give in a readiness or intake questionnaire, and the contact details you enter there.',
            ],
            [
              'Booking a call',
              'Cal.com collects the details you enter when you book. We receive them to prepare for and hold the meeting.',
            ],
            [
              'Analytics (only with your consent)',
              'Pages visited, approximate location, device and browser type, and how you arrived, through Google Analytics.',
            ],
            [
              'Technical and security data',
              'A one-way hash of your IP address, used to limit abuse of our forms and assistant. We do not store the IP address itself with your enquiry.',
            ],
            [
              'Email and meetings',
              'What you send us by email and what is shared during calls and project work.',
            ],
          ],
        ),
        p(
          'We do not use advertising pixels or sell personal information. We do not knowingly collect information from anyone under 18; our sites are intended for businesses and professionals.',
        ),
      ],
    },
    {
      id: 'use',
      heading: '4. Why we use it',
      blocks: [
        list(
          'To answer your enquiry, prepare proposals and hold the calls you book.',
          'To deliver and support the services you engage us for.',
          'To run Valt: generate its answers, keep the conversation going within your browser session, and pass your details to us if you ask to be contacted.',
          'To understand, with consent, how the site is used so we can improve it.',
          'To keep our sites secure and stop spam and misuse.',
          'To keep the business records the law requires (tax, accounting, contracts).',
        ),
        p(
          'We send marketing emails only to people who have agreed to receive them, as Canada’s Anti-Spam Legislation (CASL) requires, and every such email includes a way to unsubscribe. Replying to your enquiry is not marketing.',
        ),
      ],
    },
    {
      id: 'legal-basis',
      heading: '5. Consent and legal bases',
      blocks: [
        p(
          'Under PIPEDA we rely on your consent, which is express where the information is sensitive or where we ask you to tick a box, and implied where the purpose is obvious (for example, replying to an email you sent us). You can withdraw consent at any time, subject to legal or contractual limits.',
        ),
        p('If the GDPR or UK GDPR applies to you, our legal bases are:'),
        accent(
          ['Consent', 'Analytics cookies and marketing emails.'],
          [
            'Contract',
            'Answering enquiries, proposals, booking calls and delivering services, or the steps before a contract.',
          ],
          [
            'Legitimate interests',
            'Security, abuse prevention, running Valt, and improving our services. We balance these against your rights.',
          ],
          ['Legal obligation', 'Accounting, tax and legal records.'],
        ),
      ],
    },
    {
      id: 'valt',
      heading: '6. Valt, our AI assistant',
      blocks: [
        p(
          'Valt answers questions about Valtara using only the content of our website. Its replies are generated by an AI model, Anthropic’s Claude, so they can be wrong; check anything important with us directly.',
        ),
        box('How Valt handles your messages', [
          'Your messages are sent to Anthropic to generate each reply. We have not authorized Anthropic to use them to train its models.',
          'We keep a log of questions and answers, with a hashed IP address, to improve Valt and to enforce a daily usage limit. We delete the log after 90 days.',
          'The conversation itself is stored in your browser’s session storage and clears when you close the tab.',
          'Please do not share sensitive information (health, financial or government ID details) with Valt.',
        ]),
      ],
    },
    {
      id: 'share',
      heading: '7. Who we share it with',
      blocks: [
        p(
          'We share personal information only with service providers who process it for us, under contracts that require them to protect it and use it only for our purposes. The current list, with what each provider does, is on our [Third-Party Services](/legal/third-party-services) page.',
        ),
        p(
          'We may also disclose information when the law requires it, to protect our rights or safety, or as part of a merger or sale of the business, in which case the recipient must honour this policy.',
        ),
      ],
    },
    {
      id: 'transfers',
      heading: '8. Where your information is processed',
      blocks: [
        p(
          'We are based in Canada. Several of our providers process data in the United States, and some client infrastructure runs in the European Union. Information processed in another country is subject to that country’s laws, which may allow its authorities to access it.',
        ),
        p(
          'For transfers of EU or UK personal data, we rely on adequacy decisions (Canada has one for commercial organizations under PIPEDA) or on the European Commission’s Standard Contractual Clauses and the UK equivalent, as offered by our providers.',
        ),
      ],
    },
    {
      id: 'client-data',
      heading: '9. Client project data and Valtify',
      blocks: [
        p(
          'When a client shares data with us for a build, a pilot or a readiness diagnostic, we use it only to deliver that work, under a written agreement. Where personal information is involved, that agreement includes a data processing addendum (DPA) setting out instructions, security measures, subprocessors, and the return or deletion of the data at the end.',
        ),
        p(
          'With Valtify, our private AI offering, the model is fine-tuned on the client’s data and runs on hardware the client owns. The data, the trained weights and the logs stay in the client’s environment. We access that environment only as the client authorizes, for the work agreed.',
        ),
      ],
    },
    {
      id: 'retention',
      heading: '10. How long we keep it',
      blocks: [
        rows(
          'Retention periods',
          ['Enquiries and leads', 'Up to 3 years after our last interaction'],
          ['Valt question-and-answer log', '90 days'],
          ['Google Analytics data', 'No more than 14 months'],
          ['Client project data', 'As the client’s agreement and DPA specify'],
          ['Accounting and tax records', 'As the law requires (generally 6 years)'],
        ),
      ],
    },
    {
      id: 'security',
      heading: '11. How we protect it',
      blocks: [
        list(
          'Encryption in transit (HTTPS) on all our sites, and encryption at rest provided by our hosting and database providers.',
          'Access limited to the people who need it, with multi-factor authentication on the accounts that hold personal information.',
          'Database access controls: website forms can write leads, but only an authorized Valtara account can read them.',
          'Keeping what we collect to what we need for the purposes above.',
          'Written AI governance, security, privacy and incident response policies that our team and delivery partners follow.',
        ),
        p(
          'No system is perfectly secure. If a breach of security safeguards creates a real risk of significant harm, we will report it to the Office of the Privacy Commissioner of Canada and notify the people affected, as PIPEDA requires, and meet the GDPR’s notification duties where they apply.',
        ),
      ],
    },
    {
      id: 'rights',
      heading: '12. Your rights',
      blocks: [
        p('You can ask us to:'),
        table(
          ['Right', 'What it means'],
          [
            ['Access', 'Tell you what we hold about you and give you a copy'],
            ['Correction', 'Fix information that is inaccurate or incomplete'],
            ['Deletion', 'Delete it where we no longer need it or you withdraw consent'],
            ['Portability', 'Give it to you in a structured, commonly used format'],
            ['Withdraw consent', 'Stop marketing or analytics at any time'],
            ['Restriction and objection', 'Limit or object to processing (where the GDPR applies)'],
          ],
        ),
        p(
          `Email [${LEGAL_EMAIL}](mailto:${LEGAL_EMAIL}) with “Privacy request” in the subject. We may need to confirm your identity first.`,
        ),
        highlight('We respond to every privacy request within 30 days.'),
        p(
          'If you are not satisfied with our answer, you can complain to the Office of the Privacy Commissioner of Canada (priv.gc.ca), Quebec’s Commission d’accès à l’information, or, in the EU or UK, your local data protection authority.',
        ),
      ],
    },
    {
      id: 'cookies',
      heading: '13. Cookies',
      blocks: [
        p(
          'We ask before setting any non-essential cookie, and you can change your choice at any time with the “Cookie settings” link in our footer. Details are in our [Cookie Policy](/legal/cookies).',
        ),
      ],
    },
    {
      id: 'changes',
      heading: '14. Changes to this policy',
      blocks: [
        p(
          'We will update this page when our practices change and revise the date at the top. If a change materially affects how we use information we already hold, we will tell you before it takes effect, by email where we have it.',
        ),
      ],
    },
    contactSection,
  ],
}

// ---------------------------------------------------------------------------
// Terms of Service
// ---------------------------------------------------------------------------

const terms: LegalDoc = {
  slug: 'terms',
  title: 'Terms of Service',
  subtitle: 'Valtara.ai - Legal Agreement',
  summary:
    'The terms for using valtara.ai, its subdomains, Valt and our demos, and how they relate to client agreements.',
  intro: [
    `These terms govern your use of valtara.ai, its subdomains, Valt (our website assistant) and our demos and prototypes (together, the "Sites"), operated by ${LEGAL_ENTITY} ("Valtara", "we", "us"). By using the Sites you agree to them. If you do not agree, please do not use the Sites.`,
    'Paid work, such as advisory engagements, builds, pilots, Valtify deployments and product subscriptions, is governed by a separate written agreement (a proposal, statement of work or master services agreement). If that agreement conflicts with these terms, the agreement wins.',
  ],
  sections: [
    {
      id: 'about',
      heading: '1. What we offer',
      blocks: [
        p(
          'Valtara helps organizations adopt AI responsibly, combining AI enablement, AI governance and system architecture. The Sites describe these services and let you contact us, book a call or try demos:',
        ),
        table(
          ['Service', 'Description'],
          [
            ['AI enablement and strategy', 'Readiness diagnostics, use-case discovery, roadmaps, pilot design and adoption support'],
            ['AI governance', 'Responsible-AI controls, guardrails, risk and data-flow review, auditability'],
            ['Generative AI and agents', 'LLM applications, retrieval-augmented generation (RAG), AI agents and agentic workflows'],
            ['Automation and integration', 'Workflow automation and integration with CRM, email, accounting and third-party APIs'],
            ['Valtify', 'Models fine-tuned on a client’s data and run on the client’s own hardware'],
            ['Products', 'AI software products Valtara designs, builds and operates'],
          ],
        ),
      ],
    },
    {
      id: 'eligibility',
      heading: '2. Who may use the Sites',
      blocks: [
        list(
          'You must be at least 18, or the age of majority where you live.',
          'The Sites are meant for business and professional use.',
          'If you use the Sites for an organization, you confirm you are authorized to accept these terms for it.',
        ),
      ],
    },
    {
      id: 'demos',
      heading: '3. Demos, prototypes and Valt',
      blocks: [
        box('Please note', [
          'Demos and prototypes show capabilities. They may use sample data, change or be removed at any time, and are not production services.',
          'Do not enter real personal, confidential or regulated data into a demo unless we have agreed it in writing.',
          'Valt’s answers are AI-generated from our website content and may be incomplete or wrong. They are not professional, legal, financial or technical advice and do not form an offer or commitment. Only a signed agreement does.',
        ]),
      ],
    },
    {
      id: 'acceptable-use',
      heading: '4. Acceptable use',
      blocks: [
        box('Prohibited activities', [
          'Break any law, or infringe anyone’s rights, including privacy and intellectual property rights.',
          'Upload or send unlawful, harmful, defamatory or infringing content, or malware.',
          'Try to gain unauthorized access to the Sites, our systems or other users’ data, or test their security without our written permission.',
          'Overload, scrape or automate requests to the Sites or Valt beyond normal use, or try to bypass usage limits.',
          'Try to make Valt produce harmful content or reveal its instructions, or use its output to mislead others.',
          'Copy, reverse engineer or resell any part of the Sites, except as the law expressly allows.',
        ], 'warning'),
      ],
    },
    {
      id: 'ip',
      heading: '5. Intellectual property',
      blocks: [
        p(
          'The Sites, their content, software, designs and the Valtara, Valtify and product names and logos belong to Valtara or its licensors. You may view and share pages for your own business evaluation. Any other use needs our written permission.',
        ),
        p(
          'Ownership of work we deliver to clients is set out in the client’s agreement and our [Intellectual Property Policy](/legal/ip-policy).',
        ),
      ],
    },
    {
      id: 'your-content',
      heading: '6. What you send us',
      blocks: [
        p(
          'You keep ownership of what you submit through the Sites. You allow us to use it to respond to you and provide the services you ask about, as described in our [Privacy Policy](/legal/privacy). Ideas or feedback you share may be used to improve our services without obligation to you, but we will not publish your confidential information.',
        ),
      ],
    },
    {
      id: 'third-party',
      heading: '7. Third-party services and links',
      blocks: [
        p(
          'Some features rely on other companies, such as Cal.com for booking. Your use of those features is also subject to their terms. We are not responsible for third-party sites we link to. See [Third-Party Services](/legal/third-party-services).',
        ),
      ],
    },
    {
      id: 'availability',
      heading: '8. Availability and changes',
      blocks: [
        p(
          'We aim to keep the Sites available but do not promise uninterrupted or error-free access. We may change, suspend or withdraw any part of them, including demos and Valt, at any time.',
        ),
      ],
    },
    {
      id: 'disclaimer',
      heading: '9. Disclaimer and limitation of liability',
      blocks: [
        p(
          'The Sites, demos and Valt are provided "as is" and "as available", without warranties of any kind, to the extent the law allows. Content on the Sites is general information, not advice for your situation.',
        ),
        p(
          'To the extent the law allows, Valtara is not liable for indirect, incidental, special or consequential losses, or for lost profits, revenue or data, arising from your use of the Sites. Our total liability for any claim about the Sites is limited to CAD $100. Nothing in these terms limits liability that cannot be limited by law.',
        ),
      ],
    },
    {
      id: 'indemnity',
      heading: '10. Indemnity',
      blocks: [
        p(
          'You agree to cover Valtara’s reasonable losses and costs arising from your breach of these terms or your misuse of the Sites.',
        ),
      ],
    },
    {
      id: 'termination',
      heading: '11. Suspension',
      blocks: [
        p(
          'We may suspend or block access to the Sites or Valt for anyone who breaches these terms or puts the Sites or other users at risk. Sections that by their nature should survive (such as intellectual property, disclaimers and liability) continue to apply.',
        ),
      ],
    },
    {
      id: 'law',
      heading: '12. Governing law and disputes',
      blocks: [
        p(
          'These terms are governed by the laws of Saskatchewan and the federal laws of Canada that apply there. We will first try to resolve any dispute informally. If that fails, the courts of Saskatchewan have exclusive jurisdiction, unless the law where you live gives you the right to bring a claim there.',
        ),
      ],
    },
    {
      id: 'changes',
      heading: '13. Changes to these terms',
      blocks: [
        p(
          'We may update these terms and will revise the date at the top when we do. Continuing to use the Sites after a change means you accept the updated terms.',
        ),
      ],
    },
    contactSection,
  ],
}

// ---------------------------------------------------------------------------
// Cookie Policy
// ---------------------------------------------------------------------------

const cookies: LegalDoc = {
  slug: 'cookies',
  title: 'Cookie Policy',
  subtitle: 'Valtara.ai - Privacy & Data Protection',
  summary:
    'The cookies and browser storage our sites use, what each is for, and how to change your choice.',
  intro: [
    'Cookies are small files a website stores in your browser. Browser storage (local and session storage) works similarly. This policy lists everything valtara.ai stores in your browser and why.',
    'Only strictly necessary storage is used without asking. Analytics cookies are set only after you accept them, and you can change your mind at any time.',
  ],
  sections: [
    {
      id: 'necessary',
      heading: '1. Strictly necessary (always on)',
      blocks: [
        table(
          ['Name', 'Type', 'Purpose', 'Kept for'],
          [
            [
              'valtara-cookie-consent',
              'Local storage',
              'Remembers your cookie choice so we don’t ask on every visit.',
              'Until you clear it or change your choice',
            ],
            [
              'Valt conversation keys',
              'Session storage',
              'Keeps your conversation with Valt, and any contact details you gave it, while the tab is open.',
              'Until you close the tab',
            ],
          ],
        ),
        p('Valt itself sets no cookies.'),
      ],
    },
    {
      id: 'analytics',
      heading: '2. Analytics (only with your consent)',
      blocks: [
        table(
          ['Name', 'Provider', 'Purpose', 'Kept for'],
          [
            [
              '_ga',
              'Google Analytics',
              'Distinguishes visitors so we can count visits and see which pages help.',
              'Up to 2 years',
            ],
            [
              '_ga_<ID>',
              'Google Analytics',
              'Keeps the state of your current visit.',
              'Up to 2 years',
            ],
          ],
        ),
        p(
          'We use these figures in aggregate only. We do not use advertising cookies, remarketing or social media pixels.',
        ),
      ],
    },
    {
      id: 'third-party',
      heading: '3. Embedded booking calendar',
      blocks: [
        p(
          'When you book a call, our Cal.com calendar loads inside the page. Cal.com may set its own cookies to make booking work, under its own privacy policy. It loads only when you choose to book.',
        ),
      ],
    },
    {
      id: 'manage',
      heading: '4. Changing your choice',
      blocks: [
        list(
          'Use the “Cookie settings” link in the footer of any page to accept or reject analytics cookies. Rejecting is as easy as accepting.',
          'You can also block or delete cookies in your browser settings. Blocking strictly necessary storage means we will ask about cookies on every visit.',
        ),
      ],
    },
    {
      id: 'changes',
      heading: '5. Changes',
      blocks: [
        p(
          'If we add a cookie, we will list it here first, and ask again if it needs your consent.',
        ),
      ],
    },
    contactSection,
  ],
}

// ---------------------------------------------------------------------------
// Intellectual Property Policy
// ---------------------------------------------------------------------------

const ipPolicy: LegalDoc = {
  slug: 'ip-policy',
  title: 'Intellectual Property Policy',
  subtitle: 'Valtara Inc. - Ownership & Licensing',
  summary:
    'Who owns what in client projects, Valtify deployments, partnerships and licensing arrangements.',
  intro: [
    `This policy sets out ${LEGAL_ENTITY}'s default position on intellectual property (IP) in its main types of engagement: client projects, Valtify deployments, Valtara's own products, strategic partnerships and licensing. A signed agreement for a specific engagement takes precedence over it.`,
  ],
  sections: [
    {
      id: 'principles',
      heading: '1. Core principles',
      blocks: [
        list(
          'Valtara IP stays with Valtara. Software, models, automation pipelines, prompts, designs, methods, documentation and know-how that Valtara develops remain its property unless an agreement transfers them in writing.',
          'Background IP stays with its owner. Tools, libraries, templates and frameworks a party had before an engagement, or develops outside it, remain that party’s property.',
          'Licensing is the default. Where a client needs Valtara Background IP to use a deliverable, we license it rather than transfer it.',
          'No joint ownership by default. Each party owns its own contributions and licenses them to the other as the engagement requires.',
          'Your data is yours. Data a client provides stays the client’s property. We use it only to deliver the agreed work.',
        ),
      ],
    },
    {
      id: 'custom',
      heading: '2. Custom builds for clients',
      blocks: [
        list(
          'The client owns the deliverables created specifically for them, once paid in full.',
          'Valtara keeps its Background IP and grants the client a non-exclusive, perpetual, royalty-free licence to use it as part of those deliverables.',
          'The client may not extract Background IP and use it separately from the deliverable without our written consent.',
        ),
      ],
    },
    {
      id: 'valtify',
      heading: '3. Valtify (private AI)',
      blocks: [
        list(
          'The client owns its training data, the fine-tuned model weights produced from it, and the logs of its deployment.',
          'The base model is open-weight and remains subject to its own licence, which we identify before work starts. The client must follow that licence.',
          'Valtara keeps its fine-tuning, evaluation and deployment tooling (Background IP) and licenses whatever the client needs to run and maintain the deployment.',
        ),
      ],
    },
    {
      id: 'products',
      heading: '4. Valtara products and investors',
      blocks: [
        list(
          'Valtara’s own products and platforms, and the IP in them, belong to Valtara.',
          'Investors who hold equity in Valtara do not acquire IP rights unless an agreement says so.',
          'If a product is spun out into a separate company, its IP is licensed or assigned to that company under a formal agreement.',
        ),
      ],
    },
    {
      id: 'partnerships',
      heading: '5. Strategic partnerships',
      blocks: [
        list(
          'Each party keeps its own pre-existing and independently developed IP. This includes joint bids with partners such as CTGIC, where each party’s role is set out in the teaming agreement.',
          'Each grants the other a licence to use its IP only for the partnership’s purpose.',
          'Those licences end when the partnership ends, unless agreed otherwise.',
        ),
      ],
    },
    {
      id: 'licensing',
      heading: '6. White-label and licensing',
      blocks: [
        list(
          'All IP remains with Valtara.',
          'The licensee may rebrand the product within the limits of the licence.',
          'Licences may be exclusive or non-exclusive, limited by territory and time, and priced as a fixed fee, royalty or subscription.',
          'The licensee may not reverse engineer, sublicense or create derivative works without our consent.',
        ),
      ],
    },
    {
      id: 'protection',
      heading: '7. Confidentiality and protection',
      blocks: [
        list(
          'We ask parties to sign a non-disclosure agreement before we share proprietary information, and we sign one before receiving theirs.',
          'Our delivery partners and contractors in Canada, the US and Nigeria work under written confidentiality and IP terms, so client deliverables and Valtara IP are owned as this policy sets out.',
          'Valtara may register copyrights, trademarks and patents for its technology and brands.',
          'Licensed software may include reasonable measures to confirm it is used within the licence.',
        ),
      ],
    },
    {
      id: 'disputes',
      heading: '8. Disputes',
      blocks: [
        p(
          'IP disputes under this policy are governed by the laws of Saskatchewan and the federal laws of Canada that apply there, and resolved as the relevant agreement provides, or otherwise in the courts of Saskatchewan.',
        ),
      ],
    },
    contactSection,
  ],
}

// ---------------------------------------------------------------------------
// Third-Party Services (formerly the API Integration & Dependency Policy)
// ---------------------------------------------------------------------------

const thirdParty: LegalDoc = {
  slug: 'third-party-services',
  title: 'Third-Party Services',
  subtitle: 'Valtara Inc. - Integrations & Dependencies',
  summary:
    'The service providers that process data for us, what each does, and how we depend on them.',
  intro: [
    'We build on established providers rather than running every piece of infrastructure ourselves. This page lists them, so you know who may process your information and how their services affect ours.',
  ],
  sections: [
    {
      id: 'website',
      heading: '1. Website, Valt and our own operations',
      blocks: [
        table(
          ['Provider', 'What it does for us', 'Data involved'],
          [
            [
              'Vercel',
              'Hosts our websites and runs the server functions behind the contact form and Valt.',
              'Request data, including IP address, in transit.',
            ],
            [
              'Supabase',
              'Database for enquiries and the Valt question log.',
              'Contact form and chat lead details, Valt questions and answers, hashed IP.',
            ],
            [
              'Anthropic',
              'AI model (Claude) that generates Valt’s answers.',
              'The questions you type into Valt.',
            ],
            [
              'Twilio SendGrid',
              'Sends us an email notification for each new enquiry.',
              'The details you submitted.',
            ],
            [
              'Google Workspace',
              'Our business email, documents and calendar.',
              'Correspondence and meeting details.',
            ],
            [
              'Google Analytics',
              'Website analytics, only after you consent.',
              'Usage data and cookie identifiers.',
            ],
            [
              'Cal.com',
              'Booking calls.',
              'The details you enter when booking.',
            ],
            [
              'GitHub',
              'Hosts our source code and, where agreed, client project code.',
              'Code and project documentation.',
            ],
          ],
        ),
      ],
    },
    {
      id: 'delivery',
      heading: '2. Client delivery (only where an engagement uses them)',
      blocks: [
        table(
          ['Provider', 'What it does'],
          [
            ['Amazon Web Services (AWS)', 'Cloud hosting and infrastructure'],
            ['Google Cloud', 'Cloud hosting and infrastructure'],
            ['Microsoft Azure', 'Cloud hosting and infrastructure'],
            ['Hetzner', 'Cloud and dedicated server hosting'],
            ['Railway and Replit', 'Application hosting and development environments'],
            ['Supabase', 'Managed PostgreSQL databases and authentication'],
            ['n8n', 'Workflow automation and integrations'],
            ['Retell AI and VAPI', 'Voice and conversational AI agents'],
            ['Twilio and SendGrid', 'SMS, voice, messaging and email'],
            ['OpenAI and Anthropic', 'AI model APIs, under terms that do not allow training on our data'],
            ['ElevenLabs, HeyGen and Tavus', 'AI voice and video generation'],
            ['HubSpot and QuickBooks', 'CRM and accounting integrations, where the client uses them'],
            ['People Data Labs', 'Business data enrichment'],
          ],
        ),
        highlight('A project uses only the providers agreed with the client before work starts.'),
        p(
          'Which of these a project uses, and where its data is hosted, is agreed with the client before work starts and recorded in the project’s data processing addendum. Valtify deployments run on the client’s own hardware and do not need a hosting provider.',
        ),
      ],
    },
    {
      id: 'safeguards',
      heading: '3. How we choose and manage providers',
      blocks: [
        list(
          'We build on platforms and AI services that publish independent security attestations (such as SOC 2 or ISO/IEC 27001). Those attestations are held by the vendors, not by Valtara, and their scope varies by product, plan and region.',
          'We use providers whose contracts commit them to protect personal information and use it only to provide their service to us.',
          'For EU and UK personal data, we rely on the Standard Contractual Clauses or equivalent safeguards the provider offers.',
          'We give each provider only the data it needs.',
          'We review this list when we add or drop a provider and update this page before a new provider processes personal information.',
        ),
      ],
    },
    {
      id: 'dependency',
      heading: '4. Dependence on third-party services',
      blocks: [
        list(
          'These providers are independent companies. We do not control their uptime, performance, pricing, features or security.',
          'If a provider changes, limits or discontinues its service, we may change or replace the affected feature, or the provider.',
          'Where you use a feature that relies on a provider, you also agree to follow that provider’s terms and acceptable use rules.',
          'Commitments on availability and support for paid work are set out in the client’s agreement and depend on the underlying providers meeting theirs.',
        ),
      ],
    },
    contactSection,
  ],
}

export const legalDocs: LegalDoc[] = [privacy, terms, cookies, ipPolicy, thirdParty]

export function legalDocBySlug(slug: string | undefined): LegalDoc | undefined {
  return legalDocs.find((doc) => doc.slug === slug)
}

export const legalPath = (slug: string) => `/legal/${slug}`
