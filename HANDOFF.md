# 10 vs 18 · Project handoff

## Filter controls · 4 December 2026 IST

Breakdown pages now show four visible format choices. Shared filter forms use responsive grids, clearer dropdown indicators and keyboard focus outlines. The production build and browser checks passed, including applying ODI and a three-innings minimum on the venue page at phone and laptop widths. Public deployment remains unverified. Next historical task is the Tendulkar Test innings reconciliation.

The latest header uses a single “Kohli vs Sachin” wordmark. The production build and mobile and desktop browser tests passed. Hosted verification remains pending. The next data task is the historical Tendulkar Test innings reconciliation.

## Header alignment · 4 December 2026 IST

The theme and menu buttons sit at the far right of the full-width header. Production build and browser checks passed, including a measured 10 px right inset at 390 and 1440 px. Hosting verification is pending. Next historical task is the Tendulkar Test innings reconciliation described below.

## Header controls and navigation drawer · 4 December 2026 IST

Theme and menu controls now use labeled SVG icons. The drawer groups links by topic, keeps its close button visible, and scrolls independently over a blurred backdrop. The production build and desktop/mobile Chrome checks passed, including keyboard navigation. Hosted verification remains pending. Next historical task is the Tendulkar Test innings reconciliation described below.

## Header wordmark · 4 December 2026 IST

Replaced the wicket glyph with “16 and 10” in Georgia, with a smaller italic “and”. The production build and mobile and laptop browser checks passed. Hosted verification remains pending. Next historical task is the Tendulkar Test innings reconciliation described below.

## Readable innings references · 4 December 2026 IST

Century ledger, shared match tables and format milestones now open a readable innings page. Cricsheet provenance retains the match ID and archive filename without triggering a ZIP download. Other references link to their published source from the innings page. Chrome verified the century-ledger click for Kohli’s 200 against West Indies at both mobile and laptop widths. Data validation, 12 unit tests, lint and the production build passed. Hosted deployment remains unverified. Next data task is to reconcile the missing Tendulkar Test innings once a reusable source is available.

## Format navigation and ICC cycles · 4 December 2026 IST

Redesigned the masthead and footer. Umar Mahtab’s developer credit links to his Instagram, LinkedIn and GitHub via labeled SVG icons. Removed visitor CSV and image exports, their controls, and the public share-image route. This supersedes all earlier instructions to offer downloads. Publicly displayed statistics can still be copied by readers.

The homepage comparison switches among Tests, ODIs, T20Is and IPL. Competition links cover both World Cups, Champions Trophy editions, IPL seasons and WTC cycles. Kohli’s three WTC batting totals reconcile to 934, 932 and 751 runs. The captaincy and Test records pages cite the ICC for India’s three annual ranking maces under Kohli through 2019. These are tracked separately from tournament titles.

Validation, six ingestion tests, six application tests, lint, the production build and Chrome checks passed, including 320 px header sizing, four-format switching, footer links and the removed export route. Hosting and scheduling remain unverified. Next data task: obtain a reusable historical Test scorecard source and reconcile the 190 missing Tendulkar batting innings.

## Photographic comparison cover · 4 December 2026 IST

The opening screen pairs two full-width match photographs with linked player names, then presents one interactive ODI comparison. Hundreds, runs and sixes use the career summary and show both totals and the margin. Shared panels now use charcoal surfaces with restrained borders. The previous leader filters and detailed records remain accessible. Desktop and mobile previews were refreshed and inspected.

Data validation, six Python tests, six application tests (including the scorecard correction), lint, production build and Chrome checks at 320, 390 and 1440 px passed. Public deployment and the hosted schedule are unverified. The next data task is to reconcile the 190 missing Tendulkar Test innings from a reusable historical source.

## Interactive glass design · 4 December 2026 IST

Restored the navy glass theme as the first-visit default. Saved theme preferences take precedence. Player portraits open filtered innings histories. The leader scoreboard now filters by batter using keyboard-accessible radio controls. Stadium lighting, portrait zoom, button lifts and row transitions respect reduced motion.

Data validation, six ingestion tests, six application tests, lint and the production build passed. Chrome passed at 320, 390 and 1440 px, including both leader filters on mobile and desktop. Updated previews are in `docs/screenshots/`. Public scheduling verification still requires hosting access. The next data task is to obtain a reusable Test innings export to reconcile Tendulkar’s missing 190 innings, as detailed below.

## Latest session · Cricket scorebook and deeper format records · 4 December 2026 IST

- The site now opens in a light scorebook theme with an optional dark pavilion theme. Reduced the homepage masthead, portrait panels, buttons and table spacing. Replaced decorative SVG icons with text controls and moved the five-row leader scoreboard directly below the masthead. Winner cells show both the numeric comparison and a text lead label. The detailed category panels and responsive layout remain available.
- The ODI Records tab highlights innings to 10k, 12k, 13k, 14k and 15k, with record evidence and links to both players’ scorecards. Added the ICC’s 52-ball hundred reference as a separate record because Kohli broke Sehwag’s mark. The full milestone table derives its range from current career runs. Test, T20I and IPL tabs now offer milestone pace, ducks, streaks, rolling peaks and batting splits. The Test tab compares double hundreds from the complete century index and uses five BCCI milestone facts for Tendulkar. His Test splits are a 139-of-329 sample. IPL shows season-by-season totals and playoff/final splits. T20I shows World Cup editions and totals.
- Reviewed five Afghanistan T20Is. Kohli’s archive now contains all 117 batting innings and reconciles to 4,188 runs. The World Cup view reconciles to 1,292 runs from 33 innings. The edition totals and career streaks use reconciled scorecards. The five imports are documented in `docs/SOURCES.md`; the 17 January 2024 match was tied in regulation and India won the second Super Over. The official archive itself was unchanged.
- Data validation passed for 1,089 batches, 1,581 scoped innings and 186 international hundreds. Lint, typecheck, six Python tests and six Vitest tests passed, including the new ODI match and corrected scorecard projection. The production build passed. Chrome passed at 390 px and 1440 px across the leaderboard, all four records tabs and the reviewed 122* deep link. The 320 px layout, keyboard navigation and reduced-motion checks also passed. Updated screenshots are in `docs/screenshots/`. Scheduled hosting verification remains blocked pending an authenticated project repository and deployment access.

**Exact next task.** Obtain a Test innings export with explicit reuse rights and reconcile Tendulkar’s 190 missing batting innings on match date and innings number. Start with the Boys and Philipson CSV rights check recorded below. Until access is resolved, work on verified ODI World Cup batting positions, match stages and revised targets; use only eligible rows in those new splits.

---

## Latest session · Visual redesign · 4 December 2026 IST

- Replaced the site's visual system with a dark-first navy theme, a persistent light toggle, frosted navigation and portrait captions, Material 3–inspired pill controls, and responsive page layouts. The redesign covers the homepage, format scoreboards, records, tables, filters, navigation drawer, charts and share PNGs. Existing portrait credits remain in the source register.
- The homepage now has an ODI comparison at a glance with paired bars and labeled values. The comparison board uses animated progress rings for rates and comparable bars for counts. Numeric values, denominators and sources remain visible as text. Chart axes and player colors now follow the theme. Reduced motion disables transitions and entrance animations.
- Data validation checked 1,089 batches, 1,576 scorecard innings and 186 international hundreds. Lint, typecheck, six Python tests, six Vitest tests and the production build passed. Chrome checks passed at 390 px and 1440 px, plus a 320 px check for layout, keyboard navigation and reduced motion. Desktop and mobile preview images in `docs/screenshots/` were refreshed and visually reviewed. Public hosting remains unverified.

