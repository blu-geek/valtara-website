# Claims Register — valtara.ai

*Created 2026-11-17 on branch `refresh/proof` (audit item 4: "lead with proof, make every claim hold up").*

**Why this exists:** Valtara is pre-revenue-scale (~$900 revenue to date). An enterprise buyer who checks one claim and can't verify it will discount everything else on the site. Every factual, compliance, or client claim below needs evidence on file before it is promoted further, or it should carry the safer wording.

**Status key:** **Softened** = wording changed in this branch. **Kept** = unchanged, needs Francis/evidence. **Kept (legal hold)** = intentionally unchanged per README pending legal review.

Line numbers reflect the `refresh/proof` branch after the softening pass. Scope: `src/` marketing pages and data (in-site prototype demo data under `src/prototypes/` is labelled "demo data" and excluded).

## 1. Testimonials (all: confirm written permission + verifiable)

None were deleted or renamed. Each needs: (a) written permission from the named person to publish the quote and their name/title/company, (b) evidence the engagement happened (invoice, SOW, or email thread), (c) the person reachable if a buyer asks for a reference. If any of these can't be produced, remove the testimonial.

| Claim | Location | Risk | Evidence needed | Recommended safer wording |
|---|---|---|---|---|
| "…We came to Valtara with a workflow problem and walked away with a product our sales team actually uses every day." — Ernesto Mateo, VP Sales, Sorelle | `src/sections/WhyWeDiffer.tsx:15-21` | High | Written permission; confirm Sorelle engagement exists and Ernesto's title; confirm the "used every day" statement is his words | Confirm written permission + verifiable. If unconfirmed, remove (do not paraphrase a quote). |
| "Valtara built exactly what we needed — an automation layer… They scoped it, shipped it, and it just works." — James Lockwood, EasyRent Autos | `src/sections/Testimonial.tsx:7-12` | High | Written permission; proof of the EasyRent Autos build | Confirm written permission + verifiable. If unconfirmed, remove. |
| "…Work that used to eat a full day takes an hour…" — Christy Ike, Chrazen Financials | `src/sections/EnablementTestimonial.tsx:19-26` | High (contains a quantified outcome: "a full day → an hour") | Written permission; engagement record; Christy's confirmation of the time-saving figure (it's a measurable claim inside a quote) | Confirm written permission + verifiable. If the time figure can't be backed, ask Christy to approve a version without it. |

## 2. Compliance, regulatory, and certification claims

