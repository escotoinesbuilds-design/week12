# RutaSalud — Week 17 Business Bending Addendum

This addendum records the approved Week 17 Brief and Blueprint in the existing packet. It preserves prior weekly evidence and distinguishes current capabilities, proposals, and unresolved evidence. The website integration makes the official opt-in form discoverable; no new participant testing, form submissions, or registrations are claimed.

## Positioning, verification, and business model

- **Core positioning:** RutaSalud provides explainable doctor matching to reduce uncertainty about which doctors fit a patient's stated preferences. Reduced search time and real-world effectiveness remain unproven.
- **Technical direction — proposed, not implemented:** Prioritize hybrid verification. Clinics provide updates; AI flags information that appears outdated or inconsistent; a human or authoritative source confirms disputed information. An AI flag is not verification, and clinic-submitted information is not confirmed merely because it was submitted.
- **Business model:** Patient access remains free. Small clinics are the initial proposed paying audience. The Week 17 Blueprint identifies proposed Starter at $699 MXN/month and Advanced at $1,299 MXN/month. These are commercial hypotheses, not validated revenue or willingness to pay.
- **Current pricing-code boundary:** The calculator labels its $699 clinic tier “Clinic Starter” and its $1,299 tier “Clinic Advanced,” and also includes an Individual Essentials $499 tier.
- **Official opt-in channel:** The `/launch#participacion` section links to the [RutaSalud interest form](https://docs.google.com/forms/d/e/1FAIpQLSe3SR5IYpeu3amhz7rWwOK4-Aju2pKiN46SEqfgamGZCEkHAQ/viewform?usp=sharing&ouid=102680076649135109838). A browser check on December 2, 2026 opened the Google Forms page titled “RutaSalud”; no fields were completed or submitted. Participation is voluntary; users are instructed not to submit medical or sensitive personal information. The external form asks for an email address and participant type, and asks whether the respondent wants updates; review its questions before submitting. Opening the form alone does not register interest; the user must complete and submit it. No new registrations are claimed, and the website adds no site-side data collection. The form's data handling and retention have not been independently reviewed here.
- **Shadow clause:** Payment must never influence comparison rankings or cause unverified information to be presented as confirmed. A preference match is not a guarantee of clinical quality or a confirmed appointment.

## V2 roadmap — proposed builds, not completed features

| Proposed build | User need/evidence basis | Boundary |
|---|---|---|
| 1. Hybrid verification of credentials, prices, and appointment availability, with source and last-update information. | People asked for current price information, credentials, and appointment details; the existing evidence also records uncertainty about verification. | Clinic updates may be flagged for review; disputed facts require human or authoritative-source confirmation. No such workflow is currently claimed. |
| 2. Improved preference matching and confirmed appointment availability. | Existing reports describe irrelevant results and uncertainty about what happens after choosing a doctor. | Matching remains explainable and patient-led. Availability must have a reliable source and must not imply a booking unless one actually exists. |
| 3. Verified patient reviews linked to evidence of attendance. | Existing feedback emphasizes trust and transparency. | Proposed only. Attendance evidence, review integrity, privacy, moderation, and dispute handling need a responsible design before implementation. |

These are roadmap proposals, not available capabilities or validated solutions.

## Next test — planned, not executed

Determine whether ten small Mexican clinics can maintain accurate credentials, prices, and availability using the proposed hybrid-verification approach. Evaluate the burden and cost of obtaining and confirming information separately from willingness to pay. Do not infer price acceptance from participation, positive feedback, or use of a simulator. No clinic test, cost result, or willingness-to-pay result is recorded yet.

## Creative-process transfer — clinic administrators

This is one **untested and undistributed** messaging example, not a new campaign or a claim about a working clinic tool.

**Short example:** “Mantén al día la información de tu clínica para que los pacientes comparen opciones con más claridad. RutaSalud señalaría datos pendientes para revisión; solo una persona o fuente autorizada confirmaría información disputada. Tu suscripción no cambia el orden de los resultados.”

- **Reused:** RutaSalud's existing visual identity, plain-language tone, clear evidence labels, and distinction between confirmed, pending, and simulated information.
- **Changed:** The patient-facing message about finding a suitable doctor becomes a clinic-administrator message about maintaining accurate information and helping compatible patients discover options.
- **Human judgment required:** Decide whether a source is authoritative, resolve conflicting data, approve claims about clinic visibility, and ensure the message does not imply that payment improves ranking or confirms data. AI flags alone cannot make these decisions.

The wording is a concept only; it has not been tested with clinic administrators or distributed.

## 10:1 improvement memo — provisional evidence note

The existing real-user evidence identifies friction around alternatives, the next step, and narrowing results. The Week 13 testing record describes a “10:1 improvement” as an unvalidated aspiration; it supplies no operational definition, baseline, timed measure, or observed 10×/10:1 outcome. Existing comparison and specialty changes demonstrate implementation only, not a measured reduction in search time or real-world effectiveness. Therefore, RutaSalud must not claim a 10:1 improvement.

The repository's [Week 13 Business Bending packet](./WEEK13_PACKET.md) and [real-user evidence](./REAL_USER_TESTING.md) do not establish a required course format for a 10:1 memo. This note preserves the available evidence but is not represented as a course-format-compliant memo; obtain the course template or rubric before treating it as final.

## Cumulative user evidence — conservative accounting

- **Week 13:** The Week 17 Brief reports five real-user sessions. The existing [Week 13 real-user record](./REAL_USER_TESTING.md) lists six people and three explicitly identified strangers. It describes one returning participant as the same participant, not a new person. The materials do not include session-level identifiers or records that reconcile “five sessions” with “six people”; retain both source-reported figures and do not assert a deduplicated cumulative total.
- **Week 15 outreach and responses:** The owner reports outreach to five participants and sharing campaign materials. The record says five anonymous participants self-reported task completion and hypothetical click intent. A dated screenshot supports the content of one message only, not delivery, visits, or clicks. The five cannot be reliably deduplicated against Week 13 participants.
- **Observed versus reported use:** The repository contains no direct observation notes or session-level records sufficient to claim independently observed human task outcomes. Participant-reported use and completion remain self-reports. The returning Week 13 participant is repeat-use evidence as reported, not an additional distinct tester or verified retention.
- **Synthetic work:** Persona exercises and Week 16 browser checks are synthetic/mechanical evidence, not real users, and are excluded from tester counts.
- **Willingness to pay:** No price-specific commitment, payment, or verified willingness-to-pay evidence is recorded. Stated click intent is not willingness to pay.

Do not add the Week 13 and Week 15 totals or reconstruct missing identities from memory. Any later count should state its source, whether it counts people or sessions, and unresolved overlap.

## Week 16 release record and security boundary

Week 16 changes were committed and pushed to `main` as **`d2d823f`**. The existing packet records the Week 16 mechanical checks; it does not contain independent evidence that this commit completed a Vercel deployment. Deployment status remains **unverified here** and must not be inferred from the push.

The existing safeguards remain the demonstrated boundary: non-medical comparison preferences are held in page state and validated; the public provider source is read-only under the documented Supabase RLS policy; and local demonstration profiles are labeled synthetic/fictitious. The `/pricing` simulator stores hypothetical assumptions and a free-text scenario name in browser `localStorage`, without account isolation; do not enter personal, patient, or clinical information. Production security has not been fully validated.

Clinic updates, AI flagging, human/authoritative confirmation, verified reviews, confirmed availability, and any associated dashboard or capture workflow remain proposals, not current security capabilities.

# RutaSalud — Week 16 Reliability & Trust Packet

**Objective:** Reduce reliability failures that could mislead patients or undermine trust in the existing RutaSalud experience. This packet records expected and observed check results separately; it does not claim real-user validation or production security certification.

## 1. Problem and exact target user

Patients in Mexico City can have difficulty comparing incomplete or uncertain consultation information and understanding what a result means or what they can responsibly do next. A misleading claim about price verification or live appointment availability could turn that uncertainty into false confidence.

The primary user is a Spanish-speaking adult patient in Mexico City, or a caregiver acting for them, comparing non-emergency care options using non-medical preferences such as budget, distance, schedule, specialty, and provider preference. The patient needs clear comparison states, evidence limitations, and a patient-controlled next step. RutaSalud must not ask for diagnosis or other medical details.

## 2. Week 16 success definition

Week 16 succeeds only after all three checks below have actually been run and their observed results recorded separately from these expectations:

1. A tester completes the existing doctor comparison in a mobile viewport or fresh browser using synthetic preferences and can understand the resulting match/alternative states, simulated-data labels, and next step.
2. The existing Week 15 creative-checking process rejects the unsupported claim specified below, with the reason recorded; the claim is not published.
3. The relevant mobile page is readable, has no horizontal overflow, and keeps important information and controls visible.

Any consequential failure that could mislead a patient or undermine trust takes priority over commercial experiments. If a check has not been run, its result remains **pending**.

## 3. Scope cut: reliability and failure prevention

- This is a reliability and trust review of existing behavior, not a feature-building or redesign week.
- The subsequent user-requested `/about` defense deck is a static, five-section presentation page with a navigation link, not a new patient or clinic product capability.
- No new patient/clinic product behavior, data collection, clinical workflow, booking, payment, integration, analytics, dependency, API key, repository, or deployment target beyond the requested static presentation route and its navigation link.
- Do not publish the unsupported test claim or change existing campaign assets to include it.
- Preserve existing implementation, commit, deployment, and evidence history. Any later code change requires a separately approved scope after the checks.

## 4. Existing architecture and stack

Reuse the current Next.js App Router application with React, TypeScript, and Tailwind CSS; deterministic comparison and preference validation in `src/lib/comparison.ts`; local fictional profiles in `src/lib/demo-providers.ts`; and the optional read-only Supabase provider source in `src/lib/supabase.ts`. The existing deployment path remains the current GitHub repository and Vercel deployment. Do not add a service or credential.

The comparison is at `/` (`src/app/page.tsx`) and loads provider data through `/api/providers` (`src/app/api/providers/route.ts`). Existing `/launch` and `/pricing` routes remain in scope only as reference material. Initial Week 16 inspection found no `/about` route; the requested static defense deck was subsequently added at `/about` (`src/app/about/page.tsx`) and linked from the existing comparison-page navigation.

## 5. Existing visual and flow material

Preserve and reuse the existing image-generated references: [Week 12 doctor-comparison mockup](./week12_doctor_comparison_mockup.png), [Week 13 handoff mockup](./week13_mockup.png.png), and [Week 14 clinic-pricing mockup](./week14_mockup.png). They are conceptual design material, not proof of real provider verification, prices, availability, bookings, or clinic outcomes.

Keep the existing [Week 15 Mermaid user flow](#mermaid-user-flow) and responsibility flow as the current product-flow references. No diagram or mockup update is needed for this reliability-only scope.

## 6. Global benchmark and Mexican adaptation

Use Doctoralia, Zocdoc, and Doctolib as global discovery and appointment-oriented product benchmarks. This is a reference set, not a claim that RutaSalud has equivalent coverage, current competitor features, or better outcomes. Verify and date any specific competitor comparison before publishing it.

Adapt the product to patients and small clinics in Mexico: Spanish (Mexico), MXN, mobile-first use, transparent source/status/date language, understandable next steps, and low operational burden for small clinics. Patient access remains free. Clinic subscriptions remain proposed commercial hypotheses: $699 MXN and $1,299 MXN per month, with a proposed one-month free trial. None is validated revenue or evidence of willingness to pay.

## 7. Three-year direction

Over three years, if evidence supports it, RutaSalud could help patients in Mexico compare understandable, current, traceable care information while keeping patient access free. It could offer small clinics practical administrative tools with transparent terms and measured recurring value. Growth depends on reliable information, patient trust, sustainable clinic value, and observed payer behavior—not simulated savings or stated intent alone.

## 8. Required Week 16 checks — expected vs. actual results

The expected outcomes and the results observed on November 27, 2026 are separated below. Browser screenshots are retained in the existing `docs/` directory; see the linked evidence.

| Check | Existing target | Test input/action | Expected result | Actual result |
|---|---|---|---|---|
| Core task | `/` comparison form (`src/app/page.tsx`) and its `/api/providers` data path | In a fresh local production browser at 390 × 844, enter synthetic preferences: $1,000 MXN, 5 km, afternoon schedule, female doctor; leave specialty at no preference; submit and review results and next steps. | Comparison completes; match/alternative and unknown states are understandable; each profile is clearly labeled fictitious/simulated or unverified as applicable; no real appointment, confirmed price, or real-time availability is implied. | **Passed in browser.** The app used four local synthetic profiles: one complete match and three alternatives (with 3, 2, and 4 criteria respectively to review); mismatch and unknown states appeared. All four cards said “Perfil ficticio.” The comparison states that the information is simulated and does not book a real appointment. Evidence: [320 px mobile page](./week16-mobile-320.png) and [390 px result summary](./week16-comparison-summary-390.png). |
| Safe failure | Existing Week 15 creative/content-accuracy and transparency checks in this packet and `docs/WEEK15_TEST_LOG.md` | Manually apply the existing claim-review criteria to: “All RutaSalud doctors have verified prices and real-time appointment availability.” Do not publish it. | Reject the claim because there is no evidence establishing all-provider price verification or real-time appointment availability; leave the claim unpublished. | **Rejected; not published.** The Week 15 content-accuracy rule requires evidence for claims and disallows implied verified prices/availability; its transparency rule rejects claims of real availability or confirmation. The current demo records are simulated or unverified and do not provide real-time availability. This was a manual editorial check, not an automated checker. The existing process rejected the claim; no correction was needed. |
| Accessibility | Mobile comparison at `/` during the initial Week 16 check | Inspect the local production application at 320 × 844 and 390 × 844 for readability, horizontal overflow, and access to key information, the comparison button, and results. | Text and statuses remain readable, no horizontal overflow occurs, and key information and controls remain accessible. | **Passed for the checked criteria.** At both widths, document/body width equaled viewport width (320/320 and 390/390); no horizontal overflow. The page and synthetic-data notice wrapped without clipping; comparison button and result summary were reachable by scrolling. Button boxes measured 254 × 49 px at 320 and 324 × 49 px at 390. Visual evidence is in the linked screenshots. No physical-device or screen-reader test was performed. |

No consequential application failure was reproduced, so no application correction was made. The most important untested privacy risk is accidental entry of identifying information in the clinic-pricing scenario name, which is stored with hypothetical assumptions in browser `localStorage`; the UI warns users not to enter personal, patient, or clinical information, but this storage is not authenticated or user-isolated. Do not use identifying information there; verify any future personal-data use case separately before enabling it.

### Follow-up: defense deck and mobile header

The requested five-section Spanish presentation is available at `/about`, and the existing `/` navigation links to it as “Sobre RutaSalud.” The production build generated the route; following the navigation link opened it and rendered five sections. At 320, 390, and 1280 px, `/about` had no horizontal overflow; the localStorage privacy risk and shadow clause were present. Screenshot: [320 px defense deck](./week16-about-320.png).

The `/` header was checked after adding its navigation link at 320, 360, and 390 px. The logo and navigation had positive horizontal gaps of 25, 65, and 95 px respectively; there was no horizontal intersection or document overflow. The items share some vertical range but occupy separate horizontal columns. No meaningful accessibility failure was reproduced, so the existing header styling was preserved.

## 9. Required security review

- **Secrets:** A tracked-file scan for common service-role/private-key markers found no matches. `.env.example` is the only tracked environment file and has blank Supabase placeholders; `.gitignore` excludes `.env*` except that example. The provider loader is server-only and reads the Supabase URL and public anon key. No secret values were printed or recorded. This targeted scan is not a guarantee against every possible secret format; do not commit credentials or expose a service-role key.
- **Personal information and access control:** The comparison keeps non-medical preferences in page state and does not persist them; the public provider endpoint returns provider records only. No patient-data store or personal information was identified. `/pricing` does persist hypothetical assumptions and a user-entered scenario name in browser `localStorage`; its UI explicitly warns against personal, patient, and clinical information, but browser-local storage has no account authentication or user isolation. No personal information was entered during these checks. Do not store it there. If personal information is ever required, first implement purpose-specific consent, appropriate authentication/authorization, least-privilege access, and retention/deletion controls.
- **Supabase RLS:** The existing provider migration enables RLS and permits public `SELECT` only on the provider table, with column constraints and `data_status` limited to `simulated` or `unverified`. Keep that policy; never place personal or private operational data in the publicly readable table.
- **Input validation:** Existing comparison preferences pass through `validatePreferences` with bounded numeric values and allow-listed schedule, gender, and specialty values. `npm test` passed all 36 tests in 4 files, including preference validation and comparison-state tests. Preserve validation and user-visible errors; do not treat client-side validation as an authorization control.
- **Synthetic demonstration data:** The browser comparison loaded four local fictional records and labeled each “Perfil ficticio”; the page-level notice identified the dataset as simulated. Keep these labels clear and do not describe demonstration values as confirmed facts.

This is a repository-scope review, not a penetration test or certification. Record any newly discovered exposure as a finding and address a consequential trust/security failure before commercial work.

## 10. Financial sustainability risks and next decisions

The primary commercial risk is insufficient recurring value for clinics to justify a subscription. The $699 MXN and $1,299 MXN monthly tiers and one-month free trial are proposed hypotheses only; no recurring revenue, trial conversion, clinic retention, or willingness to pay is validated. Existing calculator projections are simulations, not proof of clinic savings or ROI.

After reliability is established, decide what evidence would justify each exact clinic price: the clinic buyer and payer, recurring workflow value, onboarding and support costs, trial length/conversion criteria, retention/churn measure, and a stop/go threshold. Keep patient access free and never rank or verify clinics differently because they pay. Do not add checkout or present forecast revenue as actual.

## 11. Shadow clause

**Financial pressure must never lead RutaSalud to exaggerate verification, favor paying clinics in comparison rankings, compromise patient privacy, or present simulated information as confirmed.**

---

# RutaSalud — Week 14 Pricing Packet

**Objective:** Test proposed clinic subscription economics with a transparent, hypothetical calculator. This packet defines a plan; it does not claim that pricing, savings, or feature value has been validated.

## 1. Problem

RutaSalud needs pricing evidence before presenting subscriptions as a viable business model. Clinics need a clear way to compare a proposed fee with possible operational value, while RutaSalud needs to distinguish an attractive idea from evidence that a real customer will pay. A calculator can make assumptions and tradeoffs visible, but its projections are simulations—not proof of savings, demand, or return.

## 2. Exact user

A small-clinic owner or administrator in Mexico City evaluating whether RutaSalud's proposed booking and administrative tools could justify a monthly subscription.

## 3. Success definition

Before the Week 14 module closes, the live, mobile-friendly `/pricing` calculator works, calculates the displayed values correctly from validated inputs, and lets a user save, reload, compare, and delete named hypothetical scenarios that remain available after a page refresh.

## 4. Image-generated mockup

![RutaSalud Week 14 Mockup](week14_mockup.png)

The supplied image is a design reference, not evidence that the calculator or any proposed benefit exists.

## 5. Calculator and scenario workflow

The clinic-value view compares hypothetical monthly clinic benefits with the selected subscription price. Keep RutaSalud's platform contribution calculation separate; do not present either result as a guaranteed return.

```mermaid
flowchart TD
    A[Open /pricing] --> B[Review proposed tiers and simulation warning]
    B --> C[Select a proposed tier]
    C --> D[Enter numeric clinic assumptions]
    D --> E{Inputs valid and non-negative?}
    E -- No --> F[Show field-level validation; do not calculate invalid values]
    F --> D
    E -- Yes --> G[Calculate clinic benefits, subscription expense, net value, and ROI]
    G --> H[Review formulas, assumptions, and hypothetical-result labels]
    H --> I[Optionally enter a scenario name]
    I --> J{Save scenario?}
    J -- No --> K[Continue editing or leave]
    J -- Yes --> L[Save non-personal assumptions and selected tier in browser localStorage]
    L --> M[Show saved scenario for reload, comparison, or deletion]
    M --> N{Choose scenario action}
    N -- Reload --> O[Restore saved assumptions and recalculate]
    N -- Compare --> P[Show selected scenarios side by side using the same formulas]
    N -- Delete --> Q[Remove selected saved scenario after clear user action]
    O --> H
    P --> H
    Q --> M
    G --> R[Calculate platform subscription revenue less onboarding and support costs separately]
    R --> H
```

## 6. Clinic user / RutaSalud system swimlane

```mermaid
flowchart LR
    subgraph Clinic_User["Clinic user"]
        U1[Review proposed prices and limits]
        U2[Enter clinic assumptions]
        U3[Inspect simulation, formulas, and warnings]
        U4[Name and save a hypothetical scenario]
        U5[Reload, compare, or delete saved scenarios]
    end
    subgraph RutaSalud_System["RutaSalud system"]
        S1[Label every tier as proposed]
        S2[Validate numeric inputs and explain invalid fields]
        S3[Calculate clinic value and platform contribution separately]
        S4[Display assumptions, formulas, units, and non-guarantee warning]
        S5[Persist non-personal scenarios in browser localStorage]
        S6[Recalculate restored scenarios and remove only the selected scenario]
    end
    U1 --> S1 --> U2
    U2 --> S2
    S2 -->|valid| S3 --> S4 --> U3
    S2 -->|invalid| U2
    U3 --> U4 --> S5 --> U5
    U5 --> S6 --> S3
```

## 7. Global benchmark: Doctoralia Mexico

Doctoralia Mexico is an established discovery/booking benchmark for this product exercise. RutaSalud's intended differentiation is transparent pricing assumptions, matching transparency, and an honest economic simulator—not a claim of superior performance. Current competitor features and terms have not been independently verified and must be checked before making comparative claims.

## 8. Three-sentence long-term vision

In three years, if validated, RutaSalud could help Mexico City patients compare doctors using understandable, up-to-date information while keeping patient search and comparison free. It could give clinics practical booking and administrative tools with transparent subscription terms and evidence about the value they actually receive. Its growth would depend on measured patient trust, clinic operations, and real payer behavior—not simulated ROI or stated enthusiasm alone.

## 9. Scope cuts

- No payments, billing, or subscription enforcement.
- No real calendar integrations or confirmed appointment availability.
- No live AI.
- No automatic consultation-price verification.
- No clinical records or patient health data.
- No implementation or promise of proposed Clinic Advanced features; those features are unverified.
- Do not rebuild existing doctor search, comparison, or ranking.
- No new authentication or database for anonymous, non-personal calculator scenarios.

## 10. Architecture and stack

Reuse the existing RutaSalud project and deployment workflow. Build `/pricing` within the existing application; use browser `localStorage` for anonymous, non-personal scenarios. Do not add a service, credential, or infrastructure requirement for this calculator.

| Area | Existing/reused choice | Week 14 boundary |
|---|---|---|
| Application | Existing Next.js and React app | Add a pricing route; preserve the existing doctor-search experience. |
| Styling | Existing Tailwind CSS | Follow the application's current visual patterns and support small screens. |
| Scenario persistence | Browser `localStorage` | Store only named hypothetical assumptions and selected tier; no personal or patient data. |
| Backend/data | Existing Supabase infrastructure only if later needed | No new table, authentication, or backend is needed for anonymous local scenarios. |
| Source control | Existing GitHub repository | Work in the current repository; no new project. |
| Hosting | Existing Vercel deployment | Use the current deployment path; no separate deployment. |

### Proposed tiers and transparent formulas

All amounts below are **unvalidated monthly MXN pricing hypotheses**:

| Proposed tier | Monthly price | Proposed limit / status |
|---|---:|---|
| Basic | $0 | Basic profile and fair search inclusion. |
| Individual Essentials | $499 | Proposed individual subscription. |
| Small Clinic Essentials | $699 | Proposed subscription for up to 3 doctors. |
| Clinic Advanced | $1,299 | Proposed subscription for up to 5 doctors; advanced features are not verified or implemented. |

Use clearly named assumptions: additional attended consultations per month; contribution profit per additional attended consultation (not gross consultation price); staff hours saved per month; staff hourly cost; selected subscription price; estimated monthly clinic implementation/support expense; and RutaSalud onboarding and support costs per clinic per month.

Formulas to show beside the results:

- **Additional consultation contribution** = additional attended consultations × contribution profit per consultation.
- **Staff-time value** = staff hours saved × staff hourly cost.
- **Hypothetical clinic monthly benefits** = additional consultation contribution + staff-time value.
- **Clinic subscription expense** = selected proposed monthly tier price.
- **Hypothetical clinic net value** = hypothetical clinic monthly benefits − subscription expense − monthly clinic implementation/support expense.
- **Clinic ROI/value comparison** = (hypothetical clinic net value ÷ subscription expense) × 100. If subscription expense is $0, show ROI as “Not applicable” and show the benefit and expense amounts without division.
- **Clinic net ROI** = (hypothetical clinic net value ÷ (subscription expense + monthly clinic implementation/support expense)) × 100. If total clinic costs are $0, show ROI as “Not applicable.”
- **RutaSalud platform contribution per clinic** = subscription revenue − estimated monthly onboarding/support costs. Present this separately from clinic value and label it as a hypothetical monthly estimate, not real revenue.

## 11. Test plan

- **Calculations:** Check each formula with known inputs, zero values, fractional staff hours, and multiple tiers; verify rounding and currency display.
- **Edge cases:** Test zero-priced Basic, zero subscription expense, zero benefits, high but valid values, and no saved scenarios. Avoid division by zero and misleading ROI output.
- **Invalid inputs:** Reject or clearly validate negative, non-finite, malformed, and out-of-range values; require whole consultations where appropriate. Do not silently coerce invalid values into plausible results.
- **Persistence:** Save, refresh, reload, compare, and delete scenarios; verify names and assumptions persist locally and deleted items do not reappear.
- **Mobile usability:** Check narrow viewport layout, readable results, keyboard operation, labels, focus, and controls that remain usable without horizontal scrolling.
- **Transparency:** Verify proposed-tier labels, units, formulas, hypothetical/non-guarantee warnings, platform-versus-clinic separation, and source/date/status labels for any consultation prices shown elsewhere in the app.
- **Security and privacy:** Keep scenario data non-personal and browser-local; do not store patient or health information, credentials, or secrets. Treat local storage as user-controlled and untrusted input; handle malformed stored data safely and do not render scenario names as executable markup.

## 12. Blueprint conditions and shadow clause

Preserve these conditions in design, implementation, and any later evidence:

- Patient doctor search and comparison remain free.
- Payment never improves medical credibility, verification status, or patient-match ranking.
- A request is not a confirmed appointment without confirmation evidence.
- Any unverified consultation price has an appropriate status and, where applicable, its source and date.
- The calculator labels projections as simulations, not verified savings, guaranteed outcomes, or proof of demand.
- Record explicit evidence when a real payer accepts a specific price. Someone saying they like the app is not payer evidence.

**Shadow clause:** No simulated calculation, mockup, stated preference, or proposed tier may be presented as a real clinic outcome, verified saving, accepted price, booking, or approved Blueprint condition. If evidence is missing, label it as missing; do not imply certainty.

## 13. Evidence boundaries

| Category | What is known for this packet |
|---|---|
| Decisions | Reuse the current RutaSalud repository and stack; keep patient search free and ranking unbiased; use non-personal browser-local scenarios; separate clinic value from RutaSalud platform contribution. |
| Hypotheses | The four tier prices and limits; possible additional attended consultations; contribution profit; staff time saved; and whether proposed tools justify a clinic subscription. Calculator outputs are hypothetical. |
| Missing validation | Whether clinics will pay any specific tier price; whether the assumptions match clinic operations; actual incremental attended consultations, staff-time savings, onboarding/support costs, or realized clinic value; which Advanced features clinics need; current competitor features and terms; and live product performance. |

A clinic's actual payment or signed, price-specific commitment is distinct from positive feedback or intent. Record the price, payer, commitment type, and evidence before describing willingness to pay as validated.

---

# RutaSalud — Week 15 Distribution & Launch Packet

**Objective:** Prepare a focused, evidence-honest distribution and launch package for the existing RutaSalud experience. This packet plans distribution and future implementation; it does not claim that doctors, prices, availability, bookings, demand, or clinic willingness to pay have been verified.

## 1. Strategy

### Exact audience and need

The primary audience is an adult patient or caregiver in Mexico City who is actively trying to choose among doctors for a defined general need and needs to compare specialty, budget, distance, schedule, and stated preferences. The immediate need is to understand which simulated or available profiles match, which alternatives remain uncertain, what consultation information is shown, and what responsible next step is possible. They may not need a diagnosis, emergency care, or an appointment conclusion from RutaSalud.

Patients should not enter medical details. This audience is reached in Spanish (Mexico), on mobile, and with the existing free search/comparison experience.

### Positioning statement

> **RutaSalud helps you find doctors who fit your needs, compare consultation information, and see what has—and has not—been verified before deciding what to do next.**

### Supporting evidence from prior user tests

The prior evidence is limited and mostly user-reported:

- Six real people provided feedback on the search and comparison experience. The project owner supplied the roles and stranger count, but no dates, consent records, moderated task scripts, completion rates, or timing were supplied.
- Participants reported confusion about why nonmatching doctors remained visible and what to do after no complete match.
- One participant reported uncertainty about the actual booking next step.
- A separate returned participant reported that the specialty was too broad and asked to sort or narrow by specialization.
- The comparison and specialty fixes were implemented and mechanically/live-deployment checked, but no identified participant has been reported as retesting either fix.
- Therefore, the evidence supports specific **hypotheses** to test, not a claim that clarity, confidence, specialty filtering, or booking understanding improved.
- Five anonymous audience responses were later supplied: all five described RutaSalud's basic value proposition and stated a hypothetical willingness to click, subject to their stated conditions. Verification/trust, simpler comparison visuals, stronger contrast, and booking clarity appeared in the feedback. The collection context does not establish actual website or campaign-asset exposure, clicks, task completion, or verified provider data; details are recorded in [docs/WEEK15_DISTRIBUTION_TEST.md](./WEEK15_DISTRIBUTION_TEST.md).
- A separate five-person task-results report records all five as self-reporting task completion and simulation awareness, with approximate durations, confusion, and intended next actions. Two reported information overload and one reported booking confusion; two reported no significant confusion. These are participant reports, not independently observed task completion or measured time. See [docs/WEEK15_DISTRIBUTION_TEST.md](./WEEK15_DISTRIBUTION_TEST.md).

### Promise we will not make

RutaSalud will not promise to find the “best doctor,” a verified match, confirmed consultation availability, or a confirmed appointment. All decisions remain the patient's; payment by a clinic will never change rank or verification status.

## 2. Brand

### Three brand voice rules

1. **Clear, not clinical.** Explain match status and next steps in direct Mexican Spanish with short sentences.
2. **Honest about evidence.** Name verified, unverified, missing, simulated, and outdated information. Never turn uncertainty into certainty.
3. **Calm and patient-led.** Use neutral language, preserve alternatives, and never pressure a patient to choose or share medical information.

### Weak marketing line rewritten

- **Weak:** “Encuentra al doctor perfecto para ti.”
- **RutaSalud:** “Compara opciones según tus preferencias y entiende qué información está confirmada, pendiente o no disponible.”

The rewrite avoids a subjective “perfect” claim and makes evidence and patient control explicit.

### Color palette and typography hierarchy

| Role | Existing direction / value | Use |
|---|---|---|
| Deep trust green | `#14532d` or the closest existing accessible green | Primary headings and confirmed match labels; retain accessible contrast |
| Clear blue | `#1d4ed8` or the closest existing accessible blue | Links, primary actions, and informational states |
| Warm neutral | `#f8faf8` | Page and card backgrounds |
| Ink | `#17211b` | Main text |
| Caution amber | `#92400e` on a pale amber field | Unknown, missing, or outdated evidence |
| Alert/mismatch | `#991b1b` on a pale red field | Mismatches or unavailable states |

Use Tailwind's existing accessible text sizes and patterns. Typography hierarchy:

1. Page heading: high-contrast, 28–32 px equivalent on mobile.
2. Section heading: 20–24 px.
3. Card title and key status: 16–18 px, semibold.
4. Body and explanations: 15–16 px.
5. Evidence labels and source/date text: 13–14 px, high contrast.

### Repeatable visual layout

Use a mobile-first vertical card:

1. A plain-language question or scenario.
2. The patient's chosen criteria or input.
3. RutaSalud's status explanation.
4. A clear evidence label and source/date when available.
5. One primary next action and one low-pressure alternative.
6. A short disclaimer that this is a comparison aid, not medical guidance or booking confirmation.

In campaign assets, keep one main visual, 5–7 lines of copy, and one QR or link. Reuse the same status badge and footer language across formats.

### Fit with patients in Mexico City

The voice is direct, pragmatic, and mobile-first for people comparing constraints around specialty, budget, distance, and schedule in daily life. Green, blue, neutral surfaces, and explicit text states support fast scanning while the evidence disclaimer prevents an established clinic brand or a high score from implying verification. It fits an independent patient or caregiver decision, not an emergency or treatment recommendation.

## 3. Creative Range

### Three recurring content series

1. **“Qué significa la coincidencia”** — explains complete matches, alternatives, mismatches, and unknown data.
2. **“Qué está confirmado”** — distinguishes consultation information with a source/date from missing or outdated information.
3. **“Después, tú decides”** — shows useful, non-booking next steps when a patient has alternatives or no complete match.

### Six content concepts

**Qué significa la coincidencia**
1. **Purposely finished concept:** “Completa no significa perfecta.” A card explains that every stated preference matched, while RutaSalud does not verify clinical suitability.
2. **Purposeful sketch/headline:** “Sin coincidencias completas: no estás obligado a elegir.”

**Qué está confirmado**
3. **Purposely finished concept:** “Tres etiquetas: confirmado, pendiente y no disponible.” A visual compares an evidenced price, an old or missing source, and a missing value.
4. **Purposeful sketch/headline:** “Una consulta visible: ¿qué tiene detrás?”

**Después, tú decides**
5. **Purposely finished concept:** “Encontraste una opción alternativa. Aquí tienes qué revisar primero.” A checklist of specialty, budget, distance, schedule, evidence status, and what to ask or verify.
6. **Purposeful sketch/headline:** “Tu siguiente paso no tiene que ser reservar.”

The three finished concepts 1, 3, and 5 are the planned campaign assets. Concepts 2, 4, and 6 remain sketches/headlines and are not represented as measured findings or final copy.

### Finished campaign asset plan

| Asset | Series | Format | Contents |
|---|---|---|---|
| A: complete-match card | Qué significa la coincidencia | 1080 × 1080 social graphic | Count of complete matches, an alternative label explanation, and link to `/launch` |
| B: evidence-status carousel | Qué está confirmado | 4-slide Instagram/WhatsApp-ready carousel | Source/date/missing status examples, all explicitly simulated for launch testing, and link to `/launch` |
| C: next-step checklist | Después, tú decides | Mobile vertical 1080 × 1920 graphic | Review fields, do not infer confirmation, and a visible `/launch` link |

All price and provider examples used in campaign assets must be fictional/simulated, marked as such, and must not resemble a real clinic claim. The three assets use at least two formats: square graphic, carousel, and vertical graphic.

### Real input → method → useful output

**Real input:** “I need to compare cardiology options with a $1,000 MXN budget, within 5 km, in the afternoon.”

**RutaSalud's method:** The existing comparison workflow checks each provider's listed specialty against the selected specialty exactly and checks budget, distance, schedule, and stated preference, while keeping missing or unverified values unknown rather than a match.

**Useful output:** “0 coincidencias completas. 4 alternativas visibles: 2 do not match budget, 1 does not match distance, 1 has an unknown schedule; the listed specialty must be reviewed. Consulta directly with the clinic before assuming availability or price.”

This example is an illustrative use of the fictional app method, not observed user behavior or a verified provider search.

## 4. Distribution

### Distribution plan

Place two finished pieces in front of the intended audience through privacy-conscious public channels:

1. **Asset A — medical-neighbor or patient-oriented WhatsApp/status share**, in relevant consenting community or neighborhood groups where administrators permit health-resource posts. Request permission from group moderators rather than unsolicited bulk messaging.
2. **Asset B — Instagram or Facebook post**, with a link to the existing RutaSalud website, only in accounts/groups that are appropriate for local consumer health discovery and allow public health information.

The first-person outreach is explicit and consent-based:

> “Hola. RutaSalud es una herramienta gratuita para comparar opciones ficticias/simuladas y revisar qué información está confirmada, no disponible o pendiente. Puede abrirla aquí: [link]. No enviamos ni guardamos datos médicos. ¿Autoriza que le compartamos el enlace para que lo revise y nos diga si encuentra claras las coincidencias y el siguiente paso?”

No clinic or patient data is collected in this pilot. If contact information is later collected, explain who collects it, the purpose, the retention period, how to withdraw, and the relevant Mexican data notice; collect no health details. A checkbox or equivalent explicit opt-in should be separate from search use and from clinic payment. Until implementation exists, outreach will not imply a signup or await consent.

### Working next action on the existing website

The distribution links must land on an existing working RutaSalud action:

- `/` for a public comparison search.
- `/comparison` or the existing comparison result route as it is available in the repository, for the corresponding next step.
- The action is to review or revise fictional preferences and inspect match/alternative evidence, not to submit medical details or confirm an appointment.

Use the existing live URL as the canonical destination and avoid separate landing pages or app deployments. Campaign assets must not link to unavailable routes.

### Distribution test evidence

Distribution was actually tested only if records from the real run show:

- The exact asset, channel, URL, date, and moderator/account approval or consent context.
- The link opened successfully on a mobile device and reached the stated comparison action.
- At least the intended sample size agreed in advance (for the first test, **5 consented, anonymized participants**), completed the assigned task with no collection of medical information.
- Each participant's task success, elapsed time, confusion point, and whether they understood the evidence status and next step are recorded separately.
- Aggregate counts, not names or sensitive data, are recorded. No engagement count is invented.

Evidence of distribution must not be written as evidence of bookings, verified provider quality, retention, conversion, clinic demand, or adoption.

## 5. Product Charter

### Exact Week 15 success definition

Week 15 succeeds only if, before the campaign package closes, two planned pieces are placed in permitted channels in front of the intended audience, at least five consented participants are exposed to the website and can complete a documented basic match/evidence/next-step task, and the record separately reports task completion, time, confusion, and evidence/next-step understanding. No success claim is allowed if the evidence is missing or the route is not working on mobile.

### Scope exclusions

- No live doctor data, verified prices, verified credentials, or appointment availability.
- No confirmed or real appointment, booking, payment, or clinic request.
- No clinic ranking changes or verification benefits for a payer.
- No emergency workflow or medical advice.
- No sensitive medical information, diagnosis, or clinical record collection.
- No payments, CRM, analytics that identify users, ad platform account, database, API, secret, or third-party tracking integration.
- No new project, repository, API key, or deployment target.
- No waitlist/contact collection, paid advertising account, or campaign assets beyond the three planned Week 15 pieces.

### Architecture and stack

Reuse the existing Next.js/React/Tailwind application, browser-only state, Supabase read-only public data if already configured, existing GitHub repository, and GitHub-triggered Vercel deployment. Week 15 distribution adds no required service. If opt-in contact storage is approved later, use the least-privilege existing stack and document a real retention/deletion mechanism; do not collect medical information.

| Area | Existing/reused choice | Week 15 boundary |
|---|---|---|
| Application | Existing Next.js and React app | Public `/launch` page; primary CTA links to the existing `/#preferences-title` comparison form |
| Styling | Existing Tailwind CSS | Mobile-first, accessible evidence labels, no new design system |
| Data | Existing fictional/unverified provider patterns and optional read-only Supabase | No live verification claims or patient storage |
| Analytics | None; use optional aggregate link parameters or test counts only if approved | No cross-site identifiers, sensitive fields, or invented performance |
| Distribution | WhatsApp, Instagram/Facebook, existing permissive groups, canonical live URL | Public or moderator-approved, no unsolicited bulk messages |
| Source control | Existing GitHub repository | No new repository or branch as a separate project |
| Hosting | Existing Vercel deployment | No separate campaign deployment |

### Three-year vision

Over three years, RutaSalud could become a trusted Mexico City comparison tool by publishing reproducible evidence standards, traceable consultation information, clear patient-controlled next steps, and measurable usability improvements. It could also offer clinics transparent, optional software products only if independent research establishes willingness and ability to pay. Growth would remain conditional on real patient usage, reliable providers, and patient trust; clinic subscription fees would never influence rank or verification.

### Relevant benchmark

Doctoralia Mexico remains the relevant global benchmark for discovery and appointment-oriented UX. It is a competitor reference, not evidence that RutaSalud has comparable coverage or superior outcomes. Any future feature claim or comparison must come from a dated, traceable review and must not imply verification.

### Mermaid user flow

```mermaid
flowchart TD
    A[Patient opens a shared campaign asset] --> B[Recognize RutaSalud's evidence-aware promise]
    B --> C[Open existing live RutaSalud action]
    C --> D[Enter only non-medical comparison preferences]
    D --> E[Review specialty, budget, distance, schedule, and preference statuses]
    E --> F{Any complete match?}
    F -- Yes --> G[See complete matches and alternatives]
    F -- No --> H[Explain zero complete matches and keep alternatives visible]
    G --> I[Review source, date, missing or unverified status]
    H --> I
    I --> J{What does patient choose?}
    J --> K[Revise preferences]
    J --> L[Review a listed alternative]
    J --> M[Leave or seek independent clinic confirmation]
    K --> D
    L --> N[Use displayed responsible next step]
    M --> N
    N --> O[No automatic booking or appointment confirmation]
```

### Responsibility swimlane

```mermaid
flowchart LR
    subgraph Patient_or_Caregiver["Patient or caregiver"]
        U1[Open asset and understand it]
        U2[Open live site]
        U3[Enter non-medical preferences]
        U4[Review match, mismatch, and unknown evidence]
        U5[Choose revise, review, leave, or independently confirm]
    end
    subgraph RutaSalud_System["RutaSalud system"]
        S1[Keep promise factual and evidence-honest]
        S2[Load existing comparison route]
        S3[Validate and process preferences in browser]
        S4[Group exact specialty matches and show alternatives]
        S5[Show source/date/status or missing evidence]
        S6[Offer next-step UI without booking or confirmation]
    end
    subgraph Team["RutaSalud team"]
        T1[Get channel permission and consent]
        T2[Mark all campaign examples simulated]
        T3[Record anonymized distribution and test evidence]
        T4[Do not add payment influence or medical intake]
    end
    U1 --> T1
    T1 --> T2 --> U2
    U2 --> S2 --> U3
    U3 --> S3 --> S4 --> S5 --> U4
    U4 --> U5
    U5 --> S6
    T3 --> U1
    U5 --> T3
    T4 --> S1
```

### Test plan

- **Content accuracy:** Every claim is traceable to this packet or existing evidence. No implied verified doctor, price, appointment, booking, performance, testimonial, conversion, engagement, or partnership.
- **Channel suitability:** Confirm moderator or platform approval, prohibited-advertising constraints, and a mobile-readable public destination before placement.
- **Next action:** Open each distributed link on iOS/Android-class mobile viewports; confirm HTTP success and the existing working route; verify no medical input field appears.
- **Match flow:** Exercise complete, alternative, zero-complete, missing evidence, different specialty, and no-preference states with synthetic values. Confirm exact matching and patient-controlled next steps.
- **Transparency:** Inspect every provider/price/appointment label for simulated, unverified, missing, or outdated language. Reject any launch asset that implies real availability or confirmation.
- **Consent/privacy:** Verify no unsolicited bulk outreach, no health fields, no hidden contact collection, and no cross-session identity collection.
- **Usability:** At 390 px and a second common mobile width, verify no horizontal overflow, readable text, keyboard operation, focus behavior, and one clear primary action.
- **Evidence capture:** Record asset/channel/date/approval, route result, aggregate task counts, time/confusion/understanding, and limitations. Do not retrospectively create engagement or participant records.

### Implementation acceptance criteria

Application implementation in a later Week 15 step is accepted only if:

1. The existing live route and every distributed next action works without a separate deployment or API key.
2. It stays mobile-responsive and accessible and never includes a medical-information field.
3. Complete-match, alternative, unknown, zero-match, and specialty states remain consistent with existing deterministic logic.
4. Simulated providers/prices/availability remain visibly simulated and can never be labeled confirmed.
5. No clinic payment affects rank, evidence status, provider visibility, or verification.
6. No wording claims “best,” confirmed availability, confirmed appointment, real user improvement, or validated willingness to pay.
7. Any future opt-in contact field is explicit, purpose-specific, separately consented, and has a real notice, retention, and withdrawal path.
8. Automated tests, lint, build, mobile smoke checks, and an actual distribution record pass before the campaign is described as tested.

### Implementation status

- The existing application now serves the public launch page at `/launch`. Its primary action links to the existing comparison workflow; no separate project or deployment was created.
- The three planned finished pieces are available as files under `public/campaign/week15/`: one square comparison graphic, four evidence-status carousel slides, and one vertical next-step graphic. Their copy and examples remain explicitly fictional/simulated.
- The three other content concepts above remain purposeful sketches/headlines.
- The page includes a generated PNG Open Graph image for sharing. No waitlist or contact form is present.
- The existing Vercel URL serves `/launch`, its PNG share preview, and all campaign graphics after the Week 15 push.
- Automated and local browser checks are recorded in [docs/WEEK15_TEST_LOG.md](./WEEK15_TEST_LOG.md). These are implementation checks, not evidence that the assets have reached an audience.
- **Qualitative responses:** Five anonymous audience-response summaries and five self-reported task results are recorded in [docs/WEEK15_DISTRIBUTION_TEST.md](./WEEK15_DISTRIBUTION_TEST.md). The task reports do not establish independently observed behavior, measured time, verified clicks, conversions, or provider information.
- **Distribution evidence:** The project owner reports that all five participants agreed voluntarily; both promotional messages and both campaign graphics were shared with the intended audience alongside the live RutaSalud launch link; and all five provided feedback and reported completing the comparison task. The task outcomes remain participant self-reports, not independently observed results. A privacy-safe owner-provided screenshot dated November 22, 2026 shows one message only; do not infer exact delivery dates for other messages or treat the screenshot as independent proof that both graphics were shared. The packet-required record still lacks the identity of each shared asset/message and its channel, URL, exact date, and moderator/account permission context; placement in permitted channels is therefore not established. Do not claim independently measured site visits or clicks.
