# 10 / 18 · Sachin vs Virat

An independent, public cricket statistics archive for Sachin Tendulkar and Virat Kohli. Compare career baselines, search international centuries, explore imported scorecards and compare both batters with their teammates in the same innings. The website runs locally from checked-in JSON.

![Desktop home page](docs/screenshots/home-desktop.png)

## Run locally

Use Node.js 24 and npm. Python 3.13 is sufficient for the optional ingestion tools.

```sh
npm install
npm run dev
```

Open http://localhost:3000. For a production preview, use `npm run build` followed by `npm start`. Python, PostgreSQL and external API credentials are optional for local browsing.

## Statistical coverage

The career baseline ends on 15 November 2026. Both ODI batting careers reconcile at that cutoff. Complete batting records generate their own career totals. References cover incomplete formats and verify imported totals. The coverage page reports the scorecard population used for filtered cards and other breakdowns. The team-relative index requires teammate denominators.

The win percentage shown on the captaincy page uses all matches captained. Average and strike rate use pooled runs, dismissals and balls. Filters are shareable through the URL. Compare formats independently or choose International for a combined Test, ODI and T20I baseline. See [source coverage and attribution](docs/SOURCES.md) for reference links and unresolved fields.

## Application

Next.js App Router, React, TypeScript and Tailwind render the public pages. TanStack Table handles sorting and pagination, Radix Dialog provides keyboard-accessible navigation, Motion detects reduced-motion preferences, and ECharts renders charts on demand. Zod checks data and URL inputs. Python, Pydantic, BeautifulSoup and pandas power ingestion. Supabase PostgreSQL is an optional server-side mirror of normalized published match records.

- `app/`, `components/` and `lib/` hold the site, SEO configuration and public data access.
- `analytics/` contains weighted rate and consecutive-window calculations.
- `data/` holds the validated public export, career snapshots and source references.
- `ingestion/` contains provider adapters, validation, review and publishing commands.
- `supabase/migrations/` defines indexed tables, constraints and access policies.

## Update and review data

```sh
python -m pip install -r ingestion/requirements.txt
python -m ingestion.update --backfill
python -m ingestion.update --backfill --output .cache/official-candidate.json
python -m ingestion.update
python -m ingestion.update --zip path/to/ipl_json.zip
node scripts/validate.mjs
```

Full backfills retrieve India men's and IPL archives. Incremental runs read newly added matches from the recent archive. The updater periodically checks the full archive for older corrections. An unchanged normalized source hash is skipped. Disputed revisions and scoring revisions that affect the career baseline stop publication for review. Use `--output` to inspect a candidate separately from the published file and database. Use `node scripts/validate.mjs CANDIDATE PREVIOUS_EXPORT` to check both structural integrity and prior-batch preservation before publishing.

Review licensed CSV, JSON or saved HTML with `python -m ingestion.import_review INPUT CANDIDATE.json`. The CSV header is in [the import template](docs/innings-template.csv). HTML tables use `data-schema="innings-v1"` and the same field names. Review the candidate before merging it into `data/reviewed.json` for the explorer. For the two Wikipedia lists, run `python -m ingestion.centuries --html-dir saved-pages candidate.json` or set `WIKIMEDIA_USER_AGENT` to a descriptive identifier with contact information and omit `--html-dir`. Preserve source credits when distributing exports.

To reproduce the historical ODI import, download the pinned version 1.0.0 ZIP from the [Zenodo release](https://doi.org/10.5281/zenodo.11581222) and run `python -m ingestion.sadekar_odi RELEASE.zip .cache/sadekar-odi-candidate.json`. The importer verifies the release checksum and applies the documented outcome corrections. Review and validate a candidate before replacing `data/sadekar-odi.json`.

## Hosting and search

1. Place this project at the root of its own GitHub repository. GitHub discovers workflows in the repository root's `.github/workflows`.
2. Import that repository into Vercel using the Next.js preset. Set `SITE_URL` to the absolute public HTTPS origin. A Vercel production domain is used as a fallback.
3. Enable Web Analytics on the Vercel project. The root layout loads the Analytics component on Vercel.
4. Add the production URL-prefix property in Google Search Console. Choose HTML tag verification and set `GOOGLE_SITE_VERIFICATION` to the token inside the content attribute. Redeploy, verify ownership and submit `/sitemap.xml`. Domain properties use Google's DNS verification instead.
5. Enable GitHub Actions with contents-write permission for the scheduled updater. It runs four times per day and can be launched manually. Set a secret `VERCEL_DEPLOY_HOOK` if the repository integration does not deploy data commits. After a hook failure, dispatch the workflow with `redeploy` enabled to retry once its data checks pass.

For Supabase, apply `supabase/migrations/001_archive.sql` once using a migration account. Set the private Actions secret `DATABASE_URL` to a connection permitted to write the private cricket schema. The public frontend reads the published export and needs no database secret. Back up the schema using `pg_dump --format=custom --schema=cricket --file=cricket.dump "$DATABASE_URL"`. Restore into an empty database with `pg_restore --no-owner --dbname="$RESTORE_DATABASE_URL" cricket.dump`. Keep the versioned export as a separate recovery point.

## Verification

```sh
npm run lint
npm run typecheck
npm test
python -m unittest discover -s tests -p "test_*.py"
node scripts/validate.mjs
npm run build
npx playwright-core install chromium
npm run test:browser
```

Set `CHROMIUM_PATH` to an existing Chrome or Chromium executable when using a local installation. Browser tests start a production preview themselves. Additional setup and release limitations are tracked in [the implementation plan](IMPLEMENTATION_PLAN.md).
The Vitest archive integration check uses Python with the ingestion requirements installed. Set `INGESTION_PYTHON` to that interpreter’s executable when it differs from `python`.

Original code is MIT licensed. Third-party datasets and photographs retain their individual licenses. See [contributing](CONTRIBUTING.md).

