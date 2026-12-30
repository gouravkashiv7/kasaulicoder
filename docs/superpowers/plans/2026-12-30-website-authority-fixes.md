# Website Authority Fixes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix what is broken on the live site, then make the company's existing expertise visible: identity, articles, people, services and case studies.

**Architecture:** Blog and project text lives in MongoDB and is edited through the dashboards, so content fixes are files in `docs/` that Gourav pastes in. Code changes extend existing patterns: typed data in `lib/`, server pages in `app/`, presentational components in `components/`. Company facts sit in one file whose empty fields render nothing.

**Tech Stack:** Next.js 16.4 (app router), React 19, Tailwind 4, Mongoose, react-markdown 10, `node --test`, Biome, pnpm. One new dependency: `remark-gfm@^4`.

**Spec:** The website authority audit supplied on 2026-12-30, as corrected by "Audit verification" below. Where they differ, this file wins.

## Audit verification

Checked on 2026-12-30 against the repo at `c787913` and the live site.

**Confirmed:** raw JSX in the only live article; no legal name, address, email, phone or jurisdiction on Contact, About, Terms or Privacy; seven unpublished drafts; doubled Terms title; no service or author pages; generic headline; `brandoutline.md` describes a dark-mode learning platform.

**Wrong or overstated in the audit:**

| Audit says | What is there |
| --- | --- |
| Source code ownership is unexplained | The pricing FAQ says the client owns code and content once the final payment clears. Domain/hosting ownership, repository access and handover are missing. |
| Projects need to become case studies | Three already have problem, role, decisions and "the hard part" (Retreat Cottage, Operations Manager, Technoledge ERP). OffersNudge, Best eSIM Provider and Kaala Panchang do not. All six name the team. |
| Only the cost draft predates the pricing page | Drafts 01, 02 and 04 all say we do not sell fixed packages. |

**Missed by the audit:**

1. Every static page shares the homepage's Open Graph title and URL. Project and blog pages also show the homepage's title and image on X/Twitter. Cause: hard-coded values in `app/layout.tsx`.
2. The article's search description is just "Scalable SaaS", because `app/blogs/[slug]/page.tsx` prefers `tagline` over `description`.
3. `app/login/page.tsx` has the same doubled title as Terms.
4. Drafts 01, 03 and 04 use tables, which the renderer prints as raw pipes.
5. Drafts 01 to 04 contain `[Image: ...]` placeholders, and all seven start with a `# Title` that would repeat the page heading.
6. Drafts link to each other, so publishing out of order creates 404s.
7. Articles have no `BlogPosting` structured data.
8. Technoledge ERP claims production use but links to `test.campusevo.com`.

## Inputs needed from Gourav

Nothing below may be guessed. Tasks not listed here can start now.

| # | Input | Blocks |
| --- | --- | --- |
| A | Legal name, entity type, address, public email, phone (optional), governing-law state/courts, GSTIN or registration number if any. If the business is not registered, say so; the site must not imply it is. | Task 4 going live |
| B | Approval of the new headline (Task 6) | Task 6 |
| C | Confirmation of the handover answers (Task 7) | Task 7 |
| D | Sign-off on each draft's "Claims about us" and fact-check list | Publishing in Task 3 |
| E | Facts for the three thin case studies; which of the six projects were client work and which are our own products; permission to name clients | Task 10 |
| F | Which projects Avinash and Mohit really worked on | Their profile pages (Task 8) |

Terms and Privacy changes should be read by a lawyer before they go live.

## Global Constraints

- No invented facts, clients, statistics, testimonials or results. No ranking or revenue promises.
- Plain English in all public copy.
- Prices come only from `lib/pricing.ts`; never retype them in components.
- New Material Symbols icon names must be added alphabetically to `iconNames` in `app/layout.tsx`.
- Reuse `primaryButton`, `secondaryButton`, `SectionIntro`, `Icon`, `textLink` from `@/components/ui/marketing`.
- Files under test may only use relative imports with `.ts` extensions (`node --test` does not resolve `@/`).
- Work on a branch, not `main`. Before each commit run `pnpm test && pnpm lint && npx tsc --noEmit`; all pass today (37 tests).
- Agents do not write to the production database. Gourav publishes through the dashboard.