**Exact next task.** Return to ODI field enrichment from the 4 December Records and Achievements checkpoint below. Start with verified World Cup batting positions, match stages and revised targets. Preserve accessible chart labels and the redesigned layout as those filters are added.

---

## Latest session · Records and achievements · 4 December 2026 IST

- Records and Achievements now opens in ODI mode. The homepage and ODI comparison link directly to `/achievements?format=ODI&leader=Virat`. Filters show all metrics, Virat's leads or Sachin's leads with both values beside each metric.
- `components/OdiRecords.tsx` and `analytics/odi-records.ts` cover dated record-breaking innings, run and century milestones, batting and chase splits, win rates, boundary rates, streaks, rolling peaks, World Cup editions and opposition. The record examples are 55–49 ODI hundreds, 765–673 best World Cup edition runs, 205–259 innings to 10,000 runs, and 303–377 innings to 15,000. Counts and rates use the reconciled records. ODI World Cup figures use edition dates because older scorecards can lack tournament labels. The winning chase lines are 6,484 runs in 109 innings for Kohli and 5,490 in 124 for Tendulkar.
- Selected ICC honours have linked evidence and a separate team title ledger. The IPL tab includes the peak season comparison, 973 in 2016 for Kohli and 618 in 2010 for Tendulkar. The source register documents a discrepancy in the ICC's 15,000-run report and why the innings table uses the chronological 303 batting appearances.
- Data validation, six Python tests, six Vitest tests, lint, typecheck, the production build, and Chrome checks at 390 px and 1440 px passed. Browser checks verify the four record figures, lead filtering, the 117 scorecard deep link, the successful chase comparison and the IPL peak. Hosting verification remains blocked as documented below.

**Exact next task.** Enrich the complete ODI ledger with verified batting positions, match stages and revised targets so the Records page can add batting-position and knockout splits and target bands with field-level eligibility. Start with the World Cup scorecards and cite the missing fields individually. The independent Test archive rights check and 190 missing Tendulkar Test innings remain open.

---

## Latest session · ODI batting completed · 4 December 2026 IST

This checkpoint supersedes the 152-of-452 sample and its next-action notes below. The public data in this workspace now covers **452/452 Tendulkar and 309/309 Kohli ODI batting innings** through 15 November 2026. The match count is a separate statistic and includes appearances without a batting innings.

