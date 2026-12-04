import { display, rate } from "@/analytics/stats";
const captains = [
  ["Sachin", "Test", 25, 4, 9, 12, 0, 0],
  ["Sachin", "ODI", 73, 23, 43, 0, 1, 6],
  ["Virat", "Test", 68, 40, 17, 11, 0, 0],
  ["Virat", "ODI", 95, 65, 27, 0, 1, 2],
  ["Virat", "T20I", 50, 30, 16, 0, 2, 2],
] as const;
export function Captaincy() {
  return (
    <>
      <p className="lede">
        International matches as India captain. Win percentage divides wins by
        every match captained, including draws, ties and no results.
      </p>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              {[
                "Captain",
                "Format",
                "Matches",
                "Won",
                "Lost",
                "Drawn",
                "Tied",
                "No result",
                "Win %",
              ].map((s) => (
                <th key={s}>{s}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {captains.map(([p, f, m, w, l, d, t, n]) => (
              <tr key={p + f}>
                <th>{p}</th>
                {[f, m, w, l, d, t, n, display(rate(w, m, 100), 2)].map(
                  (v, i) => (
                    <td key={i}>{v}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="note">
        A tied regulation match remains a tie in this breakdown. Match-level
        captaincy batting splits await verified appointments.{" "}
        <a href="https://www.sportsadda.asia/cricket/features/new-god-cricket-virat-kohli/">
          Source table ↗
        </a>
      </p>
    </>
  );
}
export function Domestic() {
  return (
    <>
      <p className="lede">
        Tests count toward first-class records and ODIs toward List A. Adding
        these rows to international totals would count the same innings twice.
      </p>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              {[
                "Class",
                "Player",
                "Matches",
                "Innings",
                "Runs",
                "Hundreds",
                "Fifties",
                "Source",
              ].map((s) => (
                <th key={s}>{s}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              [
                "First-class",
                "Sachin",
                310,
                490,
                25396,
                81,
                116,
                "https://cricinsights.in/players/rapidapi/25",
              ],
              [
                "List A",
                "Sachin",
                551,
                538,
                21999,
                60,
                114,
                "https://cricinsights.in/players/rapidapi/25",
              ],
              [
                "First-class",
                "Virat",
                156,
                259,
                11485,
                37,
                39,
                "https://origin.cricred.com/cricket-player/757/virat-kohli",
              ],
            ].map(([f, p, m, i, r, h, a, src]) => (
              <tr key={String(p) + f}>
                <th>{f}</th>
                <td>{p}</td>
                {[m, i, r, h, a].map((v, k) => (
                  <td key={k}>{display(Number(v))}</td>
                ))}
                <td>
                  <a href={String(src)}>Record ↗</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="note">
        Snapshot reviewed 3 December 2026. Overall T20 and Kohli’s List A
        batting totals await reconciliation.
      </p>
    </>
  );
}