## Review Focus

- An article that shows HTML or JSX inside a code block → allowed; only markup outside code is rejected (Task 1).
- Text such as `a < b` or `<https://example.com>` → not mistaken for a tag (Task 1).
- A superadmin editing an already-live post → checked too, since that path skips approval (Task 1).
- Company facts partly filled in → only the known lines show, with no empty labels or "null" (Task 4).
- Two team members with the same name, or a former member → no wrong profile, no broken link (Task 8).

---

## Phase 1: Stop the damage (start now)

### Task 1: Tables in articles, and a publishing check

**Files:**
- Create: `lib/blogMarkup.ts`
- Modify: `components/blogs/BlogContent.tsx`, `components/auth/MemberDashboard.tsx:913`, `app/api/admin/blogs/[id]/route.ts`, `app/api/member/blogs/[id]/route.ts`
- Test: `backend/lib/__tests__/blogMarkup.test.ts`

**Interfaces:**
- Produces: `findUnsupportedMarkup(content: string): string[]`, returning one readable problem per kind found; empty means publishable.

- [ ] **Step 1: Write the failing tests**

```ts
test("flags JSX, HTML, image placeholders and a repeated title", () => {
  assert.equal(findUnsupportedMarkup('<motion.div className="x">').length, 1);
  assert.equal(findUnsupportedMarkup("<h2>Hi</h2>").length, 1);
  assert.equal(findUnsupportedMarkup("[Image: a desk. Alt text: desk]").length, 1);
  assert.equal(findUnsupportedMarkup("# Title\n\nText").length, 1);
});

test("allows Markdown, code samples, autolinks and comparisons", () => {
  for (const ok of [
    "## Heading\n\n| a | b |\n| --- | --- |\n| 1 | 2 |",
    "```jsx\n# comment\n<motion.div />\n```",
    "Use `<Image />` here",
    "See <https://example.com>",
    "if a < b and c > d",
    "![Alt](/blog-covers/x.png)",
  ]) assert.deepEqual(findUnsupportedMarkup(ok), []);
});
```

- [ ] **Step 2:** Run `pnpm test`. Expected: FAIL, module not found.
- [ ] **Step 3:** Implement. Remove fenced and inline code first, then test for a tag (`/<\/?[A-Za-z][\w.]*(?=[\s/>])/`), a line starting `[Image:`, and a line starting `# `.
- [ ] **Step 4:** Run `pnpm test`. Expected: PASS.
- [ ] **Step 5:** Call it in both PATCH routes, returning 400 with the joined problems as `error`. Admin route: only when `status === "active"`, on the stored content, before updating. Member route: only when the post would stay active after the save. Setting a post inactive must always work.
- [ ] **Step 6:** Check that both dashboards display the returned `error`; fix whichever does not.
- [ ] **Step 7:** Run `pnpm add remark-gfm@^4` and pass `remarkPlugins={[remarkGfm]}` to `ReactMarkdown` in both components. Add a `table` renderer that wraps the table in `<div className="overflow-x-auto">` for phones.
- [ ] **Step 8:** In the dashboard preview, paste draft 03's tables. Expected: real tables that scroll sideways at 375px.
- [ ] **Step 9:** Commit `feat: render tables in articles and block unsupported markup`.

### Task 2: Repair the live article

**Files:** Create `docs/blog-drafts/00-building-the-future-of-scalable-saas.md`, in the same layout as the other drafts.

- [ ] **Step 1:** Convert the live text to Markdown: `h2`/`h3` tags to `##`, the list to `-`, the blockquote to `>`. Drop the two decorative Unsplash images and the "Why This Matters for Students" section, which addresses the old audience. Remove "Futuristic UI engineered for performance". Change no other claims.
- [ ] **Step 2:** Set new fields. Tagline: `What a SaaS product needs in place before it grows`. Description: `What a SaaS product needs to grow without breaking: sound architecture, automated deployment, search-friendly pages and monitoring.`
- [ ] **Step 3:** Run `findUnsupportedMarkup` on the body. Expected: `[]`.
- [ ] **Step 4:** Commit `docs: add Markdown version of the live article`.
- [ ] **Step 5 (Gourav):** Paste it in through the member dashboard, keeping the slug. This does not need to wait for the Task 1 deploy.
- [ ] **Step 6:** Verify: `curl -s https://www.kasaulicoder.com/blogs/building-the-future-of-scalable-saas | grep -c 'motion.div'` prints `0`.

This is a repair, not a rewrite. The project-based articles in Task 10 are where an engineering story belongs.

### Task 3: Make the drafts publishable

**Files:** Modify `docs/blog-drafts/*.md`, `docs/blog-content-plan.md`

- [ ] **Step 1:** In all seven drafts, delete the leading `# Title` from the post body. In 01 to 04, delete the `[Image: ...]` lines.
- [ ] **Step 2:** Replace the "we do not sell fixed packages" wording in 01, 02 and 04 with: `We publish starting prices, then scope each project and send a written quote before any work begins.`
- [ ] **Step 3:** In 04, replace the "we will not give you a price list here" paragraph, and add a "Where our own prices start" section listing the four build tiers and three managed plans from `lib/pricing.ts` in INR and USD, linked to `/pricing`. State that they are starting prices and that provider hosting and domain fees are extra. Update the "Can I get a number from you today?" answer to match.
- [ ] **Step 4:** Where a draft says clients own their code, add "once the final payment clears", matching the FAQ.
- [ ] **Step 5:** Run `findUnsupportedMarkup` on each body. Expected: `[]` for all seven.
- [ ] **Step 6:** Replace the calendar dates in the content plan with the order below, and mark its two resolved open items as done. Commit `docs: prepare blog drafts for publishing`.
- [ ] **Step 7 (Gourav, after input D):** Create each post on the day it goes live, because the public date is the creation date.

| Monday | Publish |
| --- | --- |
| 4 Jan 2027 | 03 Talk to customers (04 links to it) |
| 11 Jan | 04 What software costs |
| 18 Jan | 17, 18 and 19 together (they link to each other) |
| 25 Jan | 02 Idea to SaaS |
| 1 Feb | 01 Why we build for people |
| 8 Feb onward | One project-based article a week (Task 10) |

### Task 4: Company identity

**Files:**
- Create: `lib/company.ts`
- Modify: `components/layout/GlobalFooter.tsx`, `components/marketing/{ContactForm,AboutUs,TermsOfService,PrivacyPolicy}.tsx`, `app/layout.tsx`
- Test: `backend/lib/__tests__/company.test.ts`

**Interfaces:**
- Produces:
  - `interface Company { legalName, address, email, phone, governingLaw, registration: string | null }`
  - `const company: Company`, every field `null` until input A arrives
  - `organizationFacts(c: Company): Record<string, string>`, returning schema.org `legalName`, `address`, `email`, `telephone` for non-null fields only

- [ ] **Step 1: Write the failing tests:** all-null input gives `{}`; `{ email: "a@b.co" }` with the rest null gives exactly `{ email: "a@b.co" }`.
- [ ] **Step 2:** Run `pnpm test`. Expected: FAIL. Implement, rerun. Expected: PASS.
- [ ] **Step 3:** Render each fact only when set:
  - Footer: legal name in the copyright line (falling back to "KasauliCoder"), then address, email and registration.
  - Contact: an "Other ways to reach us" block under "What happens next", with `mailto:` and `tel:` links.
  - About: a "Company details" list.
  - Terms: "6. Governing Law" and "7. Contact" sections.
  - Privacy: name the responsible business, and give the email under "Your Rights".
  - `organizationJsonLd`: spread `organizationFacts(company)`.
- [ ] **Step 4:** With all fields null, check that the five surfaces look the same as today. With temporary values, check each one, then revert.
- [ ] **Step 5:** Commit `feat: show company details across the site`.
- [ ] **Step 6 (after input A):** Fill in the values, update "Last updated" on Terms and Privacy, and commit separately. If registered for GST, also restore the tax lines named in the pricing design doc.

### Task 5: Metadata and structured data

**Files:** Modify `app/layout.tsx`, `app/terms/page.tsx`, `app/login/page.tsx`, `app/blogs/[slug]/page.tsx`

- [ ] **Step 1:** In the layout, delete `title`, `description` and `url` from `openGraph`, and `title`, `description` and `images` from `twitter`. Next.js then fills them from each page's own metadata.
- [ ] **Step 2:** Change the titles to `"Terms of Service"` and `"Login"`.
- [ ] **Step 3:** On blog posts, use `description` first and `tagline` as the fallback, cut to 160 characters. Set `openGraph.type` to `"article"` with `publishedTime` and `authors`.
- [ ] **Step 4:** Add `BlogPosting` JSON-LD to the post page: `headline`, `description`, `image` (absolute URL), `datePublished`, `dateModified`, `author` (Person), `publisher` (Organization), `mainEntityOfPage`. Escape `<` as the layout does, because titles come from the database. Add `updatedAt` to `BlogType`.
- [ ] **Step 5:** Run `pnpm build && pnpm start`, then curl `/terms`, `/pricing`, the article and one project page. Expected: "KasauliCoder" once in each `<title>`; `og:title` and `twitter:title` match the page; the project's `twitter:image` is its own screenshot.
- [ ] **Step 6:** Commit `fix(seo): give every page its own share title and add article data`.

---

## Phase 2: Show the expertise

### Task 6: Homepage positioning

**Files:** Modify `components/home/HomeVisionHero.tsx`, `components/marketing/InsightsArticles.tsx`, `components/layout/GlobalFooter.tsx`, `app/layout.tsx`, `app/page.tsx`, `public/manifest.json`

- [ ] **Step 1:** Set the hero copy, keeping the gradient on the last phrase:
  - H1: `Software built around the people who use it`
  - Text: `We help founders and small businesses turn ideas, manual processes and everyday problems into practical software. We explain what is worth building, what it will cost and what can wait.`
  - Buttons: `Discuss Your Project` → `/contact`; `Explore Our Work` → `/projects`. Remove the third link, which is now a duplicate.
- [ ] **Step 2:** Add a row of three linked facts under the buttons: `Live projects you can open` → `/projects`; `Starting prices published` → `/pricing`; `A named team` → `/about`. No project count, so nothing goes stale.
- [ ] **Step 3:** Replace the old slogan in the footer, JSON-LD and manifest with the new H1. Set the default and homepage titles to `KasauliCoder | Custom Software & SaaS Development`, which keeps the search terms the H1 drops.
- [ ] **Step 4:** Change the blog heading to `Practical guides for building and running software`, at a size that fits 375px.
- [ ] **Step 5:** `grep -rn "Drive Growth" app components public lib` prints nothing. Check the hero at 375px and 1440px in all three themes.
- [ ] **Step 6:** Commit `feat: reposition the homepage around the people who use the software`.

### Task 7: Handover and ownership answers

**Files:** Modify `lib/pricing.ts` (`faqs`)

- [ ] **Step 1:** After "Who owns the code and content?", add these answers, edited to whatever input C confirms:
  - **Who owns the domain and hosting accounts?** `You do. We set them up in your name or move them to you, and you pay the provider directly.`
  - **Can another developer take over later?** `Yes. Once the final payment clears you get the source code repository, access to the hosting and notes on how to run and deploy it.`
  - **What happens if I stop a managed plan?** `Your site stays yours and keeps running on your hosting. We stop doing updates, monitoring and fixes when the notice period ends.`
- [ ] **Step 2:** Run `pnpm test`, check `/pricing`, and commit `feat: explain handover and account ownership`.

### Task 8: Team profiles

**Files:**
- Create: `lib/team.ts`, `app/team/[slug]/page.tsx`, `components/marketing/TeamProfile.tsx`
- Modify: `backend/lib/team.ts`, `backend/lib/blogs.ts`, `components/home/HomeTeamWorkTestimonials.tsx`, `components/blogs/BlogContent.tsx`, `components/projects/ProjectDetail.tsx`, `backend/lib/showcase.ts`, `app/blogs/[slug]/page.tsx`, `app/sitemap.ts`
- Test: `backend/lib/__tests__/team.test.ts`

**Interfaces:**
- Produces:
  - `teamSlug(name: string): string`
  - `getTeamProfile(slug: string): Promise<{ member: PublicTeamMember; projects: ShowcaseProject[]; articles: { title: string; slug: string; createdAt: string }[] } | null>`
  - `profilePath?: string` on `PublicTeamMember`, project members and blog authors; set only when the profile page exists

**Rule:** a profile exists only for a member `getPublicTeam()` returns who has at least one public project or live article. This avoids thin pages and needs no new database field. Today only Gourav qualifies. If two members share a slug, neither gets a page.

- [ ] **Step 1: Write the failing tests:** `teamSlug("Gourav Kashiv") === "gourav-kashiv"`; `teamSlug("  A. B  Thakur ") === "a-b-thakur"`; `teamSlug("") === ""`.
- [ ] **Step 2:** Run (FAIL), implement `teamSlug`, rerun (PASS).
- [ ] **Step 3:** Implement `getTeamProfile` and `profilePath` with one shared eligibility helper, so links and pages cannot disagree.
- [ ] **Step 4:** Build the page: photo, name, designation, `roleDescription`, website, projects (`ProjectShowcaseCard`), articles. Add `Person` JSON-LD (`name`, `jobTitle`, `url`, `sameAs` from `website`, `worksFor`), `revalidate = 60`, and `notFound()` when null.
- [ ] **Step 5:** Link names to `profilePath` on team cards, article bylines and project pages. Add it as `author.url` in `BlogPosting`. Add eligible profiles to the sitemap.
- [ ] **Step 6:** Verify `/team/gourav-kashiv` shows six projects, `/team/nobody` returns 404, and a member without work has an unlinked card.
- [ ] **Step 7:** Commit `feat: add team profile pages`.
- [ ] **Step 8 (Gourav, after input F):** Credit Avinash and Mohit on projects they worked on, and expand each `roleDescription` with verified background.

### Task 9: Service pages

**Files:**
- Create: `app/services/[slug]/page.tsx`, `components/marketing/ServiceDetail.tsx`
- Modify: `lib/services.ts`, `app/sitemap.ts`, `components/marketing/ServicesPage.tsx`, and the `/services#` links in `HomeVisionHero.tsx:242`, `GlobalFooter.tsx:75`, `AboutUs.tsx:104`
- Test: `backend/lib/__tests__/services.test.ts`

**Interfaces:**
- Produces on `ServiceGroup`: `notNeeded: string[]`, `questions: { q: string; a: string }[]`, `projectSlugs: string[]`

URLs use the existing ids: `product-engineering`, `business-automation`, `seo-digital-growth`, `cloud-support`. The `/services` anchors stay, because drafts and outside links use them.

| Service | `projectSlugs` | "You may not need this if" |
| --- | --- | --- |
| product-engineering | `offersnudge`, `kaala-panchang`, `technoledge-erp` | an existing tool already does the job; you have not yet spoken to likely users |
| business-automation | `the-retreat-operations-manager`, `the-retreat-cottage` | the task is rare; the process still changes every week |
| seo-digital-growth | `best-esim-provider`, `kaala-panchang` | your customers come by referral and you cannot take more; you need sales this week |
| cloud-support | `technoledge-erp`, `best-esim-provider` | your site is on a hosted builder that handles updates; you have someone in-house |

- [ ] **Step 1: Write the failing tests:** every group has at least 2 `notNeeded`, 3 `questions` and 2 `projectSlugs`; ids are unique.
- [ ] **Step 2:** Run (FAIL). Write the copy, taking answers only from existing service text, `faqs` and published project pages. Each service answers: what it costs to start, how long it takes and what decides that (no invented durations), and what we need from you. Rerun (PASS).
- [ ] **Step 3:** Build the page: summary, what we provide, useful when, not needed, related projects, starting prices (tiers and plans whose `serviceId` matches; if none match, link to `/pricing`), questions, enquiry button. Use `currencyForCountry` the way `app/pricing/page.tsx` does. Skip related projects that are no longer public. Unknown slugs return 404.
- [ ] **Step 4:** Add a unique title, description and canonical per page, `Service` JSON-LD, and sitemap entries. Point the three link sites and a "Full details" link on `/services` at the new pages.
- [ ] **Step 5:** Check all four pages, one unknown slug, and that `/services#cloud-support` still scrolls.
- [ ] **Step 6:** Commit `feat: add a page for each service`. Gourav reviews the copy before merge.

---

## Phase 3: Build the evidence

### Task 10: Case studies and project-based articles

**Files:** Create `docs/case-studies/<project-slug>.md` (six files) and new files in `docs/blog-drafts/`; modify `docs/README.md`. No component changes: `ProjectDetail` already renders `Label: text`, `Heading:` and `- item`.

- [ ] **Step 1:** Write one template covering: who needed it, how they managed before, constraints, what we recommended and why, what we left out, what we built, what changed, what we learned. Add an `Engagement:` line reading `Client project` or `Our own product`.
- [ ] **Step 2:** Start with Retreat Cottage and the Operations Manager as one story, linked both ways. The code is public, so describe double-booking handling from the repositories and cite the files in the draft notes.
- [ ] **Step 3:** Fill in the three thin projects from input E. Omit any heading with no real answer.
- [ ] **Step 4:** Change the Technoledge ERP live URL to `https://jec.campusevo.com` (confirmed by Gourav 2026-12-30; edited in the admin project form).
- [ ] **Step 5:** Draft articles in this order: hotel availability across two apps; how we check eSIM prices and sources; what ₹14,999 buys; what we check before deploying. Each links to its project and service page.
- [ ] **Step 6 (Gourav):** Review, then paste into the admin project form and the blog editor.

### Task 11: Brand document

**Files:** Modify `brandoutline.md`

- [ ] **Step 1:** Update the concept (software company for founders and small businesses), the default theme (light, with brand and dark-violet options) and the headline. Take light-theme colours from `app/globals.css`. Leave typography alone.
- [ ] **Step 2:** Commit `docs: update brand outline to match the business`.

### Customer feedback (Gourav, no code yet)

Ask each real client: what problem they had, why they chose us, what changed, how communication was, and whether they would recommend us. Get written permission for name, role and quote. Build a testimonials section when the first approved one arrives; an empty section would hurt. Independent mentions, such as a client linking to us, follow from the same conversations.

---

## Left out on purpose

- **`llms.txt`:** the audit agrees it is low value, and draft 18 says we do not have one.
- **Profile pages for everyone now:** two of three would be nearly empty.
- **An invented rewrite of the live article:** repaired instead; real stories come in Task 10.

## Targets by 31 March 2027

| Metric | Today | Target |
| --- | ---: | ---: |
| Broken live articles | 1 | 0 |
| Published articles | 1 | 12 |
| Service pages | 0 | 4 |
| Profiles with real work on them | 0 | 1 to 3 |
| Full case studies | 3 of 6 | 6 of 6 |
| Approved testimonials | 0 | as many as clients agree to |

Twelve articles means the seven drafts, the repaired one, and four from Task 10.
