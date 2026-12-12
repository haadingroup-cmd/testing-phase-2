# SEO project state

Source plan:
- *HaadinGlobal Claude Implementation Prompt* and *SEO Audit 2026-10-10* (owner-supplied).
- **Since 2026-12-11:** ROADMAP-2026-12.md, based on GSC-ANALYSIS-2026-12-11.md.

Read this file first in every new session, then continue the next unblocked task.

## Environment (Phase 0)
- Repository: `haadingroup-cmd/testing-phase-2`, default branch `main`.
- Production: Vercel deploys `main` to https://www.haadinglobal.com. Every PR gets a Vercel preview plus the `verify` GitHub check.
- Framework: Next.js 14 App Router. Content lives in `src/data/*.ts`, with no external CMS.
- Rollback: revert the merge commit on `main` (or Vercel → Deployments → Promote a previous deployment).
- Publishing authority: the owner asked Claude to make changes and deploy them itself (2026-10-10). Changes that need owner facts or decisions are listed in BLOCKERS.md and are not published until answered.
- Data tools in Claude sessions (2026-12-11):
  - Semrush MCP works for keyword and SERP reports (about 19k API units left).
  - Ahrefs: only the free Domain Rating check.
  - OpenRush: out of credits.
  - PageSpeed API: free quota returns 429.
  - The live site can be crawled from the session.

## Current phase
**Phase 0 of ROADMAP-2026-12.md: waiting on owner answers B9–B16.**

Goal: page 1 and AI-answer presence in KSA, UAE, UK and US (owner, 2026-12-11).

Key facts:
- DR 0.
- 18 URLs "Discovered – not indexed", including 8 service pages.
- Target markets: 4 clicks from 798 impressions in 3 months.
- Pakistan: 87% of clicks.

Ready without owner input (roadmap 1.4, 1.6, 1.7):
- Arabic `lang`/`dir` on the /ar pages.
- Team pages rendered statically or with ISR.
- Blog title and description lengths.

Everything else in Phases 1–2 waits for B9–B12.

## Owner decisions (2026-10-11)
- B1: money-back guarantee removed.
- B2: clients gave permission. Results numbers and month/year per client are still needed; no invented dates or metrics.
- B3: no Arabic reviewer. Claude writes the Arabic; flag it for a later native review.
- B4: focus on SEO and development; markets KSA, UAE, Pakistan, UK and USA; Claude picks the niches (see GSC-ANALYSIS §6).
- B7: LinkedIn company page 135118415; address "Canal View Town, near Pakpattan Chowk Flyover, Sahiwal 57000"; hours Mon–Sat 9–5 PKT.

## Owner direction (2026-12-11)
- Target audiences for search visibility: KSA, UAE, UK, US.
- SEO, AEO and GEO work proceeds phase by phase, starting after the owner answers questions.
