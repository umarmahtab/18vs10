export const url = new URL(
  process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : "http://localhost:3000"),
);
export const sections = {
  international: "International",
  test: "Test cricket",
  odi: "One-day internationals",
  t20i: "T20 internationals",
  ipl: "Indian Premier League",
  centuries: "Century archive",
  explorer: "Match explorer",
  progression: "Century progression",
  yearly: "Year by year",
  age: "By age",
  opposition: "By opposition",
  venues: "By venue",
  chases: "Run chases",
  builder: "Custom comparison",
  advanced: "Peak performance",
  era: "Era comparison",
  knockouts: "Knockout matches",
  tournaments: "ICC tournaments",
  achievements: "Records and achievements",
  "record-book": "The record book",
  captaincy: "Captaincy",
  domestic: "Domestic cricket",
  coverage: "Data coverage",
  methodology: "Methodology & sources",
} as const;
export type Section = keyof typeof sections;
