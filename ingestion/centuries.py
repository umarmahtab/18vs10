"""Fetch the two openly licensed century lists or parse their saved HTML for review."""
import argparse
import json
import os
import re
import time
from datetime import datetime
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen
from urllib.robotparser import RobotFileParser
from bs4 import BeautifulSoup
from .models import Innings

NAMES = {"Sachin": "Sachin_Tendulkar", "Virat": "Virat_Kohli"}
BASE = "https://en.wikipedia.org"
CACHE = Path(".cache/wikipedia")

def parse(player, html):
    title = "List_of_international_cricket_centuries_by_" + NAMES[player]
    source = BASE + "/wiki/" + title
    soup = BeautifulSoup(html, "html.parser")
    rows = []
    for table in soup.select("table.wikitable"):
        caption = table.find("caption")
        if not caption: continue
        words = caption.get_text(" ", strip=True).lower()
        fmt = next((v for term,v in (("test centur","Test"),("odi centur","ODI"),("t20i centur","T20I")) if term in words),None)
        if not fmt: continue
        for tr in table.find_all("tr"):
            cells = tr.find_all(["th","td"],recursive=False)
            if not cells or not cells[0].get_text(strip=True).isdigit(): continue
            if len(cells)!=11:
                raise ValueError(f"{player} {fmt}: table layout changed")
            text = [c.get_text(" ",strip=True) for c in cells]
            number=int(text[0])
            score=re.search(r"\d+",text[1])
            day=re.search(r"\d{1,2}\s+[A-Za-z]+\s+\d{4}",text[8])
            if not score or not day: raise ValueError(f"{player} {fmt}: malformed score or date")
            rows.append(Innings(id=f"{player}-{fmt}-{number}",player=player,format=fmt,
                date=datetime.strptime(day.group(),"%d %B %Y").date(),runs=int(score.group()),balls=None,
                out="*" not in text[1],opposition=text[2],position=int(text[3]),innings=int(text[4]),
                venue=text[6],location=text[7],result=text[9],source=source).model_dump(mode="json"))
    if not rows or len(rows)!=len({r["id"] for r in rows}) or any(r["runs"]<100 for r in rows):
        raise ValueError(f"{player}: incomplete or duplicate index")
    return rows

def fetch(player, agent):
    title="List_of_international_cricket_centuries_by_"+NAMES[player]
    address=BASE+"/w/api.php?"+urlencode({"action":"parse","page":title,"prop":"text","format":"json","formatversion":2,"maxlag":5})
    robots=RobotFileParser()
    with urlopen(Request(BASE+"/robots.txt",headers={"User-Agent":agent}),timeout=30) as res:
        robots.parse(res.read().decode().splitlines())
    if not robots.can_fetch(agent,address):raise ValueError("Automated access disallowed")
    CACHE.mkdir(parents=True,exist_ok=True)
    ipath=CACHE/(player+".json")
    cached=json.loads(ipath.read_text(encoding="utf8")) if ipath.exists() else {}
    headers={"User-Agent":agent,"Accept":"application/json"}
    if cached.get("etag"):headers["If-None-Match"]=cached["etag"]
    for attempt in range(4):
        time.sleep(max(2,robots.crawl_delay(agent) or 0,2**attempt))
        try:
            with urlopen(Request(address,headers=headers),timeout=45) as res:
                body=json.load(res)
                if body.get("error",{}).get("code")=="maxlag":continue
                html=body["parse"]["text"]
                parse(player,html)
                tmp=ipath.with_suffix(".tmp")
                tmp.write_text(json.dumps({"etag":res.headers.get("ETag"),"html":html}),encoding="utf8")
                tmp.replace(ipath)
                return html
        except HTTPError as err:
            if err.code==304 and "html" in cached:return cached["html"]
            if err.code not in (429,500,502,503,504):raise
            retry=err.headers.get("Retry-After","0")
            if retry.isdigit():time.sleep(int(retry))
            elif retry:raise
        except (TimeoutError,URLError):
            if attempt==3:raise
    raise RuntimeError("Source unavailable. Published data retained.")

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--html-dir",type=Path,help="Folder containing Sachin.html and Virat.html")
    parser.add_argument("output",type=Path,help="New JSON candidate for editorial review")
    args=parser.parse_args()
    agent=os.getenv("WIKIMEDIA_USER_AGENT")
    if not args.html_dir and not agent:parser.error("Set a descriptive WIKIMEDIA_USER_AGENT including a contact URL or email")
    records=[]
    for player in NAMES:
        html=(args.html_dir/(player+".html")).read_text(encoding="utf8") if args.html_dir else fetch(player,agent)
        records.extend(parse(player,html))
    existing=json.loads(Path("data/centuries.json").read_text(encoding="utf8"))
    if {r["id"] for r in existing} - {r["id"] for r in records}:raise ValueError("Previously published century disappeared")
    with args.output.open("x",encoding="utf8") as out:json.dump(sorted(records,key=lambda r:r["date"]),out,indent=2)
    print(f"{len(records)} centuries ready for review")

if __name__=="__main__":main()

