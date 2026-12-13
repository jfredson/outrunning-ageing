# The spending record: what Outrunning Ageing spends, and the go it was spent under

*Started 2026-12-13, for the first paid run of the check for missed stories. The workspace rule
(`~/Code/CLAUDE.md`, "Anthropic API credits: the monthly $200"; `timeassembler/docs/session-routing.md`,
rule 3): spend out of pocket always needs John's go first, with an estimate and a ceiling; a job paid
from the monthly Anthropic credits needs his go only above about $50, and is recorded here either way.
Before this file the project recorded no spend: the weekly reading and the weekly sweep run in
sessions on the plan.*

## Standing jobs

None. The check for missed stories (`scripts/miss_check_gemini.py`) was written to run once a month,
but it is not scheduled. John's go of 2026-12-13 covered the first run, with a ceiling of $5 a month;
whether it repeats is his decision.

## Runs

| Date | What | Vendor | Cost | Go | Source |
|---|---|---|---|---|---|
| 2026-12-13 | First check for missed stories, window 2026-10-12 to 2026-12-13, one call to `gemini-3.1-pro-preview` with search on | Google (out of pocket) | about $0.16 | John, 2026-12-13: under $1 for the run, ceiling $5 a month ("Agree to all 8"; the decision is in the TimeAssembler worklog, entry `29bff43b`) | `docs/readings/miss-checks/2026-12-13-gemini-3-1-pro-preview.md` |

**How the cost was worked out (2026-12-13).** The reply reported 10,834 tokens in, 1,095 out and
10,820 of thinking. Google's price page (https://ai.google.dev/gemini-api/docs/pricing, read
2026-12-13) gives $2.00 per million tokens in and $12.00 per million out, with thinking counted as
output, for prompts under 200,000 tokens. That is $0.022 in and $0.143 out, $0.16 in all. The reply
marked 6,648 of the tokens in as cached, which the page prices at $0.20 per million; if Google bills
them that way the total is one cent less. Searches are free up to 5,000 a month. The reply did not say
how many searches the model made (see the fault noted in
`docs/readings/miss-checks/2026-12-13-sorted.md`), so the figure is worked out from the token counts
and is not read from Google's bill. John can see the bill on Google's billing page.

**The estimate before the run.** About $0.20 to $0.35, and no more than about $0.80 on the
assumption that the model's answer and thinking together stop at 65,536 tokens, its usual limit. The run came in under the estimate.
