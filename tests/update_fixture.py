"""Emit revisions from synthetic Cricsheet inputs for the site integration test."""
import json
import io
import zipfile
from pathlib import Path

from ingestion.update import merge
from tests.test_ingestion import game, packed


def chase(score, out, revision):
    raw = game()
    raw["meta"]["revision"] = revision
    raw["info"].update(
        dates=["2026-11-20"],
        outcome={"winner": "India"},
        event={"name": "World Cup", "stage": "Final"},
        player_of_match=["V Kohli"],
        venue="Synthetic ODI ground",
    )
    innings = raw["innings"][0]
    innings["target"] = {"runs": 70}
    template = innings["overs"][0]["deliveries"][0]
    balls = [dict(template, runs=dict(batter=6, extras=0, total=6)) for _ in range(score // 6)]
    if out:
        # The partner finishes the chase after Kohli's dismissal.
        balls[-1]["wickets"] = [{"player_out": "V Kohli", "kind": "caught"}]
        balls.append(dict(template, batter="Partner", non_striker="Tailender",
                          runs=dict(batter=4, extras=0, total=4)))
    innings["overs"][0]["deliveries"] = balls
    raw["innings"].insert(0, {"team": "England", "overs": []})
    return raw


if __name__ == "__main__":
    original = chase(102, False, 1)
    revision = chase(96, True, 2)
    abandoned = game()
    abandoned["info"]["dates"] = ["2026-11-22"]
    abandoned["innings"] = []
    # Keep both fixture match IDs stable across replays.
    blob = io.BytesIO()
    with zipfile.ZipFile(blob, "w") as fixture:
        fixture.writestr("124.json", json.dumps(abandoned))
    old = json.loads(Path("data/archive.json").read_text(encoding="utf-8"))
    first = merge(old, [packed(original), blob.getvalue()])
    corrected = merge(first, [packed(revision)])
    replayed = merge(corrected, [packed(revision), blob.getvalue(), packed(original)])
    assert replayed == corrected
    fixture = {}
    for title, state in (("first", first), ("corrected", corrected)):
        fixture[title] = {
            "records": [r for r in state["records"] if r["id"] == "123-2-Virat"],
            "matches": [m for m in state["matches"] if m["id"] in ("123", "124")],
        }
    print(json.dumps(fixture))
