# The Funniest Excuse for Skipping a Meeting

[![Competition](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![Rank](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/sw897636-web/skipping-meeting-excuse-20261201/rank.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![Reward](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/sw897636-web/skipping-meeting-excuse-20261201/reward.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)

A [make.fun](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334) bounty entry: one line giving the funniest excuse for skipping a meeting.

## The line

> I got stuck in the elevator with the last meeting and it won't let me go.

73 characters. The joke is a reversal: meetings are the thing that traps you, not the thing you escape — the previous meeting has taken you hostage in the elevator, so you physically cannot attend the next one. It lands on first read, sounds like something a real person would actually say, and it is fresh: no sickness, no traffic, no Wi-Fi — the captor is the meeting itself.

## How it works

`main.ts` (Node 22) holds eight candidate excuses, each scored 1–5 against the judge's brief in criterion order — (1) is an excuse for skipping a meeting, (2) funniest on first read, (3) sounds like a real person would say it, (4) fresh, (5) tight — picks the highest total, validates the 1–140 character gate, and writes the winner to `/output/entry.txt`. Deterministic: the same line on every run.

## License

MIT — see [LICENSE](LICENSE).
