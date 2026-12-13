import { summary, careerCutoff } from "@/lib/data";
import { RecordArchive } from "@/components/RecordArchive";
import { ChaseOpponentRecords } from "@/components/ChaseOpponentRecords";
import { ImpactComparison } from "@/components/ImpactComparison";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Comparison } from "@/components/Comparison";
import { FormatArchive } from "@/components/FormatArchive";
import { Analysis, analysisSections } from "@/components/Analysis";
import { Breakdown } from "@/components/Breakdown";
import { Explore } from "@/components/Explore";
import { Methodology } from "@/components/Methodology";
import { sections, url, type Section } from "@/lib/site";
const formats = {
  international: "International",
  test: "Test",
  odi: "ODI",
  t20i: "T20I",
  ipl: "IPL",
} as const;
type Props = {
  params: Promise<{ section: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};
export function generateStaticParams() {
  return Object.keys(sections).map((section) => ({ section }));
}
export async function generateMetadata({ params }: Props) {
  const { section } = await params;
  if (!Object.hasOwn(sections, section)) return {};
  const title = sections[section as Section];
  return {
    title,
    description:
      section === "achievements" ?
        "Compare Virat Kohli and Sachin Tendulkar’s ODI, Test, T20I and IPL records, including milestone pace, successful chases, tournament performances and scoring streaks." : title +
      " for Sachin Tendulkar and Virat Kohli, with documented cricket records and coverage.",
    alternates: { canonical: "/" + section },
    openGraph: {
      title: title + " | Sachin vs Virat",
    },
  };
}
export default async function Page({ params, searchParams }: Props) {
  const { section } = await params;
  if (!Object.hasOwn(sections, section)) notFound();
  const key = section as Section;
  const title = sections[key];
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: url.href },
      {
        "@type": "ListItem",
        position: 2,
        name: title,
        item: new URL(section, url).href,
      },
    ],
  };
  return (
    <div className="wrap route-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replaceAll("<", "\\u003c"),
        }}
      />
      <div className="route-mast">
        <nav aria-label="Breadcrumb" className="crumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">{title}</span>
        </nav>
        <h1>{title}</h1>
      </div>
      {key in formats ? (
        <>
          <p className="lede">
            {key === "ipl"
              ? "Franchise records from the Indian Premier League."
              : key === "t20i"
                ? "Tendulkar played one T20I. The two careers had very different opportunities in this format."
                : "Sachin Tendulkar and Virat Kohli, side by side across their recorded careers."}
          </p>
          <Comparison format={formats[key as keyof typeof formats]} />
          {key !== "international" && <Link className="button format-records-link" href={"/achievements?format=" + formats[key as keyof typeof formats]}>
            Explore {formats[key as keyof typeof formats]} records →
          </Link>}
          {(key === "odi" || key === "international") && (
            <ImpactComparison battingFormat={key === "odi" ? "ODI" : "International"} />
          )}
          <FormatArchive format={formats[key as keyof typeof formats]} />
        </>
      ) : key === "record-book" ? (
        <><RecordArchive progress={recordProgress()} /><ChaseOpponentRecords /></>
      ) : key === "methodology" ? (
        <Methodology />
      ) : ["age", "yearly", "opposition", "venues"].includes(key) ? (
        <Breakdown section={key} params={await searchParams} />
      ) : analysisSections.some((s) => s === key) ? (
        <Analysis section={key} params={await searchParams} />
      ) : (
        <Explore section={key} params={await searchParams} />
      )}
    </div>
  );
}

function recordProgress() {
  const specs = [
    ["sachin-01","International","hundreds"],["sachin-02","International","matches"],["sachin-03","International","runs"],
    ["sachin-04","ODI","runs"],["sachin-05","ODI","matches"],["sachin-06","Test","matches"],["sachin-07","Test","runs"],
    ["sachin-08","Test","hundreds"],["sachin-odi-fifties","ODI","fifties"],
  ] as const;
  return Object.fromEntries(specs.flatMap(([id,format,metric])=>{
    const sachin=summary("Sachin",format)[metric],virat=summary("Virat",format)[metric];
    return sachin===null||virat===null?[]:[[id,{sachin,virat,through:careerCutoff(format)}]];
  }));
}
