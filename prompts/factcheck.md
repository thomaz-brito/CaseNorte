Fact-check task. Read /home/user/casenorte/runs/round2-factcheck-{{K}}.md: 4 startup ideas for 2035 (Brazil-first), each with two critics' objections.

For each idea, use WebSearch (and WebFetch on primary sources when possible), about 3-6 searches per idea:
1. Identify the 1-3 factual premises the idea depends on (laws, dates, mechanisms, market facts) and check them.
2. Check whether the critics' objections hold (e.g. "incumbents already do this", "no mechanism allows X").
3. Note who already works on this problem today (companies, regulators), if anyone.

Write with the Write tool to /home/user/casenorte/data/factcheck/round2-{{K}}.jsonl, one line per idea:
{"id": "...", "premises": "ok" | "partly" | "wrong", "objections": "hold" | "partly" | "fail", "existing": "who already does it, short", "note": "max 40 words: what is wrong or right, and the one fix that would make it stand", "sources": ["url", ...]}
Do not write code. Touch no other file. Final reply: "done".