- Downloaded and verified the pinned [Sadekar et al. Zenodo 1.0.0 release](https://doi.org/10.5281/zenodo.11581222) under CC BY 4.0. Its 436 Tendulkar innings add 291 unique dates after deduplication. Nine separately verified scorecards bring the total to 452. The public export and corrections are in `data/sadekar-odi.json`, `data/sadekar-odi-corrections.json` and `data/reviewed.json`.
- Cross-checked outcomes independently because the study inferred winners from raw totals. Recorded evidence for match-result corrections. Confirmed that the 1997 Benoni 104 against Zimbabwe was scored batting second. Corrected the 1992 Hamilton 81 to 77 balls. Tendulkar's 21,367 balls reconcile with Cricbuzz and the ICC's 86.24 strike rate. His baseline reference now records the reconciled value.
- The site now computes batting aggregates from complete innings records. `data/career.json` verifies those aggregates and supplies gaps in other formats. Verified later Kohli matches still extend the cutoff. All ODI comparisons use the complete batting records. Sparse historical target, location, tournament and peer fields retain their narrower coverage.
- Full ODI results through 15 November 2026. India won 59/96 Tendulkar fifties and 49/80 Kohli fifties. The hundred split is 33/49 and 45/55. Tendulkar batted in 124 successful chases out of 232 and Kohli in 109 out of 171. Runs in those wins are 5,490 and 6,484. Hundreds in those wins are 14 and 25. The chase counts exclude DNB appearances.
- Verification passed for 1,089 Cricsheet batches, 1,576 reconciled scorecard innings and 186 international hundreds. Six Python tests, six Vitest tests, lint, typecheck, the Next.js production build and Chrome at 390 and 1440 px passed. A live local download from Cricsheet's recent feed returned no changed player batches. GitHub Actions, Vercel, Supabase and production tracking remain unverified. The prior checkpoint records the hosting blocker.

**Exact next task.** Check explicit reuse rights for the [Boys and Philipson Test innings CSV](https://github.com/petephilipson/Ranking-Test-batsmen) or obtain an authorized Test export. The public repository has no visible license and the university copy of the article is marked noncommercial. The 190 Tendulkar Test batting innings missing from the scorecard archive are the next historical priority. Match on player, match start and innings number, then reconcile runs, dismissals and dates against the 329-innings reference before publication. The Kohli ODI appearance discrepancy (321 vs 322) requires comparing the published appearance lists once, including abandoned and DNB matches. Keep all 309 batting innings usable while resolving that separate count.

---

## Latest session · 4 December 2026 IST

This checkpoint supersedes the older next-action notes below. The original briefs and historical verification records remain in place.

### Published in the local workspace

The official Cricsheet candidate was present. Replaying the cached India men's and IPL ZIPs against the prior export reproduced its batches, appearances and innings exactly. The candidate kept every original match and innings ID. There were 951 newer revisions and 773 existing batting innings with venue text changes. Scoring fields and outcomes were unchanged in those existing innings. The published JSON has 1,089 match batches, 1,149 player appearances and 1,266 Cricsheet batting innings. The prior local export is at `.cache/archive-before-official-publication.json` if that ignored directory is retained. The latest included match started 15 November 2026.

Ten manually checked innings now supplement that export. Eight are Tendulkar ODIs from 1989–96, including his debut and the 82 at Auckland. The other two are Kohli's 67 and 55* against Afghanistan in the 2019 and 2023 World Cups. The two imports complete Kohli's 309 ODI batting innings through the baseline cutoff and add 122 runs to the eligible scorecard set without increasing the pre-cutoff career totals. The sum is 15,195 runs, 16,080 balls, 48 not-outs, 55 hundreds, 80 fifties, 1,416 fours and 182 sixes. The previous baseline showed 183 sixes. The ODI appearance count (321 or 322) and Tendulkar's ODI balls faced still disagree between sources and remain null.

| ODI batting scorecards | Previous local export | Official export | Official plus reviewed | Career through 15 November 2026 |
|---|---:|---:|---:|---:|
| Sachin | 42 | 144 | 152 | 452 |
| Virat | 287 | 307 | 309 | 309 |

The homepage, ODI and international pages publish the metric's source, date and denominator. India won 33 of 49 Tendulkar ODI hundreds and 45 of 55 Kohli ODI hundreds. Kohli has 25 hundreds in successful chases to Tendulkar's 13. Full-career ODI sixes are 195 and 182 respectively. The reviewed 50–99 split shows 30 wins in 44 Tendulkar scores against 49 in 80 Kohli scores. The chase ledger contains 43 wins in 80 Tendulkar chases and 109 in 171 Kohli chases. Those last two comparisons remain samples on Tendulkar's side.

Shared reconciliation serves the explorer, comparison panels, filtered cards, breakdowns, coverage, builder, and tournament and knockout views. Cricsheet wins when the player, format and local match start date match, including a DNB. For Tests, the innings number keeps two innings separate. Score and outcome changes keep the original innings identity. The validator rejects ambiguous player/format/date matches, broken identities, historical hundred conflicts and a complete ODI scorecard set that disagrees with the baseline. A pre-cutoff revision affecting scoring or appearances requires editorial review. `python -m ingestion.update --backfill --output .cache/official-candidate.json` produces a review candidate without changing the public export or database. `node scripts/validate.mjs CANDIDATE PREVIOUS_EXPORT` also checks prior match preservation.

The chase explorer now supports outcome and minimum target. The builder supports age bounds and a selectable metric chart. Progression also plots runs at equal numbers of recorded batting innings, with each sample's career coverage. ICC tournament tables group equivalent competition labels and show per-player edition samples. The trophy ledger retains the 2002 shared title and uses ICC match evidence for 2024 and 2025.

### Verification

- Exact official archive replay and archive validation passed. The final validator checked 1,089 batches, 1,276 scorecard innings and 186 international hundreds. No synthetic rows were written to the published data.
- Six Python tests and six Vitest tests passed. The integration test normalizes and replays a new Kohli hundred, a DNB, a higher revision changing the hundred to 96, and an older replay. It exercises the real page renders and share PNG route with those exports, including an overlapping reviewed score. It checks the corrected career total, progression after the century disappears, tournament and knockout totals, and single-row explorer, chase, builder and century behavior.
- Lint, typecheck and production build passed. Chrome at 390 and 1440 px passed the comparison panel, historical chase deep link, builder age filter, empty state, sorting, CSV, chart, theme and share-image checks.
- The six-hour workflow and manual dispatch are configured. A validation gate runs before publication and a `redeploy` dispatch can retry the Vercel hook. No scheduled run or hosted deployment was verified. Git resolves to the parent directory, whose remote is the unrelated Crate repository. No files in this website are tracked there, and the GitHub CLI has no authenticated account. The project has no linked Vercel deployment in this workspace. Supabase migration, backup/restore, Vercel Analytics and Search Console remain unverified.

### Exact next task

Obtain or identify a historical ODI source with explicit rights for bulk reuse, then reconcile Tendulkar's remaining 300 innings against the current 152. Without that access, complete the 1992, 1996 and 1999 ODI World Cup edition reviews from individually verified scorecard facts, starting with the five 1992 matches outside the three reviewed rows. Record whether he batted, preserve chase order and result, and check the resulting edition runs, innings and fifties against a second source. Use `ingestion.import_review` to validate additions, then run the validator and browser checks. Keep the 50–99 and full chase comparisons labeled as samples until their underlying coverage reconciles. After a dedicated repository and hosting access exist, run a real manual dispatch and verify the next six-hour scheduled run and corresponding deployment.

Broader brief items remain open, including complete Test and domestic scorecards, match-level captaincy, field provenance across providers, full-career progression by equivalent matches, dismissals and balls, and contemporary-batter and opposition-bowling era comparisons. The existing snapshot tables and same-team era index retain their narrower labels. See `IMPLEMENTATION_PLAN.md` for wider release work.

---

**Checkpoint — 4 December 2026.** Owner: Umar Mahtab. Product: **Sachin vs Virat**, a public, independent cricket comparison site. This file travels with the project. The first part records the actual implementation. The appendix preserves the original product requirements. Treat the appendix as the destination, not a claim of completion.

## Start here in a new AI session

> Continue Umar Mahtab's existing Sachin vs Virat website. Read HANDOFF.md, including the original brief, then inspect the project. Keep the responsive UI and existing stack. Start with the official Cricsheet candidate described below. Validate it, reconcile corrections, and import permitted historical scorecards to close the remaining gaps. Prioritize reliable comparisons of successful chases, India wins after scores of 50–99 and 100+, boundaries, trophies and category leaders. Derive figures from records wherever possible and show the denominator, source, cutoff and coverage. Finish the outstanding brief, verify a new match reaches every affected page exactly once, and test the production build and scheduled update. Implement the work in the project. If a provider or credential blocks one part, document the exact blocker and continue independent work. Update HANDOFF.md with actual results and the next unfinished task before stopping.

Give the next AI the **project folder or repository as well as this file**. The document gives context. The folder contains the source, datasets and tests. On this Windows machine the project is at `D:\MYPROJECTS\Completed Projects\Virat VS Sachin`. At this checkpoint Git resolves to its **parent** directory and tracks zero files under the project path. Work inside the project directory. Before a future push, establish the intended dedicated repository and verify its root and remote. A workflow inside a nested project folder will not run as a root GitHub workflow.

## First task for the next AI · verified 4 December 2026

The site reads `data/archive.json`. The official backfill also produced a **local candidate** at `.cache/official-candidate.json`. This candidate is separate from the public export. A new checkout may omit the cache. If it is missing, reproduce it with the official backfill in a working copy.

| Measured item | Website export | Official candidate |
|---|---:|---:|
| Match batches | 952 | 1,089 |
| Batting innings across formats | 1,129 | 1,266 |
| Sachin ODI innings | 42 / 452 | 144 / 452 |
| Virat ODI innings | 287 / 309 | 307 / 309 |

The denominators are the website's dated career baselines. The extra 137 candidate innings comprise 102 Sachin ODI, 20 Virat ODI and 15 Virat IPL innings. These are net differences between files. Validate match identities, revisions and row contents before merging. Even if the candidate passes, **308 Sachin and 2 Virat ODI innings** remain relative to those baselines. Compare post-cutoff matches separately as Kohli's career progresses.

### What still needs a data source

- **Career batting.** The app starts from manually reviewed totals in `data/career.json` and adds eligible later matches. Reconcile the source baseline and its cutoff alongside the scorecard import.
- **Captaincy and domestic cricket.** `components/ReferenceTables.tsx` contains manually entered figures. Replace them with traceable provider records or validated imports. When source coverage is incomplete, retain the dated reference and identify how it was obtained.
- **Trophies.** `data/icc-titles.json` is a curated list of senior ICC team titles through the 2025 Champions Trophy. Preserve shared titles, competition scope, player participation and source links.
- **Historical gaps.** Use official Cricsheet downloads for covered matches. Use licensed innings-level scorecards for missing historical periods. Cricbuzz currently serves as a manual reference. Confirm permitted automated access and redistribution before adding a provider adapter. A source with only career totals cannot answer how often India won after an individual fifty.
- **From import to comparison.** Reviewed rows enter the explorer, but several impact metrics explicitly read `archivedRows`. After adding historical innings, verify that eligible reviewed records reach the fifty and chase calculations as well. Deduplicate overlaps and preserve result, team and innings order. Show full-career leaders only when the underlying comparison supports that claim.
- **Operational proof.** The six-hour GitHub workflow is configured. Its successful production run, deployed data change, Analytics collection and Search Console verification still need evidence. Distinguish a local test from a hosted run.

## What you can run today

The homepage and 24 named sections are implemented in Next.js App Router. Local browsing reads the JSON in `data/` without credentials. Use Node 24 and npm. From the project directory run `npm install` on a fresh machine, then `npm run dev` and open http://localhost:3000. The checkpoint used existing dependencies with Node 24.13.1 and npm 11.8.0. There was no project-root npm lockfile. Verify a clean install and commit a reproducible lockfile when preparing the standalone repository.

| Feature | Implementation entry point | Current scope |
|---|---|---|
| Home and career comparison | `app/page.tsx`, `components/Comparison.tsx`, `lib/data.ts` | Combined international, Test, ODI, T20I and IPL career views. Format baselines and post-cutoff additions are distinct from the searchable innings sample. |
| Century archive and match explorer | `components/Explore.tsx`, `Ledger.tsx`, `lib/export.ts` | Search, URL filters, sortable/paginated tables and CSV support. Explorer combines imported scorecards with reviewed and selected reference innings. |
| Year, age, opposition and venue | `components/Breakdown.tsx` | Format breakdowns depend on imported innings. Missing time periods can materially change a comparison. |
| Progression, chases and builder | `components/Explore.tsx`, `Chart.tsx` | Progression tracks hundreds. Chases and the builder use the narrower imported scorecard sample. Equal-innings career run progression remains a separate requirement. |
| Peak, era, tournaments and knockouts | `components/Analysis.tsx`, `analytics/windows.ts` | Includes consecutive recorded innings and a same-team peer comparison. Inspect eligible rows before extending to whole careers, contemporary batters or opposition strength. |
| Captaincy, domestic and achievements | `components/ReferenceTables.tsx`, `Analysis.tsx` | Reference snapshots and selected milestones. Verify completeness per field and format before adding new records. |
| Sharing and SEO | `app/share/[section]/route.tsx`, `app/[section]/page.tsx`, `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts` | Share images accept runs or hundreds, format, optional date bounds, theme and three aspect ratios. Section metadata, canonical links, breadcrumbs and sitemap exist. Production-domain verification is outstanding. |
| Navigation, accessibility and presentation | `components/Controls.tsx`, `Chart.tsx`, `app/style.css` | Radix navigation, theme switching, player comparison colors and on-demand ECharts. Existing reference screenshots are in `docs/screenshots/`. Browser smoke coverage is described below. |

Route names come from `lib/site.ts`. Section dispatch lives in `app/[section]/page.tsx`. Verify both when adding a page. Keep TanStack Table, Radix UI, Zod, Pydantic, BeautifulSoup, Vercel Analytics and Search Console support alongside the original stack. Prefer compatible stable releases. A separate Express server, MongoDB or paid statistics feed is unnecessary for the current architecture.

## Data checkpoint

| Dataset | Observed contents | How to use it |
|---|---|---|
| `data/career.json` | Career baseline through **15 November 2026** | `summary()` adds eligible imported results after the cutoff. Preserve unknown totals and verify overlap before moving the baseline. |
| `data/archive.json` | 952 match batches, 1,011 player appearances and 1,129 batting innings. Export timestamp **3 December 2026, 21:02:07 UTC**. | The 1,011 appearances count players separately when both appear. The timestamp describes the export, not the latest match date. |
| `data/centuries.json` | 186 international hundreds, 100 Sachin and 86 Virat | The validator reconciles the index against six player/format baseline counts. A new post-baseline hundred needs an end-to-end check across the index, explorer, chart and totals. |
| `data/recent.json`, `data/reviewed.json` | Four selected recent rows and zero reviewed rows | The explorer merges and deduplicates these with the other sources in `lib/data.ts`. Keep enrichment separate from career denominators. |

| Imported batting innings | Sachin | Virat |
|---|---:|---:|
| Test | 139 | 210 |
| ODI | 42 | 287 |
| T20I | 1 | 112 |
| IPL | 78 | 260 |

The archive now includes both players in every format. Sachin’s early Test and ODI innings remain underrepresented. `docs/SOURCES.md` records source coverage, credits and two unresolved discrepancies: Kohli’s ODI appearances and Tendulkar’s ODI balls faced. Retain source URLs, review dates and nullable values. Cricsheet supplies covered deliveries, Wikipedia supplies separately attributed century lists, and manually reviewed references supply career facts. Use permitted historical records to fill gaps in Sachin’s early career.

## Latest verification and next action

On 4 December (IST), the five Python ingestion tests passed using the bundled interpreter at `%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe` with Pydantic 2.14.3. Data validation reconciled 186 international centuries and checked 1,129 imported innings, including appearance linkage and uniqueness. Lint, typecheck, all five Vitest tests, production build, and desktop/mobile browser tests passed. Browser coverage now includes the coverage table and its mobile width. No public deployment or live provider refresh was performed.

Changed files: `data/archive.json`, `components/Analysis.tsx`, `app/page.tsx`, `scripts/validate.mjs`, `tests/browser.mjs`, `docs/SOURCES.md`, this handoff and the implementation plan. The homepage Coverage link now opens the per-player coverage table.

**Current priority (4 December, page design first).** Continue the existing pages using the available archive. The International, Test, ODI, T20I and IPL comparisons now show each player's latest archived innings and link to the corresponding filtered explorer. The shared section is in `components/FormatArchive.tsx`, wired into `app/[section]/page.tsx`, with responsive styles in `app/style.css`. The homepage, ODI and international pages now feature Who leads where? with graphical category leaders, ODI match impact, chases, career batting and senior ICC titles. Continue developing personal head-to-head analysis first. Preserve visible sample sizes for incomplete splits. Components: ImpactComparison.tsx and ImpactPanels.tsx. Title evidence: data/icc-titles.json. Resume the data tasks below after the page work.

## Responsive design checkpoint

The homepage uses a compact photographic masthead with locally optimized WebP portraits, separate mobile image sizes and a responsive head-to-head comparison workspace. The four custom inline SVG category icons are in `components/ImpactPanels.tsx`. Desktop uses a category sidebar and mobile uses a four-button strip. The shared palette, controls and sizing live in `app/style.css`. Desktop and mobile homepage previews are in `docs/screenshots/`.

## Next development session

1. **Cached historical import completed on 4 December (IST).** Imported 484 additional Cricsheet match batches from 45 local ODI, Test and T20I packs through the existing ingestion engine. Accepted all packs, preserved every prior batch and replayed identical inputs with no changes. Latest imported match start is 28 March 2026. A subsequent official network backfill produced the candidate described above. Candidate validation and publication are outstanding. Compare revisions and preserve the last validated state before publication.
2. **Prove one complete update from source to screen.** Exercise a post-cutoff appearance, a hundred, a DNB and a corrected scorecard. Trace the results through `ingestion/cricsheet.py`, `update.py`, `lib/data.ts`, the explorer, career totals, milestones and share images. Check a changed pre-cutoff innings against the manual baseline. The scheduled workflow stages only `data/archive.json`, while the century index and baseline are separate files. Verify that projections and validation keep up with new hundreds and avoid double counting. Disputed changes should preserve the previously verified public result.
3. **Reconcile historical totals and broaden detailed views.** Resolve the two source discrepancies with dated, traceable evidence. Add licensed historical innings using `ingestion/import_review.py` and `docs/innings-template.csv`. Add field provenance for corrections. Then implement equivalent-opportunity progression, tournament editions, chase outcomes and peak periods as their underlying data allows. Give each metric its eligible population, sample size, source and missing-data behavior.
4. **Review the product in a browser.** Walk through filters, deep links, empty samples, sorting, pagination, CSV and all share-card shapes. Check narrow and wide viewports, dark/light themes, keyboard focus, chart alternatives, and mobile table scrolling. Open filtered URLs in a fresh tab and compare tabular values with charts and exports. Verify metadata and social previews against the actual section. The existing smoke test covers a small subset of these paths.
5. **Verify production wiring.** Use a dedicated repository root, run the verification workflow, apply `supabase/migrations/001_archive.sql` to the intended database and test replay and backup/restore. Configure the Vercel production origin, Analytics and Search Console. Check a real scheduled no-change refresh and a changed-data deployment, including failure recovery. Record public URLs, deployment IDs and verification dates only after successful checks. Keep credentials out of this file.

## Calculations and release checks

Use pooled runs divided by dismissals for batting average and 100 × pooled runs divided by balls for strike rate. Century conversion uses hundreds divided by hundreds plus scores of 50–99. Captaincy win percentage uses all matches captained in the current UI. Retain null for unavailable denominators. Keep IPL separate from international totals and guard overlapping first-class and List A categories. Use peer rates only for the documented comparison population. Keep individual and team achievements distinct.

| Local verification on 3 December 2026 | Result |
|---|---|
| `node scripts/validate.mjs` | Passed. 186 century entries reconciled across six international format totals and 494 imported batting innings checked. |
| `npm run lint`, `npm run typecheck` | Both passed. |
| `npm test` | Passed, five Vitest tests across two files. |
| `npm run build` | Passed, production build completed. |
| `npm run test:browser` | Passed using installed Chrome at 390 px and 1440 px. Checks homepage width, theme control, section navigation, Sachin century filtering, pagination and progression chart rendering. |
| Python ingestion suite | Could not start in the available Python 3.14 environment because Pydantic was missing. Dependency installation could not reach PyPI. Run in the configured Python 3.13 CI environment or a local environment with dependencies. |
| Hosted services and data refresh | Deployment, Search Console ownership, Analytics collection, Supabase and a live archive refresh were unverified during this checkpoint. |

On Windows, use `npm.cmd` if PowerShell blocks npm scripts. For browser verification after a production build, set `$env:CHROMIUM_PATH = 'C:\Program Files\Google\Chrome\Application\chrome.exe'` or install Chromium with `npx playwright-core install chromium`. The smoke test starts its own server on port 3373. For Python use `python -m unittest discover -s tests -p "test_*.py"` from the project root.

## Operations and continuity

- The updater reads official full India men's and IPL archives on backfill, uses the recent 30-day archive for incremental changes, and requests a full check after 28 days. Revision and content-hash checks protect against duplicate and conflicting updates. Inspect `ingestion/update.py` and `ingestion/database.py` before changing publish order.
- The scheduled workflow is configured for minute 17 every six hours UTC and supports manual dispatch. `SITE_URL` sets the public origin, `GOOGLE_SITE_VERIFICATION` supplies the verification token, `DATABASE_URL` enables private PostgreSQL publishing, and `VERCEL_DEPLOY_HOOK` is optional. See README for deployment and backup commands.
- After each milestone, update this file and `IMPLEMENTATION_PLAN.md`. Record the date, repository revision if available, files changed, before/after coverage, actual test results, outstanding decisions and the first unfinished action. Keep the original brief below intact.

---

# Appendix · Original project brief

# MASTER PROMPT — Sachin vs Virat: The Ultimate Cricket Comparison Platform

## 1. Project vision

Build a complete, production-ready, professional cricket statistics and analytics website dedicated to comparing Sachin Tendulkar and Virat Kohli.

Reference website: https://www.messivsronaldo.app/

Study the reference website thoroughly, including its information architecture, statistical depth, navigation, comparison methodology, data presentation and user experience.

Use it as functional inspiration, but create an entirely original visual identity and codebase tailored to cricket. Do not simply clone its appearance.

The website should become an authoritative, independent resource for comparing two of the greatest batsmen in cricket history.

**Working brand:** 10 vs 18

**Website title:** Sachin vs Virat

**Tagline:** Two Eras. Two Legends. Beyond the Numbers.

This is a serious long-term project intended for public deployment, organic search traffic, cricket enthusiasts, journalists and statistically minded users.

Do not treat this as a prototype, college project or generic AI-generated dashboard.

---

## 2. Technology stack

Use modern, stable and maintainable technologies:

- Next.js with App Router
- TypeScript with strict mode
- React
- Tailwind CSS
- Accessible shadcn/ui primitives where appropriate, extensively customized
- Motion for animations
- Apache ECharts for advanced data visualization
- Lucide icons
- PostgreSQL with Supabase for production data storage
- Python and Pandas for historical data ingestion and processing
- GitHub Actions for scheduled data updates
- Zod for runtime data validation
- Vercel for deployment
- Vitest and Playwright for testing

Use the latest mutually compatible stable versions.

The public website must not require authentication.

Keep the architecture modular so the database, data providers, analytics engine and frontend can evolve independently.

Avoid unnecessary dependencies, paid APIs and recurring infrastructure costs wherever possible.

---

## 3. Research and data acquisition

Before implementing the frontend, research and establish a reliable cricket data architecture.

Investigate the following sources:

- ESPNcricinfo Statsguru
- ESPNcricinfo historical scorecards
- Cricsheet
- Official ICC statistics and scorecards
- Official IPL statistics
- BCCI records
- Reliable publicly available cricket datasets
- Licensed or permitted community-maintained datasets

Determine:

- Historical coverage
- Data accuracy
- Available fields
- Update frequency
- Licensing and redistribution permissions
- API availability
- Automated access restrictions
- Missing historical information

Create a documented source coverage matrix.

Do not assume Cricsheet contains Sachin Tendulkar's complete career. His career began in 1989, and historical ball-by-ball coverage is incomplete.

Use permitted historical scorecard and innings-level sources to fill these gaps.

### Data extraction requirements

Build a dedicated data ingestion pipeline capable of importing historical cricket data from permitted sources.

Where automated extraction is explicitly permitted:

- Implement source-specific scraping adapters.
- Respect robots.txt, applicable terms and rate limits.
- Implement request throttling.
- Cache previously retrieved responses.
- Use retry logic with exponential backoff.
- Validate extracted records.
- Detect changes in source HTML structures.
- Maintain extraction logs.
- Prevent duplicate records.
- Never bypass authentication, paywalls, CAPTCHAs or access restrictions.

Where scraping is not permitted, use licensed datasets, official APIs, downloadable files or a documented manual import workflow.

Do not fabricate statistics to compensate for missing data.

Do not populate production pages with placeholder statistics.

Every published statistic must be traceable to its underlying source or verified dataset.

---

## 4. Historical database

Collect the most comprehensive legally available career data for both players.

### Player information

- Full name
- Date of birth
- Birthplace
- International debut
- Format-specific debut
- Retirement dates by format
- Current playing status by format
- Batting style
- Bowling style
- Jersey number
- Domestic and franchise teams
- Career timeline

### Match-level information

- Unique match identifier
- Match date
- Match format
- Competition
- Series
- Opposition
- Venue
- Country
- Home, away or neutral classification
- Match result
- Toss result
- Match stage
- Tournament edition
- Team totals
- Target, where applicable
- Source reference

### Innings-level information

- Runs scored
- Balls faced
- Fours
- Sixes
- Batting position
- Innings number
- Dismissal status
- Dismissal type
- Bowler responsible for dismissal
- Strike rate
- Captaincy status
- Wicketkeeping status, where applicable
- Team score
- Percentage of team runs
- First innings or chasing classification
- Match result
- Player of the Match award
- Source reference

### Ball-by-ball information

Where reliable data exists, store:

- Over and delivery
- Bowler
- Batter
- Runs scored
- Extras
- Wicket information
- Match situation
- Innings phase
- Target remaining

Do not infer missing ball-by-ball records from aggregate scorecards.

Represent unavailable data as null, not zero.

---

## 5. Database architecture

Design a normalized PostgreSQL schema with appropriate indexes, foreign keys and unique constraints.

Suggested entities:

- players
- teams
- venues
- competitions
- series
- matches
- innings
- deliveries
- dismissals
- player_awards
- player_records
- career_milestones
- player_status
- data_sources
- source_records
- ingestion_runs
- data_corrections
- statistical_snapshots

Maintain a clear separation between raw source records, normalized data and derived statistics.

Create database migrations, seed scripts, validation scripts and backup procedures.

Use deterministic statistical calculations rather than manually hardcoding hundreds of career totals.

Support local development using verified JSON or SQLite exports if Supabase has not yet been configured.

---

## 6. Automatic Virat Kohli statistics updates

Sachin Tendulkar's playing career has ended, while Virat Kohli remains an active player in applicable competitions.

The website must automatically update Kohli's statistics whenever new verified match data becomes available.

Do not hardcode assumptions about his active formats. Maintain verified, format-specific playing and retirement statuses.

### Automated update pipeline

Implement a scheduled GitHub Actions workflow that:

1. Checks for newly available match records.
2. Identifies matches involving Virat Kohli.
3. Retrieves permitted match and innings data.
4. Validates the incoming records.
5. Checks for duplicate or corrected scorecards.
6. Inserts or updates normalized database records.
7. Recalculates affected career statistics.
8. Updates milestones, records and comparison charts.
9. Runs automated consistency tests.
10. Refreshes the website's cached data.
11. Records the successful update timestamp.
12. Reports ingestion errors without corrupting existing data.

Run scheduled checks approximately every six hours, with configurable frequency and a manual workflow dispatch option.

Use incremental updates instead of repeatedly downloading the entire historical dataset.

Support scorecard corrections and retroactive statistical changes.

If an update fails, continue displaying the last successfully verified dataset.

Never replace valid historical data with incomplete or erroneous responses.

Display:

- Last successfully updated timestamp
- Latest included match
- Data source information
- Data freshness status
- Update history where appropriate

Do not claim to provide live ball-by-ball statistics unless a legitimate live data source is actually integrated.

---

## 7. Complete website structure

Build dedicated, SEO-friendly pages for the following sections.

### Home page

Create a visually impressive but restrained landing page.

Include:

- Sachin Tendulkar and Virat Kohli hero section
- Player portraits
- Career spans
- International career statistics
- Total runs
- Matches
- Innings
- Centuries
- Half-centuries
- Batting averages
- Strike rates where available
- Career comparison bars
- Major records
- Recent Kohli performance
- Century milestone tracker
- Career progression chart
- Links to deeper statistical comparisons

The homepage should immediately communicate credibility and statistical depth.

### All international cricket

Compare combined Test, ODI and T20I statistics.

Include all major career batting metrics and clearly explain aggregation methodology.

### Test cricket

Include:

- Matches and innings
- Runs
- Average
- Centuries
- Double centuries
- Half-centuries
- Highest score
- Balls faced
- Strike rate where available
- Home and away performance
- Fourth-innings performance
- Opposition breakdown
- Venue breakdown
- Batting position
- Yearly performance
- Performance in wins, losses and draws

### ODI cricket

Include:

- Matches and innings
- Runs
- Batting average
- Strike rate
- Centuries
- Half-centuries
- Highest score
- Boundary statistics
- Batting first versus chasing
- Successful and unsuccessful run chases
- Performance in different match phases where data exists
- Performance in wins and losses
- World Cup performance
- Champions Trophy performance
- Opposition and venue comparisons

### T20 international cricket

Include all available statistics.

Clearly explain the enormous difference in career opportunities between the two players in this format.

Do not present limited participation as evidence of inferior ability.

### IPL

Include:

- Matches
- Runs
- Average
- Strike rate
- Centuries
- Half-centuries
- Highest score
- Fours and sixes
- Season-by-season performance
- Playoff performance
- Finals performance
- Orange Cap achievements
- Franchise records
- Performance against individual teams
- Venue performance

Keep IPL statistics separate from international cricket.

### Domestic and overall cricket

Where reliable and sufficiently complete data exists, include:

- First-class cricket
- List A cricket
- Overall T20 cricket
- Domestic competitions

Clearly explain overlapping statistical categories to prevent double counting.

### Year-by-year comparison

Create detailed calendar-year statistics for both players.

Allow filtering by format.

Show:

- Runs
- Innings
- Average
- Strike rate
- Centuries
- Half-centuries
- Highest score

Include interactive charts and sortable tables.

### Age-based comparison

Compare both players at equivalent ages.

Calculate age precisely from date of birth and match date.

Allow users to explore career totals at different ages.

### Career progression

Compare both players after equivalent numbers of:

- Matches
- Innings
- Dismissals
- Balls faced, where available
- Years since debut

Include milestones such as:

- First 1,000 runs
- 5,000 runs
- 10,000 runs
- 15,000 runs
- 20,000 runs
- 25,000 runs
- 50 centuries
- 75 centuries
- 100 centuries

Only display applicable, verified milestones.

### Centuries database

Create a searchable database of every verified international century scored by either player.

Include:

- Century number
- Date
- Opposition
- Format
- Venue
- Runs
- Balls faced
- Strike rate
- Match result
- Home or away status
- Tournament
- Scorecard link

Include interactive filters, sorting and century progression charts.

### Opposition comparison

Compare performances against every international opposition.

Include format filters and minimum innings thresholds.

### Venue comparison

Include:

- Country-wise statistics
- Stadium-wise statistics
- Home performance
- Away performance
- Neutral venue performance

### ICC tournaments

Provide separate comparisons for applicable tournaments:

- ODI World Cup
- T20 World Cup
- Champions Trophy
- World Test Championship

Include edition-wise performance and tournament milestones.

Clearly identify tournaments in which either player did not participate.

### Knockout performance

Compare applicable:

- Quarter-finals
- Semi-finals
- Finals
- IPL playoffs
- ICC knockout matches

Define knockout classifications transparently.

### Run chase analysis

Include:

- Batting second
- Successful chases
- Unsuccessful chases
- Chasing centuries
- Average while chasing
- Strike rate while chasing
- Not-out finishes
- Target ranges
- Percentage of team runs contributed

### Captaincy comparison

Include:

- Matches as captain
- Wins
- Losses
- Draws
- Ties
- No results
- Win percentage
- Batting performance as captain
- Batting performance when not captain
- Major achievements as captain

### Records and achievements

Include:

- International records
- Format-specific records
- ICC awards
- Tournament awards
- Player of the Match awards
- Player of the Series awards
- Individual milestones
- Team trophies

Distinguish individual achievements from team achievements.

### Match explorer

Create a complete searchable innings and match database.

Support:

- Player selection
- Format selection
- Date ranges
- Opposition
- Venue
- Match result
- Runs range
- Tournament
- Batting position
- Sorting
- Pagination
- Shareable filter URLs
- CSV export where permitted

### Advanced analytics

Implement advanced statistical comparisons where sufficient data exists.

Include:

- Rolling batting averages
- Rolling strike rates
- Best consecutive 10, 25, 50 and 100 innings
- Peak three-year and five-year periods
- Dismissal distributions
- Scoring consistency
- Boundary dependency
- Conversion rates
- Percentage of team runs
- Performance relative to teammates
- Performance relative to contemporary batsmen
- Career form fluctuations

### Era-adjusted comparison

This should be a flagship feature.

Compare players within the context of their respective cricketing eras.

Research and implement transparent metrics such as:

- Batting average relative to contemporary batsmen
- Strike rate relative to contemporary scoring rates
- Percentage of team runs
- Performance relative to opposition bowling averages
- Performance relative to teammates

Document the exact formulas, eligibility criteria, comparison populations and limitations.

Do not invent arbitrary difficulty multipliers or subjective era-adjustment coefficients.

Do not implement an artificial GOAT score.

### Custom comparison builder

Allow users to construct their own comparisons by selecting:

- Players
- Format
- Date range
- Age range
- Opposition
- Venue
- Tournament
- Match result
- Statistical metrics

Generate comparison tables and charts dynamically.

Support shareable URLs.

### Methodology and sources

Create dedicated pages explaining:

- Data sources
- Historical coverage
- Statistical definitions
- Calculation formulas
- Known limitations
- Update methodology
- Correction policy
- Licensing
- Independence and disclaimer

---

## 8. Visual design — extremely important

Create a premium sports editorial and statistical analytics experience.

The website should feel like an established, professionally designed sports publication combined with a sophisticated analytics platform.

It must not look like generic AI-generated software.

### Avoid completely

- Excessive rounded cards
- Random gradient backgrounds
- Purple and blue AI-style gradients
- Excessive glassmorphism
- Unnecessary floating elements
- Oversized empty hero sections
- Repetitive card grids
- Excessive pill-shaped buttons
- Decorative charts without meaningful data
- Generic SaaS dashboard layouts
- Unnecessary shadows
- Poor typography hierarchy
- Inconsistent spacing
- Unnecessary marketing copy
- Emoji-based interface icons

### Visual identity

Create a distinctive brand based on jersey numbers 10 and 18.

Use a restrained, editorial color system:

- Sachin: warm amber or muted gold
- Virat: rich royal blue
- Neutral backgrounds: off-white, charcoal and deep navy
- Accessible text and border colors

Use player colors consistently across comparison bars, legends, charts and tables.

Do not rely exclusively on color to distinguish players.

### Typography

Use professional sports-oriented typography.

Consider:

- Barlow Condensed or similar for major sports headlines
- Inter or Geist for interface and body text
- Tabular numerals for statistical values

Prioritize legibility, strong hierarchy and precise numerical alignment.

### Layout

Use:

- Editorial grids
- Carefully balanced player comparison sections
- Strong horizontal separators
- Dense but readable statistical tables
- Well-designed section headings
- Consistent alignment
- Generous but purposeful whitespace
- Sticky navigation
- Sticky format filters where helpful

Make data the central visual element.

### Player photography

Use appropriately licensed player photographs or assets with documented permission.

Do not assume publicly accessible photographs are free to redistribute.

Maintain image attribution where required.

Optimize images for performance and responsiveness.

### Light and dark modes

Implement both themes completely.

Every component, chart, tooltip, table, dropdown, dialog and loading state must work correctly in both modes.

Persist the user's theme preference.

---

## 9. Animations and interactions

Animations are a major part of the user experience and must be implemented professionally.

Use Motion and CSS transitions where appropriate.

Include:

- Smooth page transitions
- Subtle comparison bar animations
- Animated statistical counters where appropriate
- Smooth chart transitions
- Filter transitions
- Refined hover states
- Navigation indicator animations
- Expandable statistical sections
- Responsive dropdown interactions
- Smooth theme transitions
- Carefully designed loading skeletons

Animations should feel intentional, responsive and polished.

Do not animate everything unnecessarily.

Avoid slow transitions, excessive bounce effects, distracting parallax and layout shifts.

Respect prefers-reduced-motion.

---

## 10. Statistical visualizations

Build a reusable charting system.

Include:

- Side-by-side comparison bars
- Grouped bar charts
- Line charts
- Cumulative career progression charts
- Scatter plots
- Rolling average charts
- Heatmaps
- Calendar-year performance charts
- Dismissal distribution charts
- Interactive milestone timelines

Every chart must include:

- Clear labels
- Units
- Legends
- Accessible colors
- Accurate tooltips
- Source or methodology information where necessary
- Responsive mobile behavior
- Appropriate missing-data handling

Never manipulate axis ranges to exaggerate differences.

Do not render missing values as zero.

Avoid unnecessary pie charts and radar charts.

---

## 11. Statistical accuracy and neutrality

This platform must remain neutral and fact-driven.

Do not favor either player.

Do not declare a universal winner.

Highlight category-specific statistical differences without misleading interpretations.

Use correct cricket formulas:

- Batting average = total runs divided by dismissals
- Strike rate = total runs divided by balls faced, multiplied by 100
- Century conversion rate = centuries divided by the sum of centuries and scores from 50 to 99
- Win percentage = wins divided by the clearly defined eligible match population

Do not calculate career averages by averaging individual season averages.

Do not calculate combined strike rates by averaging format strike rates.

Calculate aggregate metrics from their underlying totals.

Distinguish between:

- Zero and unavailable data
- Matches and innings
- Not-outs and dismissals
- International and domestic records
- Individual awards and team trophies
- Career totals and equal-opportunity comparisons

Provide historical context where playing opportunities differ significantly.

Implement automated tests for all important statistical formulas.

Cross-check computed career totals against multiple reliable reference sources.

Flag discrepancies for review rather than silently choosing a convenient value.

---

## 12. Social sharing

Implement a shareable statistics card generator.

Allow users to select:

- Statistical category
- Format
- Date range
- Player comparison
- Light or dark theme
- Image aspect ratio

Support export formats suitable for:

- Instagram posts
- Instagram stories
- X
- WhatsApp
- General downloads

Generate high-resolution images with website branding, source information and data date.

Implement dynamic Open Graph images for individual comparison pages.

---

## 13. SEO and discoverability

SEO is a core requirement.

Implement:

- Server-rendered statistical pages
- Static generation where appropriate
- Incremental revalidation
- Unique metadata for every page
- Canonical URLs
- XML sitemap
- robots.txt
- Open Graph metadata
- Social sharing metadata
- Relevant structured data
- Semantic HTML
- Breadcrumb navigation
- Internal linking
- Descriptive URLs

Target relevant search intent naturally, including:

- Sachin vs Virat
- Virat Kohli vs Sachin Tendulkar statistics
- Sachin vs Kohli ODI comparison
- Sachin vs Virat Test statistics
- Sachin vs Virat at the same age
- Virat Kohli centuries
- Sachin Tendulkar centuries
- Sachin vs Virat World Cup statistics

Avoid keyword stuffing and low-quality automatically generated content.

Ensure meaningful statistics remain accessible to search engines without requiring client-side JavaScript.

---

## 14. Responsive design and accessibility

The website must work exceptionally well on:

- Mobile phones
- Tablets
- Laptops
- Desktop monitors
- Ultrawide displays

Do not simply shrink desktop layouts onto mobile.

Create dedicated mobile-friendly comparison layouts.

Ensure:

- Touch-friendly controls
- Responsive charts
- Proper table scrolling
- Readable typography
- Keyboard navigation
- Visible focus indicators
- Screen-reader support
- WCAG AA contrast targets
- Accessible chart alternatives
- Reduced-motion support

No broken layouts or unintended horizontal scrolling.

---

## 15. Performance and security

Optimize for production performance.

Implement:

- Server-side data aggregation
- Database indexing
- Query caching
- Static generation where practical
- Lazy loading
- Chart code splitting
- Optimized images
- Font optimization
- Efficient database queries
- Minimal client-side JavaScript

Aim for excellent Core Web Vitals and Lighthouse scores.

Keep API keys and database credentials server-side.

Use environment variables.

Never commit secrets.

Configure appropriate database permissions and row-level security.

Public users should have read-only access to published statistics.

Restrict data ingestion and administrative operations to authorized server-side processes.

Validate all user-controlled query parameters.

Implement reasonable rate limits for expensive endpoints.

---

## 16. Data administration

Create a secure administrative workflow for maintaining the platform.

Include:

- Manual dataset import
- CSV and JSON import
- Manual update trigger
- Ingestion logs
- Validation reports
- Duplicate detection
- Source management
- Statistical discrepancy reports
- Historical data correction
- Failed update recovery

Administrative functionality must not be publicly accessible.

Prefer a simple, maintainable administrative interface or CLI over an unnecessarily complicated dashboard.

---

## 17. Project organization

Use a clean, scalable repository structure.

Suggested organization:

- app/ — Next.js pages and routes
- components/ — reusable UI components
- features/ — feature-specific modules
- lib/ — shared utilities
- analytics/ — statistical calculation engine
- charts/ — visualization components
- data/ — verified datasets and manifests
- scripts/ — import and maintenance scripts
- ingestion/ — Python data acquisition pipeline
- supabase/ — database migrations
- tests/ — automated tests
- docs/ — technical and statistical documentation
- public/ — licensed public assets
- .github/workflows/ — automation and CI

Avoid massive components and duplicated business logic.

Separate presentation, data access and statistical computation.

Use consistent naming conventions and strong TypeScript types.

---

## 18. Testing and quality assurance

Implement comprehensive tests for:

- Statistical formulas
- Data normalization
- Missing-value handling
- Duplicate detection
- Source parsing
- Incremental updates
- Scorecard corrections
- Database integrity
- Format filtering
- Age-based comparisons
- Career milestone calculations
- API responses
- Mobile layouts
- Navigation
- Theme switching
- Chart rendering

Test real cricket-specific edge cases, including:

- Not-out innings
- Did not bat
- Abandoned matches
- Retired hurt
- Retired out
- Super overs
- Multiple innings in Test matches
- Missing balls-faced data
- Neutral venues
- No-result matches

Run linting, type checking, unit tests, production builds and browser tests before considering a feature complete.

---

## 19. Documentation and deployment

Create a comprehensive README containing:

- Project overview
- Features
- Technology stack
- Screenshots
- Local installation
- Environment variable configuration
- Database setup
- Historical data import instructions
- Data source permissions
- Automated update configuration
- Deployment instructions
- Contribution guidelines
- Known limitations

Provide:

- .env.example
- Database migrations
- Sample import templates
- Data validation scripts
- GitHub Actions workflows
- Vercel deployment configuration
- CONTRIBUTING.md
- Data attribution documentation
- Statistical methodology documentation

Use an appropriate open-source license for original code, while documenting third-party data and asset licenses separately.

---

## 20. Implementation strategy

Do not attempt to build every feature superficially in one pass.

Implement the project in structured phases.

### Phase 1 — Research and foundation

- Analyze the reference website.
- Research data sources and permissions.
- Establish historical data coverage.
- Design database schema.
- Establish project architecture.
- Create a professional design system.

### Phase 2 — Data engine

- Build historical data ingestion.
- Normalize and validate player records.
- Implement statistical calculations.
- Verify career totals.
- Build source attribution.

### Phase 3 — Core website

- Build homepage.
- Build international comparison pages.
- Build Test, ODI, T20I and IPL pages.
- Implement responsive navigation.
- Implement light and dark themes.
- Implement core charts and tables.

### Phase 4 — Detailed comparisons

- Yearly statistics
- Age comparisons
- Career progression
- Century database
- Opposition and venue analysis
- Tournament comparisons
- Match explorer

### Phase 5 — Advanced analytics

- Run chase analysis
- Captaincy
- Peak performance
- Rolling statistics
- Era-adjusted comparisons
- Custom comparison builder
- Shareable cards

### Phase 6 — Automation and production

- Scheduled Kohli statistics updates
- Error recovery
- Database integration
- SEO
- Performance optimization
- Accessibility
- Automated testing
- Deployment documentation

Maintain an IMPLEMENTATION_PLAN.md and update it as work progresses.

Mark features as complete only when they are implemented, functional and tested.

---

## 21. Final execution instructions

Act as a senior full-stack engineer, professional UI/UX designer, cricket statistician, data engineer and quality assurance engineer.

Inspect the existing repository before making changes.

If the repository is empty, initialize the complete project.

Make sensible technical decisions independently. Do not repeatedly ask for confirmation on minor implementation details.

Ask for user input only when genuinely required, such as database credentials, paid services, restricted data access or important product decisions.

Do not merely explain how to build the website. Actually implement it in the repository.

Do not stop after generating a landing page.

Do not leave nonfunctional buttons, fake filters, broken routes or placeholder charts.

Do not silently fabricate data.

If historical data is unavailable, implement the functionality with an explicit unavailable-data state and document what is missing.

If external credentials are unavailable, build the integration, provide a working local development mode and document the exact configuration required.

Use browser testing to inspect the actual rendered website at desktop and mobile viewport sizes.

Review the visual quality of every major page and refine typography, spacing, colors, responsiveness and interactions.

Fix build errors, type errors, runtime errors and obvious usability problems.

Prioritize accuracy, visual quality, reliability and maintainability over rushing to complete a large feature checklist.

At the end of each implementation phase, report:

- What was implemented
- Files created or modified
- Data sources successfully integrated
- Statistical validation results
- Tests performed
- Remaining limitations
- Configuration required from the user
- Next implementation steps

The final product should be a credible, beautiful, fast and comprehensive cricket statistics platform that people would genuinely bookmark, revisit, cite and share.

Begin by inspecting the repository, researching the reference website, investigating available cricket data sources and creating the implementation plan. Then proceed with actual development.

