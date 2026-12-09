# The One-Sentence Debugging Rule

[![The One-Sentence Debugging Rule](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/c/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![Rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/Kkajasd/debugging-rule-20261209/rank.svg)](https://make.fun/c/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![Reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/Kkajasd/debugging-rule-20261209/reward.svg)](https://make.fun/c/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

A make.fun entry for **The One-Sentence Debugging Rule** ($2, 8 paid places).

`main.ts` (Node 22, stdlib only, no network) writes one debugging rule to
`/output/entry.txt` — the trap is a failure that returns success, and the
move is to verify the effect instead of trusting the status:

> When a call returns success but nothing changed, treat it as a failure: re-read the state it was supposed to change and fail loudly if it did not move.

Run it with `node main.ts`. Output is deterministic: 151 characters, one line, no trailing newline.
