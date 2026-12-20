import Link from "next/link";
import { cutoff } from "@/lib/data";
export function Methodology() {
  return (
    <article className="prose">
      <h2>How to read the figures</h2>
      <p>
        International totals combine Tests, ODIs and T20Is. IPL has its own
        comparison. A match appearance includes a player who did not bat. An
        innings requires a batting appearance. Super overs are excluded.
      </p>
      <h3>Batting calculations</h3>
      <p>
        Average divides total runs by dismissals. Strike rate divides runs by
        balls faced and multiplies by 100. Conversion divides centuries by the
        sum of centuries and scores of 50–99. We calculate each rate from the
        underlying totals and round once for display. Missing denominators and
        zero dismissals produce a dash.
      </p>
      <h3>Opportunity and coverage</h3>
      <p>
        Tendulkar played one T20 international. Compare the opportunity each
        format afforded before interpreting a difference. Year, age and
        opposition views use imported and reviewed scorecards. Age is the number of
        completed birthdays at the start of the match.
      </p>
      <h3>Source register</h3>
      <p>
        The career baseline covers matches through {cutoff}. Verified later
        scorecards extend it. Complete batting records supply the career batting
        totals directly. The reference totals still provide validation and cover
        formats with missing innings. Kohli’s ODI match count includes the
        November 2026 match against New Zealand that was abandoned after the toss.
        It counts as a match appearance and adds no batting innings.{" "}
        <a href="https://www.icc-cricket.com/news/statistics-coin-toss-signifies-start-of-a-match">
          ICC match-counting rule
        </a>{" · "}
        <a href="https://www.bcci.tv/matches/242115/More/match-details">BCCI match details</a>
      </p>
      <h3>India wins and ODI chases</h3>
      <p>
        The win rate divides India wins by batting appearances with a known
        match outcome. Ties and no-results are included in the denominator.
        A chase means India batted in the second innings. The successful chase
        count covers wins in which the player batted. Chasing centuries also
        use the century index. Other chase measures and scores of 50–99 use
        reconciled batting records. The{" "}
        <a href="https://doi.org/10.5281/zenodo.11581222">Sadekar et al. ODI archive</a>{" "}
        supplies historical innings under CC BY 4.0. Published scorecards supply
        omitted innings and corrections to rain-adjusted results.
      </p>
      <p>
        <a href="https://www.cricbuzz.com/profiles/25/sachin-tendulkar">
          Tendulkar career record
        </a>{" "}
        ·{" "}
        <a href="https://www.cricbuzz.com/profiles/1413/virat-kohli">
          Kohli career record
        </a>{" "}
        ·{" "}
        <a href="https://www.icc-cricket.com/hall-of-fame/hall-of-famers/hall-of-famer-sachin-tendulkar">
          ICC Hall of Fame
        </a>
      </p>
      <p>
        Century entries adapt the lists compiled by Wikipedia contributors for{" "}
        <a href="https://en.wikipedia.org/wiki/List_of_international_cricket_centuries_by_Sachin_Tendulkar">
          Tendulkar
        </a>{" "}
        and{" "}
        <a href="https://en.wikipedia.org/wiki/List_of_international_cricket_centuries_by_Virat_Kohli">
          Kohli
        </a>
        . Dates and fields have been normalized. This adapted index is available
        under{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/">
          CC BY-SA 4.0
        </a>
        . Each source list links to scorecards.
      </p>
      <p>
        Delivery-derived records are adapted from{" "}
        <a href="https://cricsheet.org/">Cricsheet</a> under the{" "}
        <a href="https://opendatacommons.org/licenses/by/1-0/">
          Open Data Commons Attribution License
        </a>
        . Historical coverage is incomplete. Super overs, withheld matches and
        unavailable fields are documented separately.
      </p>
      <h3>Photography</h3>
      <p>
        <a href="https://commons.wikimedia.org/wiki/File:Sachin_Batting.jpg">
          Sachin Batting by vijay chennupati
        </a>{" "}
        and{" "}
        <a href="https://commons.wikimedia.org/wiki/File:Virat_Kohli_Batting.jpg">
          Virat Kohli Batting by lensbug.chandru
        </a>{" "}
        appear cropped under{" "}
        <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>.
      </p>
      <h3>Corrections</h3>
      <p>
        Submit the player, match date, disputed field and supporting scorecard
        in a project issue. A maintainer checks the evidence and updates the
        versioned dataset. This independent archive has no affiliation with
        either player or governing body.
      </p>
      <Link href="/explorer">Browse indexed innings →</Link>
    </article>
  );
}
