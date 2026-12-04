import io
import json
import unittest
import zipfile
from ingestion.cricsheet import normalize
from ingestion.update import check_baseline_revisions, merge

def game():
    ball={"batter":"V Kohli","non_striker":"Partner","bowler":"Bowler","runs":{"batter":4,"extras":0,"total":4}}
    return {"meta":{"revision":1},"info":{"dates":["2025-02-01"],"gender":"male","players":{"India":["V Kohli","Partner"],"England":["Bowler"]},"teams":["India","England"],"match_type":"ODI","venue":"Fixture","outcome":{"result":"no result"}},"innings":[{"team":"India","overs":[{"deliveries":[ball]}]}]}

def packed(raw):
    f=io.BytesIO()
    with zipfile.ZipFile(f,"w") as z:z.writestr("123.json",json.dumps(raw))
    return f.getvalue()

class CricketTests(unittest.TestCase):
    def test_not_out_and_wides(self):
        g=game()
        g["innings"][0]["overs"][0]["deliveries"].append(dict(batter="V Kohli",non_striker="Partner",bowler="Bowler",runs=dict(batter=0,extras=1,total=1),extras=dict(wides=1)))
        _,rows=normalize("123",g)
        self.assertEqual((4,1,False,5),(rows[0]["runs"],rows[0]["balls"],rows[0]["out"],rows[0]["teamRuns"]))
    def test_dnb_and_superover(self):
        g=game()
        g["innings"][0]["super_over"]=True
        matches,rows=normalize("123",g)
        self.assertEqual(len(matches),1)
        self.assertFalse(rows)
    def test_retirements(self):
        for kind,out in (("retired hurt",False),("retired out",True)):
            g=game()
            g["innings"][0]["overs"][0]["deliveries"][0]["wickets"]=[{"player_out":"V Kohli","kind":kind}]
            self.assertEqual(normalize("123",g)[1][0]["out"],out)
    def test_idempotent_correction(self):
        g=game()
        state=merge({},[packed(g)])
        self.assertEqual(state,merge(state,[packed(g)]))
        g["innings"][0]["overs"][0]["deliveries"][0]["runs"]={"batter":1,"extras":0,"total":1}
        with self.assertRaises(ValueError):merge(state,[packed(g)])
        g["meta"]["revision"]=2
        self.assertEqual(merge(state,[packed(g)])["records"][0]["runs"],1)
    def test_abandoned(self):
        g=game()
        g["innings"]=[]
        self.assertEqual(len(normalize("123",g)[0]),1)

    def test_correction_requiring_baseline_review(self):
        g = game()
        old = merge({}, [packed(g)])
        g["meta"]["revision"] = 2
        g["innings"][0]["overs"][0]["deliveries"][0]["runs"] = dict(batter=6, extras=0, total=6)
        corrected = merge(old, [packed(g)])
        with self.assertRaisesRegex(ValueError, "career baseline"):
            check_baseline_revisions(old, corrected, "2026-11-15")
        check_baseline_revisions(old, corrected, "2024-12-31")

