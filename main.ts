// The Funniest Excuse for Skipping a Meeting — a make.fun bounty entry.
// Writes exactly one line, the funniest excuse for skipping a meeting,
// to /output/entry.txt. Deterministic: the same line on every run.
//
// The line: "I got stuck in the elevator with the last meeting and it won't
// let me go." (73 characters). The joke is a reversal: meetings are the
// thing that traps you, not the thing you escape — the previous meeting has
// taken you hostage in the elevator, so you physically cannot attend the
// next one. It lands on first read, sounds like something a real person
// would actually say (everyone has lived the meeting that overruns), and it
// is fresh: no sickness, no traffic, no Wi-Fi — the captor is the meeting
// itself. One clause, no throat-clearing before the punch.
//
// Candidate scoring uses the judge's brief, most important criterion first:
// (1) is an excuse for skipping a meeting, (2) funniest on first read —
// surprise that lands, (3) sounds like a real person would say it,
// (4) fresh reason and wording, (5) tight, no wasted words. Each 1-5.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  line: string;
  scores: [number, number, number, number, number];
  reason: string;
};

const CANDIDATES: Candidate[] = [
  {
    line: "I got stuck in the elevator with the last meeting and it won't let me go.",
    scores: [5, 4, 4, 5, 5],
    reason:
      "The winner. The meeting itself is the captor — a reversal of the " +
      "usual excuse, where the meeting is the thing you escape. It reads as " +
      "a real excuse (stuck, can't attend), lands on first read, and the " +
      "overrunning meeting is a pain everyone recognises. No sickness, no " +
      "traffic, no Wi-Fi: fresh in a 2,505-entry field. One clause, 73 chars.",
  },
  {
    line: "Sorry, my cat is sitting on my laptop and has, legally speaking, already attended this meeting in my place.",
    scores: [5, 4, 5, 4, 4],
    reason:
      "The 'legally speaking' twist is genuinely funny and it sounds exactly " +
      "like a real person, but cat-on-keyboard is one of the most submitted " +
      "excuse shapes — in a 2,505-entry field it is almost certainly " +
      "duplicated, and duplicates share one rate.",
  },
  {
    line: "I tried to join but my laptop autocorrected the invite into a banana bread recipe.",
    scores: [4, 5, 4, 5, 4],
    reason:
      "The banana bread detail is the freshest image in the table and the " +
      "surprise lands hard. Loses a point on C1: 'I tried to join but...' " +
      "is an explanation for failing to join, a half-step from a clean " +
      "excuse for skipping, and autocorrect jokes are a crowded lane.",
  },
  {
    line: "My horoscope said to avoid group decisions today, and I don't argue with the stars.",
    scores: [5, 3, 5, 3, 5],
    reason:
      "Sounds exactly like something a real person would say, and it is " +
      "tight. But the laugh is gentle rather than surprising, and " +
      "'blame the horoscope' is a known joke category — the wording is not " +
      "fresh enough to beat the winner.",
  },
  {
    line: "Sorry — the fire alarm went off, apologized, and now we're both too embarrassed to go back in.",
    scores: [4, 5, 3, 5, 4],
    reason:
      "An apologising fire alarm is the most original image here and the " +
      "surprise lands. Loses on C3: nobody would actually say this to a " +
      "manager, and on C1 it explains an absence from the room rather than " +
      "a skipped meeting.",
  },
  {
    line: "My Roomba has taken the cat hostage and negotiations are ongoing, so I can't make the meeting.",
    scores: [4, 5, 3, 5, 3],
    reason:
      "Hostage negotiations with a Roomba is a strong, fresh punch. But it " +
      "is two clauses doing the work of one line, and as a thing a real " +
      "person would say it reads as a written joke, not a spoken excuse.",
  },
  {
    line: "My washing machine hit its final spin cycle and I can't abandon it in this state.",
    scores: [5, 3, 5, 3, 4],
    reason:
      "Perfectly plausible as a real excuse — the appliance-parent energy is " +
      "recognisable — but the laugh is a smile, not a surprise, and " +
      "'my appliance needs me' is a well-worn excuse family.",
  },
  {
    line: "My smartwatch already congratulated me on finishing the meeting, so technically I'm done.",
    scores: [4, 4, 4, 4, 4],
    reason:
      "Solid all round: 'technically I'm done' is a nice closer and the tech " +
      "absurdity feels real. But it is a claim of completion, not an excuse " +
      "for absence, so C1 slips, and no single criterion beats the winner.",
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((a, b) => a + b, 0);
}

// Highest total wins; ties keep the earliest candidate.
const winner = CANDIDATES.reduce((best, c) =>
  total(c) > total(best) ? c : best,
);

const LINE = winner.line.trim();

// The sealed scorer only accepts 1-140 characters of non-blank UTF-8 text.
// Fail loudly here rather than shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
