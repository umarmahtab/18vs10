"""Import Tendulkar's ODI batting lines from the licensed Zenodo research release."""
import argparse
import csv
import hashlib
import io
import json
from collections import defaultdict
from pathlib import Path
from zipfile import ZipFile

from .models import Innings

SOURCE = "https://doi.org/10.5281/zenodo.11581222"
CSV_NAME = "ODI_data_cleaned_merged_renorm_Runs_with_team_match_num_with_player_designation.csv"
RELEASE_MD5 = "32c3ff3e9e85a5ec10f248e9dd2c9edd"
CORRECTIONS = Path(__file__).resolve().parents[1] / "data/sadekar-odi-corrections.json"


def team_key(name):
    return "".join(name.lower().split())


def integer(value):
    number = float(value)
    if not number.is_integer() or number < 0:
        raise ValueError(f"Invalid tally: {value!r}")
    return int(number)


def load(path):
    if hashlib.md5(path.read_bytes(), usedforsecurity=False).hexdigest() != RELEASE_MD5:
        raise ValueError("Expected the pinned Zenodo 1.0.0 archive")
    matches = defaultdict(dict)
    batting = []
    with ZipFile(path) as archive:
        member, = [name for name in archive.namelist() if name.rsplit("/", 1)[-1] == CSV_NAME]
        with io.TextIOWrapper(archive.open(member), encoding="utf-8-sig") as file:
            for row in csv.DictReader(file):
                matches[row["Match_ID"]][row["Team"]] = row["Runs"]
                if row["Team"] == "India" and row["player_name"] == "Sachin Tendulkar" and row["bat_run"]:
                    batting.append(row)

    result = []
    corrections = json.loads(CORRECTIONS.read_text(encoding="utf-8"))
    names = ("Australia", "Bangladesh", "England", "Ireland", "Kenya", "Netherlands",
             "New Zealand", "Pakistan", "South Africa", "Sri Lanka", "United Arab Emirates",
             "West Indies", "Zimbabwe", "Bermuda", "Namibia", "Scotland", "Canada")
    team_names = {team_key(name): name for name in names}
    for row in batting:
        match = row["Match_ID"]
        opposition, = matches[match].keys() - {"India"}
        winner = team_key(row["Winner"])
        outcome = {"india": "Won", "tie": "Tied", team_key(opposition): "Lost"}[winner]
        outcome, result_source = corrections.get(match, (outcome, None))
        innings = {"First": 1, "Second": 2}[row["Batting_Order"]]
        # Historical rain rules and revised targets need the original match card.
        dismissal = team_key(row["bat_wicket"])
        result.append(Innings(
            id=f"sadekar-odi-{match}-Sachin",
            date=row["Match_Date"], player="Sachin", format="ODI", source=SOURCE,
            opposition=team_names[team_key(opposition)], venue=row["Venue"], location=None,
            runs=integer(row["bat_run"]), balls=integer(row["bat_balls"]),
            fours=integer(row["bat_fours"]), sixes=integer(row["bat_sixes"]),
            out=dismissal not in {"notout", "retiredhurt", "retirednotout"},
            result=outcome, resultSource=result_source, innings=innings, position=integer(row["bat_pos"]),
            teamRuns=integer(row["Runs"]),
        ).model_dump(mode="json", exclude_unset=True))
    if len(result) != 436 or len({row["date"] for row in result}) != len(result):
        raise ValueError("Unexpected Tendulkar ODI population")
    return sorted(result, key=lambda row: row["date"])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path)
    parser.add_argument("output", type=Path)
    arguments = parser.parse_args()
    records = load(arguments.input)
    with arguments.output.open("x", encoding="utf-8") as file:
        file.write(json.dumps(records, ensure_ascii=False, indent=2) + "\n")
