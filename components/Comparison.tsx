import Link from "next/link";
import { display } from "@/analytics/stats";
import { summary, metrics, type Format } from "@/lib/data";
export function Comparison({
  format = "International",
  short = false,
}: {
  format?: Format | "International";
  short?: boolean;
}) {
  const a = summary("Sachin", format),
    b = summary("Virat", format);
  return (
    <section className="surface scoreboard">
      <div className="sectionhead">
        <div>
          <h2>Career comparison</h2>
        </div>
        <span>{format}</span>
      </div>
      <nav className="tabs" aria-label="Cricket format">
        {["International", "Test", "ODI", "T20I", "IPL"].map((f) => (
          <Link
            aria-current={format === f ? "page" : undefined}
            key={f}
            href={"/" + f.toLowerCase()}
          >
            {f}
          </Link>
        ))}
      </nav>
      <div className="scroll"><table className="scores">
        <thead>
          <tr>
            <th>Statistic</th>
            <th>S. Tendulkar</th>
            <th>V. Kohli</th>
          </tr>
        </thead>
        <tbody>
          {metrics.slice(0, short ? 6 : undefined).map(([k, label]) => {
            const x = a[k],
              y = b[k],
              digits = ["average", "strike", "conversion"].includes(k) ? 2 : 0;
            return (
              <tr key={k}>
                <th>{label}</th>
                {[x, y].map((v, i) => (
                  <td key={i}>
                    {display(v, digits)}
                    {x !== null && y !== null && (
                      <i
                        aria-hidden="true"
                        style={{
                          width: ((v ?? 0) / Math.max(x, y, 1)) * 87 + "%",
                        }}
                      />
                    )}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table></div>
      <p className="note">
        — indicates a missing or disputed figure.{" "}
        <Link href="/methodology">Calculation notes ↗</Link>
      </p>
    </section>
  );
}
