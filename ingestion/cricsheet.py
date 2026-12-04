from collections import defaultdict
from .models import Innings

PLAYERS = {"SR Tendulkar": "Sachin", "V Kohli": "Virat"}

def normalize(match_id, raw):
    info = raw["info"]
    if info["gender"] != "male":
        return [], []
    event = info.get("event", {})
    fmt = "IPL" if event.get("name") == "Indian Premier League" else info["match_type"]
    if fmt == "T20" and info.get("team_type") == "international":
        fmt = "T20I"
    if fmt not in {"Test", "ODI", "T20I", "IPL"}:
        return [], []
    teams = info["players"]
    appearances = {name:team for team,names in teams.items() for name in names if name in PLAYERS}
    if not appearances:
        return [], []
    # Reviews and powerplay boundaries do not enter the batting totals.
    missing = info.get("missing", [])
    if any(not (isinstance(item, dict) and set(item) <= {"powerplays", "reviews"}
                or isinstance(item, str) and item in {"powerplays", "reviews"})
           for item in missing):
        raise ValueError(f"{match_id}: review declared missing data before importing")
    date = info["dates"][0]
    source = "https://cricsheet.org/downloads/" + ("ipl_json.zip" if fmt == "IPL" else "india_male_json.zip")
    rows = []
    matches = [dict(id=match_id, date=date, format=fmt, player=PLAYERS[p]) for p in appearances]
    innings = raw["innings"]
    if not innings and info.get("outcome", {}).get("result") != "no result":
        raise ValueError(f"{match_id}: missing innings")
    for number, inn in enumerate(innings, 1):
        if inn.get("super_over"): continue
        team = inn["team"]
        batting = defaultdict(lambda: dict(runs=0, balls=0, fours=0, sixes=0, dismissal=None))
        order = {}
        penalties = inn.get("penalty_runs", {})
        total = penalties.get("pre", 0) + penalties.get("post", 0)
        for over in inn["overs"]:
            for ball in over["deliveries"]:
                name = ball["batter"]
                for p in (name, ball["non_striker"]):
                    if p not in order: order[p] = len(order) + 1
                    batting[p]
                score = ball["runs"]
                total += score["total"]
                bat = batting[name]
                bat["runs"] += score["batter"]
                bat["balls"] += int("wides" not in ball.get("extras", {}))
                if not ball.get("non_boundary") and not score.get("non_boundary") and score["batter"] in (4, 6):
                    bat["fours" if score["batter"] == 4 else "sixes"] += 1
                for wicket in ball.get("wickets", []):
                    batting[wicket["player_out"]]["dismissal"] = wicket["kind"]
        for p, bat in batting.items():
            if p not in appearances: continue
            outcome = info["outcome"]
            result = ("Won" if outcome["winner"] == team else "Lost") if "winner" in outcome else {"tie":"Tied","draw":"Drawn","no result":"No result"}.get(outcome.get("result"))
            teammates = [b for name, b in batting.items() if name != p]
            rows.append(Innings(id=f"{match_id}-{number}-{PLAYERS[p]}", player=PLAYERS[p], format=fmt, date=date, source=source,
                peerRuns=sum(b["runs"] for b in teammates), peerBalls=sum(b["balls"] for b in teammates),
                peerOuts=sum(b["dismissal"] not in (None, "retired hurt", "absent hurt") for b in teammates),
                target=inn.get("target", {}).get("runs"), award=p in info.get("player_of_match", []),
                # Opening partners cannot be reliably ordered from strike alone.
                position=order.get(p) if order.get(p,0)>2 else None, innings=number, teamRuns=total,
                opposition=next(t for t in info["teams"] if t!=team), venue=info["venue"],
                location="Neutral" if info.get("neutral_venue") else None, competition=event.get("name"),
                stage=event.get("stage"), result=result, out=bat["dismissal"] not in (None,"retired hurt","absent hurt"), **bat).model_dump(mode="json"))
    return matches, rows

