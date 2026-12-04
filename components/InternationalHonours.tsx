import titles from "@/data/icc-titles.json";

const distinctions = [
  ["Men’s ODI World Cup Player of the Tournament",
    [{ year: 2003, source: "https://www.icc-cricket.com/news/sachin-tendulkar-is-man-of-the-tournament-at-icc-cricket-world-cup-2003" }],
    [{ year: 2023, source: "https://www.icc-cricket.com/news/india-star-named-player-of-the-tournament-at-icc-mens-cricket-world-cup" }]],
  ["ICC Men’s Cricketer of the Year",
    [{ year: 2010, source: "https://www.icc-cricket.com/news/tendulkar-wins-icc-cricketer-of-the-year-2010" }],
    [{ year: 2017, source: "https://www.icc-cricket.com/media-releases/the-icc-awards-of-the-decade-winners-announced" },
      { year: 2018, source: "https://www.icc-cricket.com/media-releases/the-icc-awards-of-the-decade-winners-announced" }]],
  ["ICC Men’s Cricketer of the Decade",
    [], [{ year: 2020, source: "https://www.icc-cricket.com/media-releases/the-icc-awards-of-the-decade-winners-announced" }]],
  ["ICC Men’s ODI Cricketer of the Year", [], [
    { year: 2012, source: "https://www.icc-cricket.com/news/virat-kohli-named-icc-odi-cricketer-of-the-year-2012" },
    { year: 2017, source: "https://www.icc-cricket.com/awards/icc-awards-of-the-year-2017" },
    { year: 2018, source: "https://www.icc-cricket.com/news/kohli-clean-sweep-of-three-major-icc-awards" },
    { year: 2023, source: "https://www.icc-cricket.com/news/icc-men-s-odi-cricketer-of-the-year-2023-winner-revealed" }]],
  ["ICC Men’s ODI Cricketer of the Decade", [], [
    { year: 2020, source: "https://www.icc-cricket.com/news/the-icc-awards-of-the-decade-winners-announced" }]],
  ["Men’s T20 World Cup Player of the Tournament", [], [
    { year: 2014, source: "https://www.icc-cricket.com/news/lighting-up-the-big-stage-a-look-at-player-of-the-tournament-winners-in-icc-mens-t20-world-cup-history" },
    { year: 2016, source: "https://www.icc-cricket.com/news/lighting-up-the-big-stage-a-look-at-player-of-the-tournament-winners-in-icc-mens-t20-world-cup-history" }]],
] as const;

export function InternationalHonours() {
  return (
    <section className="record-section">
      <h2>ICC honours</h2>
      <h3>Selected individual awards</h3>
      <div className="scroll"><table className="record-table">
        <thead><tr><th scope="col">Award</th><th scope="col">Sachin</th><th scope="col">Virat</th></tr></thead>
        <tbody>{distinctions.map(([label, sachin, virat]) => (
          <tr key={label}><th scope="row">{label}</th>
            {[sachin, virat].map((awards, i) => (
              <td key={i}>{awards.length ? awards.map(({ year, source }) => (
                <a className="honour-year" key={year} href={source}>{year}</a>
              )) : "—"}</td>
            ))}
          </tr>
        ))}</tbody>
      </table></div>
      <h3>Senior team titles with India</h3>
      <p className="note">Through the 2025 Champions Trophy. The shared 2002 title counts once for Tendulkar.</p>
      <ul className="title-ledger">
        {titles.map((t) => (
          <li key={t.year}><b>{t.year}</b><a href={t.source}>{t.event}{t.shared && " (shared)"}</a><span>{t.players.join(" & ")}</span></li>
        ))}
      </ul>
    </section>
  );
}
