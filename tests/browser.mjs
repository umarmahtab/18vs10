import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const origin = "http://localhost:3373";
const archive = JSON.parse(readFileSync(new URL("../data/archive.json", import.meta.url), "utf8"));
const importedTests = archive.records.filter(r => r.player === "Virat" && r.format === "Test").length;
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-p", "3373"],
  { stdio: "ignore" },
);
let browser;
try {
  let ready = false;
  for (let i = 0; i < 100 && !ready; i++) {
    await new Promise((r) => setTimeout(r, 200));
    ready = await fetch(origin)
      .then((r) => r.ok)
      .catch(() => false);
  }
  assert(ready, "Production server failed to start");
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
  });
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(origin + "/venues?format=Test");
    assert(await page.getByRole("radio", {name:"Test", exact:true}).isChecked());
    await page.getByRole("radio", {name:"ODI", exact:true}).check();
    await page.getByLabel("Minimum innings").fill("3");
    await page.getByRole("button", {name:"Apply filters"}).click();
    await page.waitForURL("**/venues?format=ODI&minimum=3");
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.getByRole("radio", { name: "Test", exact: true }).check();
    await page.getByRole("link", { name: "Reset", exact: true }).click();
    await page.waitForURL("**/venues");
    await page.getByRole("radio", { name: "ODI", exact: true }).waitFor();
    assert(await page.getByRole("radio", { name: "ODI", exact: true }).isChecked());
    assert.equal(await page.getByLabel("Minimum innings").inputValue(), "1");
    await page.goto(origin);
    const rightInset = await page.getByRole("button", {name:"Browse all sections"}).evaluate(
      el => document.documentElement.clientWidth - el.getBoundingClientRect().right,
    );
    assert.equal(Math.round(rightInset), 10);
    await page.goto(origin + "/centuries?player=Virat&format=Test&from=2016-07-21&to=2016-07-21");
    await page.getByRole("link", {name:"Innings & source"}).click();
    await page.getByRole("heading", {name:"Virat Kohli vs West Indies"}).waitFor();
    await page.getByRole("row", {name:"Runs 200",exact:true}).waitFor();
    assert.equal(await page.locator('a[href$=".zip"]').count(), 0);
    await page.goto(origin);
    await page.getByRole("heading", { name: "Sachin vs Virat" }).waitFor();
    const captions = await page.locator(".cover-caption").evaluateAll(nodes => nodes.map(node => {
      const name = node.querySelector("h2");
      return {
        dateTop: node.querySelector("small").getBoundingClientRect().top,
        nameHeight: name.getBoundingClientRect().height,
        fits: name.getBoundingClientRect().right <= node.closest("article").getBoundingClientRect().right,
      };
    }));
    assert.equal(captions.length, 2);
    assert.equal(captions[0].dateTop, captions[1].dateTop);
    assert.equal(captions[0].nameHeight, captions[1].nameHeight);
    assert(captions.every(caption => caption.fits));
    const radar = page.locator(".career-radar");
    await radar.getByRole("button", { name: "Centuries", exact: true }).click();
    assert.equal(await radar.locator(".radar-reading b").first().innerText(), "100");
    await radar.getByRole("button", { name: "Average", exact: true }).focus();
    assert.equal(await radar.locator(".radar-reading b").first().innerText(), "48.53");
    await page.getByRole("heading", { name: "By competition" }).waitFor();
    const competitions = page.locator("section.event-index").filter({ has: page.getByRole("heading", { name: "By competition", exact: true }) });
    assert.equal(await competitions.getByRole("link").count(), 5);
    const recordPreview = page.locator("#record-book");
    await recordPreview.getByRole("link", { name: /Browse \d+ records/ }).click();
    await page.waitForURL("**/record-book");
    await page.getByRole("heading", { name: "The record book", exact: true }).waitFor();
    await page.locator(".record-card").first().waitFor();
    assert(await page.locator(".record-card").count() > 0);
    await page.getByRole("button", { name: /Records surpassed/ }).click();
    await page.getByLabel("Player", { exact: true }).selectOption("Virat");
    await page.getByRole("searchbox").fill("10,000");
    await page.locator(".record-card").filter({ hasText: "Fastest to 10,000 ODI runs" }).waitFor();
    assert.equal(await page.locator(".record-card").count(), 1);
    await page.getByRole("button", { name: "Reset filters" }).click();
    assert(await page.locator(".record-card").count() > 1);
    await page.getByRole("group", { name: "Record format" }).getByRole("button", { name: "Test", exact: true }).click();
    await page.getByRole("button", { name: /Records surpassed/ }).click();
    await page.locator(".record-card").filter({ hasText: "Most Test hundreds in Australia by an Indian" }).waitFor();
    assert.equal(await page.getByRole("group", { name: "Record format" }).getByRole("button", { name: "Test", exact: true }).getAttribute("aria-pressed"), "true");
    assert(await page.locator(".record-card").count() >= 4);
    await page.getByRole("button", { name: /Sachin benchmarks/ }).click();
    await page.locator(".record-card").filter({ hasText: "Test runs" }).first().waitFor();
    assert.equal(await page.getByRole("group", { name: "Record format" }).getByRole("button", { name: "Test", exact: true }).getAttribute("aria-pressed"), "true");
    await page.getByRole("button", { name: "Reset filters" }).click();
    await page.getByRole("heading", { name: "ODI chase runs by opponent" }).waitFor();
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.goto(origin);
    if (process.env.CAPTURE_PREVIEWS === "1") {
      await page.locator(".cover-side").last().evaluate((element) => Promise.all(element.getAnimations().map((animation) => animation.finished)));
      const name = width === 390 ? "home-mobile" : "home-desktop";
      await page.screenshot({ path: fileURLToPath(new URL(`../docs/screenshots/${name}.png`, import.meta.url)), animations: "disabled" });
    }
    const consolePanel = page.getByRole("region", { name: "Interactive batting comparison" });
    for (const format of ["Test", "T20I", "IPL", "ODI"]) {
      await consolePanel.getByRole("button", { name: format, exact: true }).click();
      await consolePanel.getByText(format + " hundreds", { exact: false }).waitFor();
    }
    assert.equal(await page.getByRole("navigation", {name:"Developer profiles"}).getByRole("link").count(), 3);
    await consolePanel.getByRole("button", { name: "Runs", exact: true }).click();
    await consolePanel.getByText("ODI runs", { exact: true }).waitFor();
    const [sachinRuns, viratRuns] = (await consolePanel.locator(".console-line b").allTextContents())
      .map(value => Number(value.replaceAll(",", "")));
    assert.equal(sachinRuns, 18426);
    assert(viratRuns > 0);
    const runMargin = Math.abs(sachinRuns - viratRuns).toLocaleString("en-US");
    const runLeader = sachinRuns === viratRuns ? "Level" :
      (sachinRuns > viratRuns ? "Sachin" : "Virat") + " leads by " + runMargin;
    await consolePanel.getByText(runLeader, { exact: true }).waitFor();
    await consolePanel.getByRole("button", { name: "International", exact: true }).click();
    assert.equal(await consolePanel.getByRole("button", { name: "Runs", exact: true }).getAttribute("aria-pressed"), "true");
    await consolePanel.getByText("International runs", { exact: true }).waitFor();
    await consolePanel.getByRole("button", { name: "ODI", exact: true }).click();
    await consolePanel.getByRole("button", { name: "Hundreds", exact: true }).click();
    const impact = page.getByRole("region", { name: "Who leads where?" });
    const leadRows = impact.locator(".lead-sheet tbody tr");
    const leaders = await leadRows.evaluateAll(rows => rows.map(row => {
      const [sachin, virat] = Array.from(row.querySelectorAll("td span"),
        cell => Number.parseFloat(cell.textContent.replaceAll(",", "")));
      return sachin > virat ? "Sachin" : virat > sachin ? "Virat" : null;
    }));
    for (const player of ["Sachin", "Virat"]) {
      await impact.getByRole("radio", { name: player + " leads" }).check();
      const visible = await leadRows.evaluateAll(rows => rows.flatMap((row, index) =>
        row.getClientRects().length ? [index] : []));
      assert.deepEqual(visible, leaders.flatMap((leader, index) => leader === player ? [index] : []));
    }
    await impact.getByRole("radio", { name: "Both players" }).check();
    await impact.locator(".lead-sheet").getByRole("row", { name: /ODI runs.*18,426.*Leads/ }).waitFor();
    await impact.locator(".lead-sheet").getByRole("row", { name: /Hundreds in winning chases.*14.*Leads/ }).waitFor();
    assert.equal(await impact.locator(".duel-ring:visible").count(), 4);
    const centuryWinRates = impact.locator(".duel-row").filter({
      has: page.getByRole("heading", { name: "When he scored 100+ · ODI", exact: true }),
    }).locator(".duel-number");
    assert.equal(await centuryWinRates.count(), 2);
    for (const side of await centuryWinRates.all()) {
      const detail = await side.locator("small").innerText();
      const counts = /^(\d+) wins \/ (\d+) matches/.exec(detail);
      assert(counts, detail);
      const [wins, matches] = counts.slice(1).map(Number);
      assert(matches > 0 && wins <= matches);
      const displayRate = await side.locator("strong").innerText();
      assert.equal(Number.parseFloat(displayRate), Number((100 * wins / matches).toFixed(1)));
    }
    if (process.env.CAPTURE_PREVIEWS === "1") {
      const output = new URL("../.cache/", import.meta.url);
      mkdirSync(output, { recursive: true });
      await impact.screenshot({ path: fileURLToPath(new URL(`impact-${width}.png`, output)), animations: "disabled" });
    }
    await impact.getByRole("button", { name: "Run chases" }).click();
    await impact.getByRole("heading", { name: "Centuries in successful chases", exact: true }).waitFor();
    const knownChases = impact.locator(".duel-row").filter({
      has: page.getByRole("heading", { name: "Successful chases with a batting appearance", exact: true }),
    }).locator(".duel-number small");
    assert.equal(await knownChases.count(), 2);
    for (const detail of await knownChases.allTextContents()) {
      assert.match(detail, /^[1-9]\d* chases with known outcomes$/);
    }
    await impact.getByRole("button", { name: "Batting", exact: true }).click();
    await impact.getByRole("heading", { name: "Total sixes" }).waitFor();
    await impact.getByRole("button", { name: "Trophies" }).click();
    await impact.getByRole("link", { name: "Champions Trophy (shared)" }).waitFor();
    await impact.getByRole("link", { name: "Explore Kohli’s ODI records and leads" }).click();
    await page.getByRole("heading", { name: "Records Kohli took from Tendulkar" }).waitFor();
    const records = page.getByRole("region", { name: "Records Kohli took from Tendulkar" });
    const careerHundreds = records.getByRole("article").filter({
      has: page.getByRole("heading", { name: "Most men’s ODI hundreds", exact: true }),
    }).locator("strong");
    const careerHundredValues = /^(\d+) \/ (\d+)/.exec(await careerHundreds.innerText());
    assert(careerHundredValues);
    assert.equal(Number(careerHundredValues[2]), 49);
    assert(Number(careerHundredValues[1]) > 49);
    await records.getByText("765 / 673", { exact: false }).waitFor();
    await records.getByText("205 / 259", { exact: false }).waitFor();
    await records.getByText("242 / 300", { exact: true }).waitFor();
    await records.getByText("267 / 321", { exact: true }).waitFor();
    await records.getByText("287 / 350", { exact: true }).waitFor();
    await records.getByText("303 / 377", { exact: false }).waitFor();
    await records.getByRole("link", { name: "117 against New Zealand" }).waitFor();
    const filters = page.getByRole("navigation", { name: "Filter comparison leaders" });
    assert.equal(await filters.getByRole("link", { name: "Virat leads" }).getAttribute("aria-current"), "page");
    assert.equal(await page.getByRole("rowheader", { name: "Career runs", exact: true }).count(), 0);
    await filters.getByRole("link", { name: "All comparisons" }).click();
    await page.getByRole("rowheader", { name: "Career runs", exact: true }).waitFor();
    const chaseAverage = page.getByRole("row").filter({ hasText: "124 innings" })
      .filter({ hasText: "110 innings" }).filter({ hasText: "Batting average" });
    await chaseAverage.waitFor();
    await records.getByRole("link", { name: "117 against New Zealand" }).click();
    await page.getByText("1 matching innings", { exact: false }).waitFor();
    await page.goto(origin);
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await page.getByRole("button", { name: "Switch colour theme" }).click();
    assert.equal(await page.locator("html").getAttribute("data-theme"), "light");
    await page.getByRole("button", { name: "Browse all sections" }).click();
    await page.getByRole("dialog", { name: "Explore the archive" }).waitFor();
    assert.equal(await page.locator(".controls .theme-moon").isVisible(), true);
    assert.match(await page.locator(".overlay").evaluate(el => getComputedStyle(el).backdropFilter), /blur/);
    assert(await page.getByRole("navigation", {name:"All sections"}).evaluate(el => el.scrollHeight > el.clientHeight));
    await page
      .getByRole("link", { name: "Century archive", exact: true })
      .click();
    await page.getByLabel("Player", { exact: true }).selectOption("Sachin");
    await page.getByRole("button", { name: "Apply filters" }).click();
    await page.getByText("100 matching innings", { exact: false }).waitFor();
    await page.getByRole("button", { name: "Next", exact: true }).click();
    await page.goto(origin + "/progression?format=ODI");
    await page.locator("canvas").first().waitFor();
    await page.getByRole("heading", { name: "Runs after the same number of recorded innings" }).waitFor();
    await page.goto(origin + "/coverage");
    const testRow = page.getByRole("row").filter({ has: page.getByRole("cell", { name: "Test", exact: true }) })
      .filter({ has: page.getByRole("rowheader", { name: "Virat", exact: true }) });
    assert.match(await testRow.innerText(), new RegExp(importedTests + " / [0-9]+"));
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.goto(origin + "/odi");
    const innings = page.getByRole("region", { name: "Latest archived innings" });
    await innings.getByRole("heading", { name: "Sachin Tendulkar" }).waitFor();
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await innings.locator("li a").first().click();
    assert.equal(await page.getByLabel("Format", { exact: true }).inputValue(), "ODI");
    assert.equal(await page.getByLabel("Player", { exact: true }).inputValue(), "Sachin");
    const historical = "/explorer?player=Sachin&format=ODI&from=1994-03-27&to=1994-03-27";
    await page.goto(origin + historical);
    await page.getByText("1 matching innings", { exact: false }).waitFor();
    await page.getByRole("cell", { name: "82", exact: true }).waitFor();
    assert.equal(await page.getByRole("button", {name: /export/i}).count(), 0);
    await page.goto(origin + "/chases?player=Sachin&format=ODI&chase=Won&target=140&from=1994-03-27&to=1994-03-27");
    await page.getByText("1 matching innings", { exact: false }).waitFor();
    await page.getByRole("cell", { name: "82", exact: true }).last().waitFor();
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.goto(origin + "/builder?player=Sachin&format=ODI&metric=sixes&minAge=20&maxAge=20&from=1994-03-27&to=1994-03-27");
    await page.getByRole("heading", { name: "Sixes by year" }).waitFor();
    await page.getByRole("cell", { name: "2", exact: true }).waitFor();
    await page.goto(origin + "/progression?player=Sachin&format=ODI&from=1994-03-27&to=1994-03-27");
    await page.getByText("No centuries match these filters.").waitFor();
    await page.getByRole("cell", { name: "82", exact: true }).waitFor();
    await page.goto(origin + "/explorer?player=Sachin&format=ODI&from=2003-01-01&to=2003-12-31");
    await page.getByRole("button", { name: "Score" }).click();
    await page.goto(origin + "/explorer?player=Sachin&format=ODI&from=2020-01-01");
    await page.getByText("No recorded innings match these filters.").waitFor();
    for (const path of ["/international", "/test", "/t20i", "/ipl", "/yearly?format=ODI",
      "/captaincy", "/domestic", "/tournaments", "/era?format=ODI", "/advanced", "/achievements"]) {
      assert((await page.goto(origin + path)).ok(), path + " did not load");
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        path + " overflowed at " + width + " px");
    }
    await page.goto(origin + "/achievements?format=IPL");
    await page.getByRole("heading", { name: "Best IPL batting seasons by runs" }).waitFor();
    await page.locator("section").filter({ has: page.getByRole("heading", { name: "Best IPL batting seasons by runs" }) })
      .getByRole("cell", { name: "973", exact: true }).waitFor();
    await page.getByRole("heading", { name: "IPL season-by-season batting" }).waitFor();
    await page.getByRole("rowheader", { name: "Playoffs and finals", exact: true }).waitFor();
    await page.goto(origin + "/achievements?format=Test");
    await page.getByRole("heading", { name: "Test run milestone pace" }).waitFor();
    await page.getByRole("row", {name:/2019–21.*934/}).waitFor();
    await page.getByRole("heading", {name:"Three Test ranking maces as captain"}).waitFor();
    await page.getByRole("link", { name: "195 innings", exact: true }).waitFor();
    await page.getByText("7 / 6", { exact: false }).waitFor();
    await page.getByRole("rowheader", { name: "Fourth innings in wins" }).waitFor();
    await page.goto(origin + "/achievements?format=T20I");
    await page.getByRole("heading", { name: "T20 World Cup batting by edition" }).waitFor();
    await page.getByText("Virat 117/117 innings (full career)", { exact: false }).waitFor();
    await page.getByRole("link", { name: "56 innings", exact: true }).waitFor();
    await page.getByRole("cell", { name: "1,292", exact: true }).waitFor();
    await page.goto(origin + "/explorer?player=Virat&format=T20I&from=2022-09-08&to=2022-09-08");
    await page.getByText("1 matching innings", { exact: false }).waitFor();
    assert.deepEqual(errors, []);
    await page.close();
  }
  const narrow = await browser.newPage({
    viewport: { width: 320, height: 760 }, reducedMotion: "reduce",
  });
  await narrow.goto(origin);
  assert(await narrow.evaluate(() => document.documentElement.scrollWidth <= innerWidth), await narrow.evaluate(() => [...document.querySelectorAll("body *")].filter(e => e.getBoundingClientRect().right > innerWidth + 1).slice(0, 12).map(e => e.tagName + "." + e.className + " " + Math.round(e.getBoundingClientRect().right)).join(", ")));
  assert.equal(await narrow.locator(".cover-side").first().evaluate((node) => getComputedStyle(node).animationName), "none");
  await narrow.getByRole("button", { name: "Browse all sections" }).press("Enter");
  await narrow.getByRole("dialog").waitFor();
  assert.equal(await narrow.locator(".controls .theme-sun").isVisible(), true);
  await narrow.keyboard.press("Escape");
  await narrow.getByRole("dialog").waitFor({ state: "hidden" });
  await narrow.close();
  assert.equal((await fetch(origin + "/share/custom")).status, 404);
  console.log("Desktop and mobile smoke tests passed");
} finally {
  await browser?.close();
  server.kill();
}
