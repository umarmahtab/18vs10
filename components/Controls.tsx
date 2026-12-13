"use client";
import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sections } from "@/lib/site";
import { useState } from "react";
import { Moon, Sun, PanelRightOpen, X } from "lucide-react";
import type { Section } from "@/lib/site";

const groups: [string, Section[]][] = [
  ["Formats", ["international", "test", "odi", "t20i", "ipl", "domestic"]],
  ["Matches & records", ["explorer", "centuries", "achievements", "record-book", "tournaments", "knockouts", "captaincy"]],
  ["Compare the players", ["builder", "chases", "progression", "advanced", "era", "yearly", "age", "opposition", "venues"]],
  ["About the data", ["coverage", "methodology"]],
];
export function Controls() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <>
    <nav className="topnav" aria-label="Main navigation">
      {[
        ["/test", "Tests"], ["/odi", "ODIs"], ["/t20i", "T20Is"], ["/ipl", "IPL"],
        ["/tournaments", "ICC tournaments"], ["/achievements", "Records"],
      ].map(([href, label]) => <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>{label}</Link>)}
    </nav>
    <div className="controls">
      <button
        type="button"
        aria-label="Switch colour theme"
        title="Switch colour theme"
        onClick={() => {
          const dark = document.documentElement.dataset.theme === "light";
          document.documentElement.dataset.theme = dark ? "dark" : "light";
          try {
            localStorage.setItem("theme", dark ? "dark" : "light");
          } catch {}
        }}
      >
        <Sun className="theme-sun" size={21} aria-hidden="true" />
        <Moon className="theme-moon" size={21} aria-hidden="true" />
      </button>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger aria-label="Browse all sections" title="Browse all sections">
          <PanelRightOpen size={21} aria-hidden="true" />
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="overlay" />
          <Dialog.Content className="drawer" aria-describedby={undefined}>
            <div className="drawer-head"><Dialog.Title>Explore the archive</Dialog.Title>
            <Dialog.Close aria-label="Close navigation">
              <X size={19} aria-hidden="true" />
            </Dialog.Close></div>
            <nav aria-label="All sections">
              {groups.map(([title, links]) => <section key={title}><h3>{title}</h3>{links.map(s => (
                <Link href={"/" + s} key={s} aria-current={path === "/" + s ? "page" : undefined} onClick={() => setOpen(false)}>
                  {sections[s]}
                </Link>
              ))}</section>)}
            </nav>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
    </>
  );
}
