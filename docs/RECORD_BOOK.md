# Record book maintenance
The record book is a curated source-attributed archive, not an exhaustive world leaderboard. Dates may be achievement dates or reported snapshots. Record reported means a source described the feat as a record; it does not guarantee current leadership. Historic record explicitly allows later changes. Surpassed Sachin is reserved for explicitly sourced predecessor claims.
- Discover potential claims on Reddit, X, cricket news and scorecard sites; never publish social posts as sole evidence.
- Verify the scope (men's cricket, format, away vs neutral, successful vs all chases), date, previous holder and numerical value. Do not count duplicated variants as separate world records.
- Add confirmed entries to lib/record-book.ts with stable unique IDs and source HTTPS links. Use the existing ingestion review pipeline for scorecards. The opponent chase section recalculates from the published scorecards and reports coverage; it compares only Sachin and Virat.
- Pending: the Dec 13, 2026 claim of 1,500+ chase runs against multiple opponents and global exclusivity. Needs match completion, current scorecards and a full-player global comparator; do not publish until checked. Search did not retrieve a confirming social post. 
- The 15,000 ODI runs milestone was reported with differing innings counts by ICC and Indian news sources; only the milestone and predecessor are displayed until reconciled.
- No automatic social scraping or auto-publishing of unverified claims is enabled.
