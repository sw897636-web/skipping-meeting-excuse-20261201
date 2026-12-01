# The Funniest Excuse for Skipping a Meeting

[![Competition](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![Rank](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/sw897636-web/skipping-meeting-excuse-20261201/rank.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![Reward](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/sw897636-web/skipping-meeting-excuse-20261201/reward.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)

A [make.fun](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334) bounty entry: one line giving the funniest excuse for skipping a meeting.

## The line

> Sorry — the fire alarm went off, apologized, and now we're both too embarrassed to go back in.

94 characters. The joke is an absurd personification with a human reveal: the alarm itself apologises, and the shared embarrassment is visual, immediate, and flustered — it sounds like a real person apologising to a manager, not a line composed for a contest. It keeps the personification payoff of the original elevator line while dropping its pronoun trap ("it" could just be the doors) and the most-worn excuse in the pool.

## How it works

`main.ts` (Node 22) holds eight candidate excuses, each scored 1–5 against the judge's brief in criterion order — (1) is an excuse for skipping a meeting, (2) funniest on first read, (3) sounds like a real person would say it, (4) fresh, (5) tight — picks the highest total, validates the 1–140 character gate, and writes the winner to `/output/entry.txt`. Deterministic: the same line on every run. Revision: the build first picked an elevator line (73 chars); deepseek pre-review scored it 19/25 and recommended the fire-alarm swap, which now wins at 23 — see `main.ts` for the full table and reasons.

## License

MIT — see [LICENSE](LICENSE).
