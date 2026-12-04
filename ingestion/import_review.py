"""Validate licensed CSV, JSON or local HTML tables before editorial review."""
import argparse
import json
from pathlib import Path
import pandas as pd
from bs4 import BeautifulSoup
from pydantic import TypeAdapter
from .models import Innings

def load(path):
    if path.suffix==".html":
        soup=BeautifulSoup(path.read_text(encoding="utf-8"),"html.parser")
        table=soup.select_one("table[data-schema='innings-v1']")
        if table is None: raise ValueError("Source layout changed: expected innings-v1 table")
        keys=[cell.get_text(strip=True) for cell in table.select("thead th")]
        if not set(Innings.model_json_schema()["required"]).issubset(keys): raise ValueError("Missing source columns")
        rows=[]
        for tr in table.select("tbody tr"):
            cells=[cell.get_text(strip=True) or None for cell in tr.select("td")]
            rows.append(dict(zip(keys,cells,strict=True)))
    elif path.suffix==".csv":
        rows=pd.read_csv(path,dtype=str,keep_default_na=False).replace({"":None}).to_dict("records")
    elif path.suffix==".json": rows=json.loads(path.read_text(encoding="utf-8"))
    else: raise ValueError("Expected HTML, CSV or JSON")
    records=TypeAdapter(list[Innings]).validate_python(rows)
    if not records or len({r.id for r in records})!=len(records): raise ValueError("Empty or duplicate import")
    return records

if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("input",type=Path)
    parser.add_argument("output",type=Path)
    args=parser.parse_args()
    rows=load(args.input)
    with args.output.open("x",encoding="utf-8") as out:
        json.dump([r.model_dump(mode="json") for r in rows],out,indent=2)

