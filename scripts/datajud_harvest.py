"""Harvest process metadata from the CNJ DataJud public API for the PayLaw time-to-judgment index.

The public cluster is often overloaded (search queue full), so every request is retried with backoff and
the harvest resumes from where it stopped. Output: data/datajud/<court>__<subject>.jsonl (one hit per line).
Usage: python scripts/datajud_harvest.py --minutes 110 --per-combo 1500
"""
import argparse, json, os, sys, time, urllib.request, urllib.error

# Public key published by CNJ on the DataJud wiki (not a secret).
KEY = "APIKey cDZHYzlZa0JadVREZDJCendQbXY6SkJlTzNjLV9TRENyQk1RdnFKZGRQdw=="
BASE = "https://api-publica.datajud.cnj.jus.br/api_publica_{}/_search"
COURTS = ["tjrj", "tjmg", "tjpr", "tjba", "tjdft", "tjsp"]
SUBJECTS = ["Transporte Aéreo", "Contratos Bancários", "Telefonia"]
OUT = os.path.join(os.path.dirname(__file__), "..", "data", "datajud")


def post(court, body, timeout=90):
    req = urllib.request.Request(BASE.format(court), data=json.dumps(body).encode(),
                                 headers={"Authorization": KEY, "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read())


def harvest(court, subject, target, deadline, log):
    slug = subject.lower().replace(" ", "-").replace("é", "e").replace("á", "a")
    path = os.path.join(OUT, f"{court}__{slug}.jsonl")
    state = path + ".state"
    have = sum(1 for _ in open(path)) if os.path.exists(path) else 0
    after = json.load(open(state)) if os.path.exists(state) else None
    wait = 20
    while have < target and time.time() < deadline:
        body = {"size": 100, "query": {"bool": {"must": [
                    {"match_phrase": {"assuntos.nome": subject}},
                    {"range": {"dataAjuizamento": {"gte": "2021-01-01"}}}]}},
                "sort": [{"@timestamp": {"order": "asc"}}]}
        if after:
            body["search_after"] = after
        try:
            d = post(court, body)
        except (urllib.error.URLError, TimeoutError, OSError) as e:
            log(f"{court}/{subject}: {type(e).__name__}; retry in {wait}s")
            time.sleep(wait); wait = min(wait * 2, 300); continue
        if "hits" not in d:
            log(f"{court}/{subject}: cluster busy; retry in {wait}s")
            time.sleep(wait); wait = min(wait * 2, 300); continue
        hits = d["hits"]["hits"]
        if not hits:
            log(f"{court}/{subject}: done, {have}")
            return have
        with open(path, "a") as f:
            for h in hits:
                f.write(json.dumps(h["_source"], ensure_ascii=False) + "\n")
        have += len(hits)
        after = hits[-1]["sort"]
        json.dump(after, open(state, "w"))
        wait = 20
        log(f"{court}/{subject}: {have}")
        time.sleep(1)
    return have


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--minutes", type=float, default=110)
    ap.add_argument("--per-combo", type=int, default=1500)
    a = ap.parse_args()
    os.makedirs(OUT, exist_ok=True)
    deadline = time.time() + a.minutes * 60
    log = lambda m: print(time.strftime("%H:%M:%S"), m, flush=True)
    for court in COURTS:
        for subject in SUBJECTS:
            if time.time() > deadline:
                break
            harvest(court, subject, a.per_combo, deadline, log)


if __name__ == "__main__":
    sys.exit(main())
