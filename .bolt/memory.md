# Project memory

## Product intent & audience

- Personal engineering portfolio for a Java backend developer (TCS, joined April 2025; tenure calculated dynamically from joining date — no invented end date).
- Domain: enterprise healthcare applications. Audience: recruiters from India, UAE, and international product companies.
- Portfolio must make real enterprise experience and projects the centerpiece, demonstrating engineering thinking over technology lists.

## Brand personality & voice

- Confident, humble, authentic. "Strong engineers don't just write code — they understand the problems they're solving."
- Premium, minimal engineering aesthetic — NOT a "gaming website." Avoid generic AI-generated look.
- Strict honesty rules (from user request): no fabricated metrics, percentages, problem counts, rankings, or invented business impact; no confidential client names or internal architecture details; do not claim ownership of other teams' fixes (e.g., performance/CPU overhead).

## Visual design & UX direction

- Dark charcoal/near-black background, off-white typography, one restrained accent: electric green (muted lime acceptable).
- Space Grotesk for display/headings; JetBrains Mono for technical details.
- Subtle gradients, subtle animated grid backdrop in hero, generous clean spacing, smooth scrolling, scroll-triggered fade-in animations via Framer Motion.
- Professional project cards with detail views; expandable case studies.
- Avoid: neon excess, glowing cards, unnecessary 3D, fake terminals, excessive icons, skill percentage bars, flashy backgrounds.
- Fully responsive (mobile/tablet/desktop); accessible components; SEO metadata; working navigation; reusable components.
- Tech stack: Vite + React + TypeScript, Tailwind CSS, Framer Motion, Lucide Icons, Supabase for contact form.

## Decisions, constraints & rationale

- Built fresh from an empty workspace (no prior version to restore).
- Site sections: Hero (exact user headline/intro, resume + social CTAs, tasteful code-snippet visual), Experience timeline (TCS, 6 real contributions: JXPath→SpEL migration, SQL injection mitigation, production deployments incl. speech translation, security remediation, production verification, ActiveMQ/adapter-based communication), Projects (CargoFlow: full-stack logistics platform — Java/Spring Boot/JPA/PostgreSQL/Angular/JWT, delivery workflows, tracking, invoices, WhatsApp rate confirmation, email notifications; TokenScope: AI token-usage monitoring platform, must stay labeled "In Development / Concept" until implemented), "Engineering Beyond Code" case studies (problem / why it mattered / contribution / technologies / lessons), categorized Skills, "Beyond the IDE" (LeetCode/CodeChef placeholders + GitHub, data-driven, no fabricated stats), About, Contact (working form).
- Contact form is submit-only, saving to Supabase with RLS (row-level security) so messages can't be read or tampered with from the browser.
- No fake links or functionality: placeholders used for email, LinkedIn, GitHub, LeetCode, CodeChef; resume download serves a generated placeholder PDF until user supplies real one.
- Skills shown only as categories of used/studied technologies — no proficiency percentages or animated bars.

## Open questions & assumptions

- Awaiting real URLs: professional email, LinkedIn, GitHub, LeetCode, CodeChef.
- Awaiting real resume PDF to replace placeholder.
- Assumption: TokenScope remains concept-only until features are actually implemented — must not present planned capabilities as completed.
- Final QA pass expected for visual consistency, responsiveness, broken links, accessibility, and factual accuracy before delivery is considered final.