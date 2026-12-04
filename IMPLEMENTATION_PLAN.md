# Implementation plan

Read [the project handoff](HANDOFF.md) for the dated implementation checkpoint, data coverage, test results, next development session and original brief.

1. Inspect the empty project, research permissions, establish snapshot coverage and design tokens.
2. Build validated facts, an innings archive and a reproducible incremental import.
3. Publish server-rendered format comparisons, accessible navigation and comparison graphics.
4. Connect historical exploration and century analysis to verified records.
5. Implement analytical views only where their denominators and populations are known.
6. Add automated checks, database publishing, update scheduling and deployment configuration.

Release gates: reconcile conflicting source fields, run production and browser checks, verify external integrations, then mark each applicable phase complete. See README for current scope.

4 December 2026 checkpoint: expanded coverage to 1,129 imported innings across all four formats. Local verification passed. The next data checkpoint is the post-cutoff update test described in HANDOFF.md.

Page-first checkpoint: all five format comparisons link recent archived innings to the explorer. Personal comparison now takes priority: the homepage, ODI and international pages feature category leaders, match outcomes, successful chases, batting and trophies. Continue expanding the coverage of career outcome splits.

Latest verification on 4 December 2026 IST. The validated Cricsheet archive and ten manually reviewed records now provide 1,276 scorecard innings. Kohli's ODI innings reconcile to the career baseline. Tendulkar has 152 of 452. The update tests cover new matches, scorecard revisions, duplicate replay, DNB and downstream page and share-card projections. Production builds and 390 px and 1440 px Chrome checks passed.

The next data task is to complete Tendulkar's early World Cup edition samples while establishing rights for a bulk historical ODI source. Complete outing-based progression, captaincy and domestic breakdowns, and broader era comparisons as their source coverage improves. Hosted release still requires a dedicated GitHub repository, Vercel access, an observed scheduled refresh and operational verification of Supabase, Analytics and Search Console.

ODI batting coverage is now complete through 15 November 2026. The CC BY 4.0 research import and nine scorecard reviews bring Tendulkar to 452 innings alongside Kohli's 309. The site derives totals for complete batting records. Historical ODI tournament metadata, the separate appearance reconciliation, Test backfill and hosted verification remain open. See the latest handoff checkpoint for the next source to investigate.
