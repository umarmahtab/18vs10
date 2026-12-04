import os
import psycopg
from psycopg.types.json import Jsonb

def publish(state):
    with psycopg.connect(os.environ["DATABASE_URL"]) as conn:
        conn.execute("select pg_advisory_xact_lock(10182026)")
        for key, batch in state["batches"].items():
            current=conn.execute("select revision,source_hash from cricket.matches where id=%s",(key,)).fetchone()
            if current:
                if current[0]>batch["revision"]: raise ValueError(f"Stale export for {key}")
                if current[1]==batch["hash"]: continue
                if current[0]==batch["revision"]: raise ValueError(f"Revision conflict for {key}")
            first=batch["matches"][0]
            conn.execute("""insert into cricket.matches (id,format,start_date,revision,source_hash)
                values (%s,%s,%s,%s,%s) on conflict (id) do update set
                format=excluded.format,start_date=excluded.start_date,revision=excluded.revision,source_hash=excluded.source_hash""",
                (key,first["format"],first["date"],batch["revision"],batch["hash"]))
            conn.execute("delete from cricket.innings where match_id=%s",(key,))
            conn.execute("delete from cricket.appearances where match_id=%s",(key,))
            for m in batch["matches"]: conn.execute("insert into cricket.appearances values (%s,%s)",(key,m["player"]))
            for r in batch["records"]:
                conn.execute("insert into cricket.innings values (%s,%s,%s,%s,%s,%s,%s,%s)",(r["id"],key,r["player"],r["innings"],r["runs"],r["balls"],r["out"],Jsonb(r)))
        conn.execute("insert into cricket.ingestion_runs(updated,record_count) values (%s,%s) on conflict do nothing",(state["updated"],len(state["records"])))

