# Source coverage

| Source | Records and historical coverage | Acquisition and updates |
|---|---|---|
| [Cricsheet](https://cricsheet.org/downloads/) | Deliveries and match metadata for covered Tests, ODIs, T20Is and IPL. Early international careers and some matches are missing. | Official downloadable JSON archives, published revisions and six-hour checks. Derived records retain the match identifier. [ODC Attribution 1.0](https://opendatacommons.org/licenses/by/1-0/). |
| [Cricsheet IPL mirror](https://github.com/LeninValentine06/IPL-Analysis/tree/main/ipl_json) and [ODI mirror](https://github.com/walsri24/Cricket-Dataset/tree/main/odis_json) | Initial imported subset of original Cricsheet match JSON. The coverage page counts actual imported batting innings. | Seed imports only. Upstream refresh uses the official archives. Credit Cricsheet for both datasets. |
| Wikipedia contributors’ century lists for [Tendulkar](https://en.wikipedia.org/wiki/List_of_international_cricket_centuries_by_Sachin_Tendulkar) and [Kohli](https://en.wikipedia.org/wiki/List_of_international_cricket_centuries_by_Virat_Kohli) | International century innings, opposition, date, venue and result. | Normalized under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Fields from imported scorecards can supplement a list entry. Date means match start. |
| [Cricbuzz](https://www.cricbuzz.com/) and [ICC](https://www.icc-cricket.com/) | Career baselines and historical cross-checks. | Selected numerical facts reviewed manually. Each baseline row identifies its player reference. |
| [Statsguru](https://www.espncricinfo.com/records), [IPL](https://www.iplt20.com/stats) and [BCCI](https://www.bcci.tv/) | Reference scorecards, career records, tournament records. | Reference only. Automated access and bulk redistribution permissions have not been established for this project. |
| Authorized community datasets | Coverage and license vary by release. | Record rights, attribution, source URL and corrections before importing. HTML adapter accepts a locally obtained table with the documented schema. |
| [Sadekar, Chowdhary, Santhanam and Battiston, Individual and team performance in cricket](https://doi.org/10.5281/zenodo.11581222) | Version 1.0.0 supplies 436 Tendulkar ODI batting innings, including 291 absent from our previous scorecards. | Adapted from the [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) Zenodo release. The importer normalizes batting figures and records corrections to inferred outcomes. |

The 4 December 2026 import added 484 match batches from locally cached Cricsheet ODI, Test and T20I JSON. Match IDs, source revisions and content hashes are retained in the export. All pre-existing batches were preserved and replaying the same inputs produced identical records. See the coverage page for each player's innings count and date range. The import did not establish continuous coverage between those dates.

## Official backfill and manual innings review

On 4 December 2026 IST, the official India men's and IPL ZIPs reproduced the cached candidate exactly when replayed against the previous export. All 952 original match batches survived. The export now contains 1,089 batches and 1,266 Cricsheet batting innings. There were 951 newer source revisions. Existing innings changed in the venue field only. The newest archived match started on 15 November 2026.

The manual review dated 4 December 2026 adds independently transcribed numerical facts for eight Tendulkar ODIs from 1989–96 and two Kohli World Cup ODIs against Afghanistan. Each row links to its scorecard. The historical sample was selected for match impact and is uneven. The sources were consulted individually and no provider pages or bulk scorecard databases are redistributed. CSV downloads continue to include only records with explicit dataset reuse terms. The PCB cross-checks the 1992 Pakistan and Zimbabwe matches. NZC cross-checks the 1994 Auckland chase. The ICC confirms both Afghanistan matches.

- [PCB 1992 Pakistan scorecard](https://www.pcb.com.pk/match_detail.php?match_id=4661) and [Zimbabwe scorecard](https://www.pcb.com.pk/match_detail.php?match_id=4665)
- [NZC Auckland scorecard](https://archive.blackcaps.co.nz/Scorecards/58/58718.html)
- [ICC 2019 Afghanistan match report](https://www.icc-cricket.com/tournaments/cricketworldcup/news/shami-hat-trick-helps-india-defend-224-to-remain-unbeaten-in-cwc19) and [2023 match report](https://www.icc-cricket.com/tournaments/cricketworldcup/news/rohits-magical-century-guides-india-to-second-world-cup-triumph)

Cricsheet replaces lower-priority records when the player, format and match start date agree. Test cricket also uses the innings number so both batting innings can coexist. The source priority is Cricsheet, reviewed scorecards, the century index and selected recent references. Score and result may change during a revision without creating a second innings. An official DNB supersedes a conflicting supplemental batting row. Providers must normalize their dates to the local match start before import. A future archive containing two appearances on the same player/format/date key requires an explicit match-ID crosswalk.

The 20 December 2026 review adds Kohli's three ODI innings against Sri Lanka from 13–19 December. These post-baseline scorecards add 254 runs and two centuries. The six sixes in the series bring the site's scorecard-based ODI total to 188. [Cricbuzz innings log](https://www.cricbuzz.com/profiles/1413/virat-kohli/all-matches/batting?matchType=2) · [ICC series decider report](https://www.icc-cricket.com/news/gill-kohli-smash-records-to-secure-a-series-win-for-india)

The licensed research release uses Howstat data as credited in the paper. Its code inferred winners from raw totals. We compared outcomes with a separate match index and corrected discrepancies with links to the published results. Nine missing batting innings were individually verified against scorecards. Eight were no-results. The other was the 1992 World Series final on 18 January.

The full Tendulkar ODI ledger sums to 452 innings, 18,426 runs, 41 not-outs, 49 hundreds, 96 fifties, 2,016 fours, 195 sixes and 21,367 balls. It gives 232 batting-second innings and 124 successful chases totaling 5,490 runs. The Benoni 104 against Zimbabwe was a chasing hundred. The Hamilton 81 took 77 balls, with 88 minutes at the crease.

- [Research methods](https://doi.org/10.1098/rsos.240809) and [license metadata](https://api.datacite.org/dois/10.5281/zenodo.11581222)
- [ICC Tendulkar career profile](https://www.icc-cricket.com/rankings/2962/sachin-tendulkar) and [Cricbuzz balls-faced total](https://www.cricbuzz.com/profiles/25/SR-Tendulkar)
- [Benoni scorecard](https://img.cricinfo.com/link_to_database/ARCHIVE/1996-97/OD_TOURNEYS/SBIODS/IND_ZIM_SBIODS_ODI9_09FEB1997.html) and [Hamilton scorecard](https://archive.nzc.nz/Scorecards/55/55572.html)

## Records and achievements

The ODI records page computes the head-to-head tables, streaks, run milestones, batting splits and opponent totals from the reconciled scorecards. The World Cup edition totals use the tournament date windows so early batting rows enter the comparison even when the dataset lacks a competition label. The headline record stories distinguish dated ICC or BCCI evidence from the continuously updated archive totals. The 15,000-run row counts chronological batting innings. Coverage excludes did-not-bat appearances from these milestone counts.

Five individually verified Afghanistan scorecards complete Kohli’s T20I batting coverage at 117 innings. They add 225 runs from 141 balls and reconcile the reference totals for runs, balls, dismissals and boundaries. The rows cite the [PCB 2012 World T20 scorecard](https://www.pcb.com.pk/match_detail.php?match_id=24178), [ICC Asia Cup report](https://www.icc-cricket.com/news/virat-kohli-slams-first-international-hundred-in-nearly-three-years), [second](https://www.icc-cricket.com/matches/230522/india-vs-afghanistan) and [third](https://www.icc-cricket.com/matches/230523/india-vs-afghanistan) bilateral T20Is in 2024 and the [2024 World Cup scorecard](https://www.icc-cricket.com/matches/239645/afghanistan-vs-india). The third bilateral match counts as tied in regulation. India won the second Super Over. These rows enter the same reconciliation as ODI reviews and are excluded from the licensed CSV export.

The Test, T20I and IPL records pages derive chronological milestone counts and streaks only where the batting innings reconcile to the career reference. [BCCI’s Tendulkar Test facts](https://www.bcci.tv/news/article/200-sachin-tendulkar-facts) provide five published milestone counts while his early scorecard coverage is incomplete. The Test double-hundred comparison uses the full century index and cross-checks Kohli’s seven against the [ICC Test career review](https://www.icc-cricket.com/news/the-records-achieved-during-kohli-s-stunning-test-career). Recorded batting splits require the applicable fields. T20 World Cup competition labels cover all 33 Kohli World Cup batting innings and reconcile to 1,292 runs.

- [ICC report on the 50th ODI hundred](https://www.icc-cricket.com/tournaments/cricketworldcup/news/how-virat-kohlis-world-cup-excellence-broke-sachin-tendulkars-odi-record) and [2023 World Cup award and edition record](https://www.icc-cricket.com/news/india-star-named-player-of-the-tournament-at-icc-mens-cricket-world-cup)
- [ICC comparison at 10,000 ODI runs](https://www.icc-cricket.com/news/virat-kohli-at-10k-the-numbers) and [BCCI footage of the 15,000 milestone](https://www.bcci.tv/videos/s-historic-milestone-man-virat-kohli-scales-mt-15000-in-odis-3b9zha)
- The [ICC’s 15,000 milestone article](https://www.icc-cricket.com/news/virat-kohli-scales-another-remarkable-odi-record) gives 315 as an innings count. The site's chronological scorecards give 303, which agrees with the independently reported 303 innings and 315 matches at that ODI. The site uses batting innings for both players. [Reported match and innings tallies](https://www.business-standard.com/cricket/news/virat-kohli-becomes-second-batter-after-tendulkar-to-score-15-000-odi-runs-126092700689_1.html)

## Photography

The homepage uses cropped Wikimedia Commons photographs by vijay chennupati and lensbug.chandru under CC BY 2.0. Individual file pages and license links appear on the methodology page. Optimized WebP copies are served locally from public/players. The player names, jersey numbers and statistics remain readable if an image request fails.

## Discrepancies

Kohli's ODI match count through 15 November 2026 is **322**. The ICC recorded 315 matches after the first ODI against West Indies on 27 September. Kohli played two more ODIs against West Indies and was named in the XI for all five ODIs against New Zealand. The Hamilton ODI on 10 November was abandoned after the toss, so it counts as an appearance under the ICC's rule. [ICC milestone match count](https://www.icc-cricket.com/news/virat-kohli-scales-another-remarkable-odi-record) · [ICC match-counting rule](https://www.icc-cricket.com/news/statistics-coin-toss-signifies-start-of-a-match) · [BCCI Hamilton match details](https://www.bcci.tv/matches/242115/More/match-details) · [ICC Kohli match log](https://www.icc-cricket.com/tournaments/champions-trophy-2025/teams/4/players/3993/virat-kohli?appview=true)

The complete batting innings reconcile to 309 innings, 15,195 runs, 16,080 balls, 48 not-outs, 55 hundreds, 80 fifties, 1,416 fours and **182 sixes**. The previous 183 sixes differed from the sum of the scorecards and The Cricket Field Guide. Tendulkar's scorecard total for balls faced agrees with Cricbuzz and the ICC's published strike rate. Other sources report different ball totals. The peer index uses the observed dismissals and balls faced by other batters in the same team innings.

- [Cricbuzz Kohli ODI appearances](https://www.cricbuzz.com/profiles/1413/virat-kohli/all-matches/batting?matchType=2)
- [The Cricket Field Guide career tables](https://cricketfieldguide.com/player/v-kohli-01m4y5z36ee3j8jdp20fj4f4dx/career)
- [BCCI 2012–13 annual report](https://documents.bcci.tv/documents/cms/documents/BCCI_Annual_Report_2012-13.pdf#page=19)

## Design research

The [reference site](https://www.messivsronaldo.app/) distinguishes career totals, competition-specific records, age, progression and opponent views. Here those questions have separate cricket-specific routes, with formats scoped independently and scorecard coverage shown explicitly.

