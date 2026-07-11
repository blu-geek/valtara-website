# Valtara AI — Live Site Audit
**Source:** https://valtara.ai
**Audited:** 2026-07-10 (via Playwright, headless Chromium, 1440×900 viewport)
**Platform:** Webflow (assets served from `cdn.prod.website-files.com`, Webflow utility classes `w-node-*`, `w-tabs-*`, `w-button` throughout)

---

## Conflicts to Resolve
*(Phase 2 — comparing against `master-design-prompt.md` and `skill.md` is blocked until those files are provided. The items below are issues found during the audit itself — flagging now so they don't get carried into the rebuild by default.)*

1. **Placeholder blog authors never replaced.** All 16 blog cards use Webflow-template names in a repeating pattern (Jordan Taylor, Taylor Morgan, Alex Jordan, Casey Lee, Morgan Riley, Jamie Alex, Riley Taylor, Jordan Casey, Taylor Alex, Alex Jamie, Casey Morgan, Morgan Jamie, Riley Alex, Jamie Taylor, Jordan Riley, Taylor Casey) with generic titles ("Boost efficiency and streamline your operations with AI"). These read as fake and should not be ported into the rebuild as real content — need real posts or the section removed.
2. **Webflow staging URL exposed publicly**: `https://valt-a81855.design.webflow.com/?workflow=insights` is linked from the live site. Should not be carried forward.
3. **Unexplained external domain**: `https://aimonk.me` appears twice in the nav/CTA structure with no visible context for what it is. Confirm intent before treating as a real destination.
4. **Unlabeled bit.ly redirects**: `bit.ly/valtX`, `bit.ly/valtZ`, `bit.ly/ValtQ` — destinations unknown from static markup, need confirmation of where they point before replicating.
5. **Testimonial sourcing**: One testimonial is attributed to Francis Ogbogu himself ("Chief Agentic Architect") and another to "Karyn Buggs | CFO" with no company named. Confirm whether these are real client quotes or placeholders before reusing.
6. **12-product suite breadth**: The live site lists 12 distinct "valt [X] suite" products (Omni, HR, Legal, LMs, Fleet, Insights, Finance, Hospitality, PM, Health, IntelliDoc, Realtor) each pointing to a different live subdomain. Confirm with `master-design-prompt.md` whether the new site keeps full breadth or narrows scope.
7. **Cookie banner color (`#0F3460` navy) doesn't match brand blue (`#3898EC`)** — looks like an unstyled third-party cookie-consent default, not a deliberate brand color. Don't treat as part of the palette.
8. **Copyright year is "© 2025"** — will need to update to current year in rebuild regardless of design direction.
9. **Site is a single scrollable page** (all main nav items are `#hash` anchors to sections, not routes) plus ~12 separate subdomains for each product suite, and further subdomains for blog (`blog.valtara.ai`), FAQ (`faq.valtara.ai`), legal docs (`legal.valtara.ai`), and an appointment/portal link (`apt.valtara.ai`). Confirm with Francis whether the rebuild is scoped to the marketing homepage only, or includes any of these subdomains.

*(Once `master-design-prompt.md` and `skill.md` are provided, this section will be updated with direct copy/color/structure conflicts against the new design direction.)*

---

## 1. Sitemap

**Main domain (`valtara.ai`) — single page, section-anchored:**
| Anchor / Path | Section |
|---|---|
| `/` | Home (all content below lives on this one route) |
| `#ai-suite-section01` | AI Suite discovery tabs |
| `#w-tabs-0-data-w-pane-*` | AI Suite sub-tabs (3 panes) |
| `#w-tabs-1-data-w-pane-*` | Product feature tabs (4 panes) |
| `#FAQs` | FAQ section |

**External subdomains linked from the homepage:**
| Subdomain | Purpose |
|---|---|
| `omni.valtara.ai` | Valt Omni agent product |
| `hr-suite.valtara.ai` | Valt HR suite product |
| `legaly.valtara.ai` | Valt Legal suite product |
| `lms.valtara.ai` | VALT LMs product |
| `fleet.valtara.ai` | Valt Fleet suite product |
| `kyc.valtara.ai` | (linked near Finance suite — unconfirmed exact mapping) |
| `intellidoc.valtara.ai` | VALT IntelliDoc suite product |
| `realtor.valtara.ai` | Valt Realtor suite product |
| `blog.valtara.ai` | Blog |
| `faq.valtara.ai` (+ `/contact`) | FAQ / contact |
| `legal.valtara.ai/privacy-policy` | Privacy policy |
| `legal.valtara.ai/terms-of-service` | Terms of service |
| `legal.valtara.ai/cookies-policy` | Cookie policy |
| `apt.valtara.ai` | Appears to be a booking/portal link |

**Other outbound links:** Calendly (`calendly.com/f_o/30min`), Spotify podcast, Facebook, Instagram, LinkedIn, YouTube, X, `mailto:info@valtara.ai`.

---

## 2. Copy (verbatim, in page order)

### Nav
Discover → AI Innovations (AI Suite: "Transform operations with AI insights." / Agentic Force: "Enhance efficiency with smart agents." / Dashboard Analytics: "Predict trends with data intelligence.") · Sectors (Health: "Revolutionize care with AI solutions." / Finance: "Drive growth with AI strategies." / Law: "AI Research, Retrieval, Summary & Doumentation" [sic — typo: "Doumentation"]) · Knowledge Hub (Articles: "Explore AI advancements." / Interactive: "Experience our demos." / Deep Research: "Explore AI insights.") · Embrace AI's Future: "Transform with our AI solutions."

Explore → Portfolio, AI Suites, Resources (Free AI Audit: "Upgrade and stay ahead of competition with our free business audit." / Blogs: "Articles with trending AI insights" / Podcast: "Analysis and thought provoking debates on burning AI concerns") · Support (FAQs: "Frequently asked questions" / Contact: "Reach out to our team")

CTA: **Get Started**

### Hero
**Unleashing the Power of AI**
"Our Human-in-the-Loop smart and scalable AI systems with a culture of compliance, explainability and precision is a blueprint for every solution tailored to your use case regardless of domain."
CTA: **Deploy**

### Innovative AI Solutions block
- "Transforming Business with AI" — "Discover how we tweak systems and operations to streamline operations, enhance productivity, and drive growth with smart systems." CTA: **Explore**
- "Revolutionize Your Workflow" — "Leverage AI to automate tasks and unlock new efficiencies in your business processes." Tag: Think | Build | Ship. CTA: **Engage**
- "Predictive Analytics for Success" — "Harness the power of data to make informed decisions and stay ahead of the competition." CTA: **Delve**

### Enterprise AI / Analytics block
"Discover our AI-driven solutions"
- **Enterprise AI** — "Transform your business with AI that evolves with you. Access our specialized AI solution packages tailored to advance your organization toward sophisticated artificial intelligence capabilities." CTA: Explore now
- **Workflow Automation** — "Enhance efficiency with our smart automation tools." CTA: Find out more
- **Predictive Analytics** — "Anticipate trends and make data-driven decisions." CTA: Start today

### Product Suites — "Discover the Future of AI / Valtara | AI Suites"
1. **Valt Omni agent** — "An advanced conversational AI system that handles both inbound and outbound communication across multiple channels, delivering natural language understanding and precise responses for seamless customer service, sales support, and internal communications"
2. **valt hr suite** — "A complete human resources management solution that streamlines recruitment, onboarding, performance reviews, and talent development through intelligent automation, predictive analytics, and personalized employee experiences."
3. **valt legal suite** — "An intelligent legal operations platform that automates document review, contract analysis, and compliance monitoring while providing case management tools and predictive insights to optimize legal strategy and resource allocation."
4. **VALT LMs** — "An adaptive learning management system that personalizes educational content delivery based on individual learning patterns, automates administrative tasks, and provides comprehensive analytics on learning outcomes and engagement metrics."
5. **valt FLEET suite** — "An AI-powered fleet management solution, maintainance [sic] and demand forcasting [sic] platform using predictive analytics with a dedicated multi-channel omni-agent which automates requests to achieve cost savings along with real-time sync for channel conflict resolution"
6. **Valtara Insights** — "A powerful business intelligence platform that transforms raw organizational data into actionable insights through automated data processing, advanced predictive modeling, and intuitive visualization tools for strategic decision-making."
7. **valt finance suite** — "A comprehensive financial management platform that delivers automated transaction processing, advanced fraud detection, predictive cash flow modeling, and regulatory compliance monitoring for optimized financial operations and strategic planning."
8. **valt hospitality suite** — "An integrated hospitality management solution that personalizes guest experiences, optimizes operational efficiency through intelligent resource allocation, and maximizes revenue through dynamic pricing and demand forecasting analytics."
9. **valt PM suite** — "A sophisticated project management solution with predictive modeling that optimizes resource allocation, automatically identifies potential bottlenecks, and provides real-time progress tracking with intelligent recommendations for project success."
10. **valt health suite** — "An end-to-end healthcare intelligence ecosystem integrating predictive clinical analytics, privacy-engineered data orchestration, and automated care pathway optimization. Preventable hospital readmissions and improved treatment adherence through real-time decision support." *(note: sentence 2 appears grammatically incomplete in source)*
11. **VALT INTELLIDOC suite** — "A comprehensive 100% on-prem document intelligence with enterprise-grade capabilities powered by secure advanced AI, compliant AI assistance, and smart document analysis for organizations. Enterprise-ready with a SharePoint integration and RBAC"
12. **valt realtor suite** — "A sophisticated real estate platform that combines market analysis, client matching algorithms, and automated marketing tools to streamline property transactions, optimize pricing strategies, and enhance client relationship management."

CTA: **Request Demo**

### Blog teaser — "Discover Tomorrow / Cutting-Edge AI Innovations"
"Unleash the power of AI to revolutionize your industry."
Tabs: Snapshot · Business AI · Automate Tasks · Data Insights
16 post cards (title / dek / author / date) — see Conflicts item #1 re: placeholder authors. Full list:
1. AI Breakthroughs — "Transforming Industries" — "Boost efficiency and streamline your operations with AI." — Jordan Taylor — Apr 10, 2025
2. Automation — "Simplify Your Processes" — "Experience the ease of automation with our AI tools." — Taylor Morgan — Aug 17, 2024
3. Predictive — "Anticipate the Future" — "Use AI to forecast trends and make strategic decisions." — Alex Jordan — Feb 14, 2025
4. Innovation — "Leading the Change" — "Stay ahead with our innovative AI solutions." — Casey Lee — Mar 16, 2024
5. AI Trends — "Stay on the Cutting Edge" — "Keep up with the latest in AI advancements." — Morgan Riley — Oct 18, 2023
6. Efficiency — "Enhance Your Business" — "Maximize output with our efficient AI tools." — Jamie Alex — Oct 20, 2023
7. Data-Driven — "Empower Your Strategy" — "Leverage data insights for strategic decisions." — Riley Taylor — Oct 22, 2023
8. AI Solutions — "Revolutionize Operations" — "Transform your business with our AI solutions." — Jordan Casey — Oct 24, 2023
9. Innovation — "Leading the AI Charge" — "Join us in shaping the future of AI." — Taylor Alex — Oct 26, 2023
10. Automation — "Seamless Integration" — "Integrate AI effortlessly into your systems." — Alex Jamie — Oct 28, 2023
11. Predictive — "Stay Ahead of Trends" — "Adapt quickly with AI-driven insights." — Casey Morgan — Oct 30, 2023
12. Efficiency — "Streamline Your Operations" — "Enhance efficiency with our AI tools." — Morgan Jamie — Nov 1, 2023
13. AI Insights — "Explore New Horizons" — "Unlock business potential with AI." — Riley Alex — Nov 3, 2023
14. Data-Driven — "Harness Data Power" — "Drive growth with data insights." — Jamie Taylor — Nov 5, 2023
15. AI Solutions — "Innovate with Intelligence" — "Revolutionize strategies with AI." — Jordan Riley — Nov 7, 2023
16. Innovation — "AI for Tomorrow" — "Future-proof your business with AI." — Taylor Casey — Nov 9, 2023

### Why We Differ
> "At Valtara | AI, innovation intersects with AI. Our agents are designed to seamlessly integrate with major platforms, providing you with cutting-edge solutions for your firm's needs. Explore our offerings and discover how we can transform your operations with intelligent automation."
> — Karyn Buggs | CFO

### Feature grid
- **Enterprise AI** — "Revolutionize your business with AI-driven insights and automation. Our Enterprise AI solutions are tailored to enhance productivity and streamline operations."
- **Workflow Automation** — "Simplify complex processes with our Workflow Automation tools. Experience efficiency like never before with our intuitive and powerful solutions."
- **Predictive Analytics** — "Stay ahead of the curve with our Predictive Analytics. Make informed decisions with data-driven insights that propel your business forward."
- **Agent Portal** — "Access all your AI agents in one place. Our Agent Portal offers a user-friendly interface to manage and deploy your AI solutions effortlessly." CTA: Launch
- **Analytics Dashboard** — "Track performance and gain valuable insights with our comprehensive Analytics Dashboard. Monitor your AI solutions and optimize for success."
- **Communication Widget** — "Engage with our Valtbot, your AI-powered assistant. Our Communication Widget ensures seamless interaction and support for your business."
- **Custom Integrations** — "Tailor your AI experience with our custom integrations. We provide solutions that fit your unique business requirements."
- **Dynamic Design** — "Experience a visually appealing and responsive design. Our website is crafted to provide an engaging and interactive user experience."

### Testimonial
> "Empowering businesses with AI-driven solutions that boost efficiency and innovation. Our clients rely on us to elevate their operations to new heights."
> — Francis Ogbogu, Chief Agentic Architect

### CTA block
**Unleash AI's Potential** — "Craft smart solutions effortlessly." / "Integrate seamlessly with leading platforms." / "Boost efficiency with ease." CTA: **Book Call**

### Grow Smarter with AI
"Explore how our AI solutions can revolutionize your operations, enhance productivity, and drive innovation."

### FAQ
1. **What is Enterprise AI?** — "Enterprise AI integrates advanced algorithms into business processes, optimizing efficiency and decision-making."
2. **How does Workflow Automation work?** — "Workflow Automation streamlines tasks, reducing manual effort and increasing accuracy across operations."
3. **What is Predictive Analytics?** — "Predictive Analytics uses data to forecast trends, helping businesses make informed strategic decisions."
4. **How can AI improve productivity?** — "AI automates routine tasks, freeing up time for strategic initiatives and boosting overall productivity."
5. **Why choose our AI solutions?** — "Our AI solutions are tailored to meet your unique business needs, ensuring seamless integration and maximum impact."
6. **What industries benefit from AI?** — "AI is transforming industries like healthcare, finance, and logistics by enhancing efficiency and innovation."

### Contact
"Reach Out / Get in Touch / Let's Connect — We're here to help with any questions."
- Send an Email: info@valtara.ai
- Give Us a Call: +1 (306) 9000 830 (weekdays, 8am–5pm)

### Footer
Valtara | AI
Social: Facebook, Instagram, LinkedIn, YouTube, X
- **Explore**: Software, Industries, Contact, Blog
- **Discover**: Enterprise AI, Analytics, Testimonials, Careers
- **Navigate**: Privacy, Terms, Podcast, FAQ
© 2025. Valtara Inc. All Rights Reserved.

### Cookie banner
"We use cookies to enhance your experience" / "We use cookies and similar technologies to help personalize content, tailor and measure ads, and provide a better experience. By clicking 'Accept All', you consent to our use of cookies." — Learn more / Reject All / Settings / Accept All. Settings modal: Essential Cookies, Analytics Cookies, Marketing Cookies — Cancel / Save Settings.

### SEO / Meta
- Title: `Valtara AI | Enterprise AI Solutions & Automation Platform`
- Meta description: `Transform your business with Valtara's enterprise AI solutions. Streamline operations, enhance productivity, and drive growth with intelligent automation.`
- Favicon: `Valtara_AI_Logo_32x32.svg`

---

## 3. Colors (computed, not guessed)

| Color | Hex | Usage |
|---|---|---|
| `rgb(255, 255, 255)` | `#FFFFFF` | Page background |
| `rgb(0, 0, 0)` | `#000000` | Body text; also used as a solid section background (6 occurrences) |
| `rgb(56, 152, 236)` | `#3898EC` | **Primary brand blue** — buttons ("Get Started", "Deploy", "Explore"), active tab states |
| `rgb(243, 243, 243)` | `#F3F3F3` | Light gray section background (most-used non-white background, 38 occurrences) |
| `color(srgb 0 0 0 / 0.1)` | `#000000` @ 10% opacity | Overlay tint, likely on images/cards (28 occurrences) |
| `rgb(221, 221, 221)` | `#DDDDDD` | Borders/dividers |
| `rgb(204, 204, 204)` | `#CCCCCC` | Borders/dividers (secondary) |
| `rgb(203, 243, 110)` | `#CBF36E` | Lime-green accent — used once, on the active state of a tab-menu link |
| White text @ 70% opacity | `rgba(255,255,255,0.7)` | Secondary/dek text on dark backgrounds |
| `rgb(15, 52, 96)` | `#0F3460` | Cookie-consent banner only (see Conflicts #7 — not treated as brand palette) |

---

## 4. Typography

| Element | Font | Size | Weight | Line height |
|---|---|---|---|---|
| Body / base | Inter, sans-serif | 16px | 400 | — |
| H1 (hero) | Syne, sans-serif | 90.4px | 400 (regular, not bold) | 94.02px |
| H2 | Syne, sans-serif | 45.28px | 400 | 47.09px |
| H3 | Syne, sans-serif | 45.28px | 400 | 47.09px |
| Paragraph (dek/secondary) | Inter, sans-serif | 14.08px | 400 | 22.53px |
| Nav links | Inter, sans-serif | 16px | 400 | — |
| Buttons | Inter, sans-serif | 16px | 400 | — |

Note: all headings render at font-weight 400 (regular) despite being large display sizes — the "bold" look comes from Syne's inherent letterform weight at that size, not a heavier weight assignment. Worth deciding deliberately in the rebuild rather than defaulting to `font-bold`.

---

## 5. Spacing / Layout

- **Container:** `max-width: 1280px`, horizontal padding `16px`
- **Section vertical rhythm:** consistent `128px` top/bottom padding across major sections
- **Hero:** full viewport height (`desktop-maximum-viewport-height-100` utility class)
- **Buttons:** pill-shaped, `border-radius: 1600px` (effectively fully rounded), padding `9px 20px`

---

## 6. Screenshots

- `audit/screenshots/valtara-home-full-2026-07-11T01-47-07-194Z.png` — full-page capture, 1440×900 viewport, entire scroll depth

*(Single-page site — one full-page capture covers the whole route. If subdomains are brought into scope per Conflicts #9, each will need its own capture.)*