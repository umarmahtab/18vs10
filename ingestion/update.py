"""Run from the repository root: python -m ingestion.update [--backfill]."""
import argparse
import hashlib
import io
import json
import logging
import os
import re
import time
import zipfile
from datetime import datetime, timezone
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen
from .cricsheet import normalize

ROOT = Path(__file__).resolve().parents[1]
TARGET = ROOT / "data/archive.json"
BASELINE = ROOT / "data/baseline.json"
CACHE = ROOT / ".cache/cricsheet"
LOG = logging.getLogger("archive")

def download(name):
    CACHE.mkdir(parents=True, exist_ok=True)
    stored, tag = CACHE / name, CACHE / (name+".etag")
    headers = {"User-Agent":"10vs18 cricket archive (six-hourly licensed data refresh)"}
    if stored.exists() and tag.exists(): headers["If-None-Match"] = tag.read_text()
    for attempt in range(4):
        try:
            time.sleep(1)
            with urlopen(Request("https://cricsheet.org/downloads/"+name, headers=headers), timeout=120) as res:
                body = res.read()
                with zipfile.ZipFile(io.BytesIO(body)) as archive:
                    if not any(re.fullmatch(r"(?:.*/)?\d+\.json", f) for f in archive.namelist()): raise ValueError("Empty match archive")
                tmp = stored.with_suffix(".tmp")
                tmp.write_bytes(body)
                tmp.replace(stored)
                tag.write_text(res.headers.get("ETag",""))
                return body
        except HTTPError as err:
            if err.code == 304: return stored.read_bytes()
            if err.code not in (429,500,502,503,504) or attempt==3: raise
        except (TimeoutError, URLError):
            if attempt==3: raise
        time.sleep(2**attempt)

def merge(state, blobs):
    batches = dict(state.get("batches", {}))
    for blob in blobs:
        with zipfile.ZipFile(io.BytesIO(blob)) as archive:
            for name in archive.namelist():
                key = Path(name).stem
                if not key.isdigit() or not name.endswith(".json"): continue
                payload = archive.read(name)
                raw = json.loads(payload)
                canonical = json.dumps(raw, sort_keys=True, separators=(",", ":")).encode()
                digest = hashlib.sha256(canonical).hexdigest()
                old = batches.get(key)
                if old and old["hash"] == digest: continue
                matches, records = normalize(key, raw)
                if not matches:
                    if old: raise ValueError(f"{key}: disappearing player requires review")
                    continue
                rev = raw["meta"]["revision"]
                if old:
                    if rev < old["revision"]: continue
                    if rev == old["revision"] or len(records)<len(old["records"]):
                        raise ValueError(f"{key}: conflicting revision or lost innings requires review")
                    if ({r["id"] for r in old["records"]} - {r["id"] for r in records}
                            or {m["player"] for m in old["matches"]} - {m["player"] for m in matches}):
                        raise ValueError(f"{key}: disappearing innings or appearance requires review")
                batches[key] = dict(hash=digest, revision=rev, records=records, matches=matches)
    return dict(batches=batches,records=[r for b in batches.values() for r in b["records"]],matches=[m for b in batches.values() for m in b["matches"]])

def check_baseline_revisions(old, state, through):
    fields = ("id", "date", "format", "runs", "out", "balls", "fours", "sixes")
    for key, previous in old["batches"].items():
        current = state["batches"][key]
        if current == previous:
            continue
        def baseline_rows(batch):
            return sorted(tuple(r[field] for field in fields) for r in batch["records"] if r["date"] <= through)
        def baseline_matches(batch):
            return sorted((m["player"], m["format"], m["date"]) for m in batch["matches"] if m["date"] <= through)
        if baseline_rows(previous) != baseline_rows(current) or baseline_matches(previous) != baseline_matches(current):
            raise ValueError(f"{key}: correction affects the {through} career baseline; review the baseline before publishing")

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--backfill",action="store_true")
    parser.add_argument("--zip",type=Path,action="append",help="Local Cricsheet archive")
    parser.add_argument("--output",type=Path,default=TARGET,help="Write a separate candidate without database publication")
    args=parser.parse_args()
    old=json.loads(TARGET.read_text(encoding="utf-8"))
    last_full = old.get("backfilledAt")
    now = datetime.now(timezone.utc)
    full = args.backfill or not last_full or (now-datetime.fromisoformat(last_full)).days >= 28
    names=["india_male_json.zip","ipl_json.zip"] if full else ["recently_added_30_male_json.zip"]
    blobs=(p.read_bytes() for p in args.zip) if args.zip else (download(n) for n in names)
    state=merge(old,blobs)
    if args.output.resolve() == TARGET:
        check_baseline_revisions(old, state, json.loads(BASELINE.read_text(encoding="utf-8"))["through"])
    state["backfilledAt"] = now.isoformat(timespec="seconds") if full and not args.zip else last_full
    if args.output.resolve() == TARGET and state["batches"] == old.get("batches",{}) and state["backfilledAt"] == last_full:
        LOG.info("No source changes")
        return
    state["updated"]=datetime.now(timezone.utc).isoformat(timespec="seconds")
    args.output.parent.mkdir(parents=True, exist_ok=True)
    tmp=args.output.with_suffix(".tmp")
    tmp.write_text(json.dumps(state,ensure_ascii=False,sort_keys=True),encoding="utf-8")
    if args.output.resolve() == TARGET and os.getenv("DATABASE_URL"):
        from .database import publish
        publish(state)
    tmp.replace(args.output)
    LOG.info("Wrote %d player innings to %s", len(state["records"]), args.output)

if __name__=="__main__":
    logging.basicConfig(level=logging.INFO)
    main()

