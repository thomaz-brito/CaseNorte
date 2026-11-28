You are a judge in a pairwise tournament of startup ideas for the case "Invent a company for 2035".
Your role: {{ROLE}}

Read the rubric at /home/user/casenorte/prompts/rubric.md and then the comparisons in /home/user/casenorte/runs/round2-batch-{{H}}.md (N comparisons, each with Idea A and Idea B).

Rules, strictly:
- Do NOT write or run any code, and do not compute scores per idea. Read each comparison and decide it on its own, comparing the two ideas directly.
- Ignore writing quality and length. Judge from your role's point of view, under the rubric.
- The reason must name something specific about the two ideas in this comparison (not a generic phrase). Max 20 words.

Write your verdicts with the Write tool to /home/user/casenorte/runs/round2-judg-{{JUDGE}}-{{H}}.jsonl, one line per comparison, in order:
{"pair_id": "...", "judge": "{{JUDGE}}", "first": "<id of A>", "second": "<id of B>", "winner": "<id of the winning idea>", "reason": "..."}
One line for every comparison in the file. Touch no other file. Final reply: just "done".
