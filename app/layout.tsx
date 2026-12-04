import type { Metadata } from "next";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import { Controls } from "@/components/Controls";
import { DeveloperCredit } from "@/components/DeveloperCredit";
import { url } from "@/lib/site";
import "./style.css";
export const metadata: Metadata = {
  metadataBase: url,
  title: {
    default: "Sachin vs Virat | 10 vs 18",
    template: "%s | Sachin vs Virat",
  },
  description:
    "Compare Sachin Tendulkar and Virat Kohli across formats, centuries, venues and ages with sourced cricket statistics.",
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  openGraph: { type: "website", siteName: "10 vs 18" },
  twitter: { card: "summary_large_image" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'dark'}catch{}",
          }}
        />
        <a className="skip" href="#main">
          Skip to statistics
        </a>
        <header>
          <div className="rail">
            <Link className="brand" href="/" aria-label="Sachin vs Virat home">
              <span className="cricket-wordmark">Sachin <i>vs</i> Virat</span>
            </Link>
            <Controls />
          </div>
        </header>
        <main id="main">{children}</main>
        <footer>
          <b>10 / 18</b>
          <span>Independent cricket statistics</span>
          <Link href="/methodology">Sources & credits</Link>
          <DeveloperCredit />
        </footer>
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}