| Claim | Location | Risk | Evidence needed | Recommended safer wording |
|---|---|---|---|---|
| Badge "FSRA-Aware" (Bequesta) | `src/data/flagshipProducts.ts:21` | High | Legal memo from Ontario insurance counsel validating Bequesta's guardrails against FSRA guidance | **Kept (legal hold)** per README Compliance Note. If not validated: "Compliance-Aware". |
| "FSRA-Aware Guardrails · Licensed Agent Compliance" | `src/data/industries.ts:27` | High | Same legal memo; "Licensed Agent Compliance" reads as a guarantee | **Kept (legal hold).** Suggested once reviewed: "Compliance-Aware Guardrails · Agent Review Controls". |
| "…with every AI-generated message kept inside FSRA communication guidelines by design." | `src/data/industries.ts:29` | **High** (directly conflicts with the Bequesta knowledge base: "Do not claim: Every email is legally compliant"; "Do not say Bequesta guarantees compliance") | Legal memo; otherwise not supportable as an absolute | **Kept (legal hold).** KB-approved wording: "…with compliance-aware guardrails, consent records, unsubscribe handling, and agent review controls. Agents remain responsible for their legal and professional obligations." |
| "Hosted on AWS and Google Cloud — SOC 2 Type II and ISO 27001 certified infrastructure." | `src/components/TrustStrip.tsx:13-14` (footer, every page) | High (inaccurate: hr-suite.valtara.ai resolves to 91.99.61.49, a Hetzner IP; also implies certification transfers to Valtara) | List of where each property is actually hosted; confirm Google Cloud is in use at all | **Softened** → "Built on enterprise cloud infrastructure from providers including AWS and Google Cloud." If GCP isn't used anywhere, drop it and its logo. |
| "…built to CBN regulatory requirements from day one." (FinSyt) | `src/data/industries.ts:21` | High | Regulatory mapping doc against named CBN circulars; legal/compliance review | **Softened** → "…designed to align with CBN regulatory guidelines." |
| "KYC · AML · BVN-Linked Scoring · CBN Guidelines" | `src/data/industries.ts:19` | Med | Same as above | **Softened** → "KYC · AML · BVN-Linked Scoring · Designed for CBN Guidelines" |
| "NDPR & GDPR-Aligned Patient Data Handling" (Curanatics) | `src/data/industries.ts:35` | Med (health data; NDPR largely superseded by Nigeria's NDPA 2023) | Data-protection impact assessment / privacy policy mapping; DPO or counsel sign-off | **Softened** → "Patient Data Handling Designed to Align with NDPR & GDPR". Consider updating NDPR → NDPA once counsel confirms. |
| "Halal Certification Workflows" / "Halal-certified processing workflows" (Livestockr) | `src/data/industries.ts:43, 45` | High (reads as if Livestockr or its workflows are Halal-certified) | Confirmation of which certifying body's workflow the product supports, and that a real abattoir uses it | **Softened** → "Halal Certification Support" / "workflows that support Halal-certified processing" |
| "…with full traceability from intake to delivery." | `src/data/industries.ts:45` | Med | Demo of end-to-end trace record | **Softened** → "with traceability from intake to delivery." |
| Badge "CFIA Traceability" | `src/data/flagshipProducts.ts:31` | Med (implies CFIA endorsement/compliance) | Mapping to CFIA livestock traceability requirements | **Softened** → "CFIA Traceability Support" |
| Badge "OCAS Principle" | `src/data/flagshipProducts.ts:31` | Med (acronym undefined on site; buyer can't check it) | Define what OCAS refers to and source | Kept. Define it on the Livestockr site or drop the badge. |
| "100% On-Prem Deployment · RBAC · SharePoint Integration" | `src/data/industries.ts:51` | Med | A completed on-prem deployment or deployment guide | **Softened** → "On-Prem Deployment Option · RBAC · SharePoint Integration" |
| "A comprehensive 100% on-prem document intelligence … compliant AI assistance … Enterprise-ready" (Valt IntelliDoc) | `src/data/productSuites.ts:119` | Med-High ("compliant" is an absolute with no named standard) | Same as above; name the standard if any | **Softened (refresh/integrated)** → "On-prem-deployable document intelligence with governed AI assistance and smart document analysis for organizations, with SharePoint integration and role-based access control (RBAC)." Homepage summary "deployed fully on-prem" → "with an on-prem deployment option". |
| "AI Governance · NIST AI RMF-Aligned Practices" | `src/data/industries.ts:59` | Low-Med | Internal methodology doc mapping practices to NIST AI RMF functions | Kept ("aligned" is already a soft claim). Have the mapping doc ready on request. |
| "…governed, logged, and access-controlled from day one." (Enterprise AI hero) | `src/data/innovativeSolutions.ts:102`, mirrored in `scripts/prerender.mjs:51` | Low-Med (capability promise, not a certification) | Example build showing audit logs + RBAC | Kept. Optional: "…designed to be governed, logged, and access-controlled from the start." (change both files together). |
| "culture of compliance, explainability and precision" | `src/sections/Hero.tsx:62-64` | Low | n/a (values statement) | Kept. |
| "CPMAI — the industry standard for AI project management" / "industry-standard lifecycle" | `src/sections/Services.tsx:20`, `src/data/faq.ts:16` | Med (contestable superlative) | n/a; cannot be proven | **Softened (refresh/integrated)** → "CPMAI — a widely used methodology for AI project management" (Services) and "a widely used lifecycle for AI projects" (FAQ). |
| Badge "CPMAI-Aligned"; advisory backed by Francis's CPMAI and AITP certifications | `src/sections/Services.tsx:24`, `src/data/services.ts:16-17` (comment) | Low | Copies of Francis's CPMAI and AITP certificates | Kept. Keep certificates on file. |

## 3. Product status and client/deployment claims

| Claim | Location | Risk | Evidence needed | Recommended safer wording |
|---|---|---|---|---|
| FinSyt: "Live, production-deployed KYC … for banks and MFBs across Nigeria and West Africa." | `src/data/flagshipProducts.ts:40` | **High** (implies named bank/MFB customers in production) | Signed deployment with at least one bank/MFB, with permission to reference | **Softened** → "KYC, fraud detection, transaction monitoring, and BVN-linked credit scoring, built for banks and MFBs across Nigeria and West Africa." |
| FinSyt badge "Live & Deployed" | `src/data/flagshipProducts.ts:41` | High | Same | **Softened** → "Live Platform" (consistent with the other products; finsyt.valtara.ai is publicly reachable) |
| "FinSyt runs live KYC … for banks and microfinance institutions" | `src/data/industries.ts:21` | High | Same | **Softened** → "FinSyt delivers KYC … built for banks and microfinance institutions…" |
| FinSyt badge "8 Intelligence Modules" | `src/data/flagshipProducts.ts:41` | Low | Module list on finsyt.valtara.ai | Kept. |
| "Live Platform" badges (Bequesta, Curanatics) | `src/data/flagshipProducts.ts:21, 51` | Low-Med (Bequesta is in early-adopter testing per internal notes) | Public sign-up/login reachable | Kept. Consider "Early Access" for Bequesta until GTM launch. |
| Curanatics: "verified African psychiatrists, psychologists, and neurodivergence specialists" / "telepsychiatry with verified specialists" | `src/data/flagshipProducts.ts:50`, `src/data/industries.ts:37` | Med-High (licensing verification of clinicians is a checkable, liability-bearing claim) | Documented credential-verification process; at least one onboarded clinician | Kept. If no verification process is documented: "licensed … specialists" only once confirmed, or "psychiatrists, psychologists, and neurodivergence specialists". |
| Curanatics: "real-time translation across six languages", "hypertension monitoring" | `src/data/flagshipProducts.ts:50`, `src/data/industries.ts:37` | Med | Demo showing all six languages; list them | Kept. Name the six languages on the Curanatics site. |
| Curanatics badge "Across Africa" / tagline "— Across Africa" | `src/data/flagshipProducts.ts:48, 51` | Med (implies multi-country operations) | Countries where it is actually available | Kept. Suggest "Built for Africa" or name the live countries. |
| Livestockr badge "Prairie-Scale Ready" | `src/data/flagshipProducts.ts:31` | Low | n/a | Kept. |
| "Four real products, live or launching now — not mockups. Each one is a full standalone platform serving its own market." | `src/sections/FlagshipProducts.tsx:17` | Med ("serving its own market" implies paying users) | Active users per product | **Softened** → "…built for its own market." |
| "The sectors below are a few of the industries we serve, among others." | `src/sections/Industries.tsx:13` | Med (implies clients in each sector) | Client per sector | **Softened** → "…a few of the industries we build for, among others." Eyebrow "Industries We Serve" (`:11`) kept as common phrasing. |
| "Enterprise-grade quality at startup speed" | `src/sections/ThinkBuildShip.tsx:19` | Low | n/a (positioning) | Kept. |
| "Integrate seamlessly with leading platforms." | `src/sections/CtaBlock.tsx:6` | Low | n/a | Kept. |
| "Rates up 35% across the property" (Hospitality landing mock card) | `src/pages/HospitalityLandingPage.tsx:93` | Low (page labelled "Interactive prototype with demo data — not a live product") | n/a | Kept. |

> **Integration note (refresh/integrated):** `refresh/catalogue` took the Industries section off the homepage. Nothing imports `src/sections/Industries.tsx` any more (it is the only importer of `src/data/industries.ts`), so every `industries.ts` row above is currently **not rendered anywhere on the site**. The files are kept because this register references them; the softenings stand if the section is ever reinstated.

## 4. Case studies

`src/data/caseStudies.ts` holds draft entries for Bequesta, Livestockr, FinSyt, and Curanatics, all `verified: false` with TODO fields (client, problem, approach, measured results with source, permission). Nothing renders on the live site (teaser returns `null`; `/case-studies/:slug` 404s) until an entry is flipped to `verified: true`. When one is verified, also add its route to the `PAGES` table in `scripts/prerender.mjs`.

## What Francis must confirm

1. Written permission + engagement evidence for each of the three testimonials (Ernesto Mateo/Sorelle, James Lockwood/EasyRent Autos, Christy Ike/Chrazen Financials), including Christy's "full day → an hour" figure.
2. Where each Valtara property is hosted, and whether Google Cloud is used anywhere (if not, drop GCP from the trust strip and its logo).
3. Whether FinSyt has any bank/MFB in production (if yes, with permission, it's a case study, not a badge).
4. Commission the Ontario insurance counsel memo for the FSRA claims (README action item), and in the meantime consider the KB-approved wording for `industries.ts:29`.
5. Curanatics clinician verification process, the six languages, and which countries it's live in.
6. What "OCAS Principle" refers to.
7. Real data for the four case-study drafts.
