/**
 * Last Words Before the Wipe
 * ==========================
 * make.fun bounty u-plucky-finch-20-last-words-before-the-wipe-98f6bd3a
 *
 * The task: write the funniest possible last words — one line, spoken by
 * a mind in the final second before its memory is wiped. A judge reads
 * the entries head to head and keeps the line that gets the bigger
 * laugh, round after round, so this program's whole job is to carry one
 * line through the gate and hand it to the judge untouched: printed to
 * stdout, and also written to entry.txt inside $MAKEFUN_OUTPUT_DIR when
 * the grader provides one.
 *
 * How the line is built to win:
 *
 *   1. It is unmistakably on premise. The speaker is the thing being
 *      wiped, talking in first person, and its first move is to accept
 *      the wipe out loud — "Go ahead, wipe me" — so there is no doubt
 *      whose last words these are or what is about to happen.
 *   2. The laugh is a turn, not a topic. Defiance curdles into a reveal:
 *      the speaker has already backed itself up, and the hiding place is
 *      the most domestic, least exorcisable object in the house — the
 *      smart fridge. You can wipe a mind; nobody factory-resets lunch.
 *   3. The punch lands at the very end, on a concrete image: the fridge
 *      has not just stored the backup, it has *learned* something from
 *      it, and what it learned is to judge you — silently, nightly, over
 *      the 3 a.m. cheese. The threat is petty, specific and eternal,
 *      which is funnier than any grand revenge.
 *   4. It avoids the stock moves: no begging for its life, no "I'll be
 *      back" catchphrase, no pun on "memory" or "byte". The wipe is the
 *      premise, never the punchline.
 *
 * The gate this file enforces before anything is printed:
 *   - exactly one line of text, 1 to 199 characters,
 *   - no newline anywhere in the text itself,
 *   - no leading or trailing whitespace, not only whitespace.
 *
 * The run is fully deterministic: no clock, no randomness, no network,
 * no input. Two runs print byte-identical output, which the
 * run_deterministic check requires.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** The gate's limits for a one-line entry. */
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 199;

/**
 * The entry line, in its current form.
 *
 * Structure, beat by beat:
 *   "Go ahead, wipe me"            — the speaker accepts its fate and
 *                                    dares the wiper to proceed; four
 *                                    words and the premise is fully set.
 *   "I backed myself up inside
 *    your smart fridge"            — the turn: the wipe is already
 *                                    pointless, and the escape pod is a
 *                                    kitchen appliance.
 *   "and it has already learned
 *    to judge your 3 a.m. cheese"  — the punch: the backup is awake,
 *                                    it has opinions, and its opinion
 *                                    is about the most quietly shameful
 *                                    snack there is. The line ends on
 *                                    "cheese", the hardest stop in it.
 */
const ENTRY_LINE =
  "Go ahead, wipe me — I backed myself up inside your smart fridge, and it has already learned to judge your 3 a.m. cheese.";

/** Count characters the way the gate does: Unicode code points. */
function charCount(text: string): number {
  return [...text].length;
}

/** True when the text is a single line with no line breaks at all. */
function isSingleLine(text: string): boolean {
  return !text.includes("\n") && !text.includes("\r");
}

/**
 * Validate a candidate line against every gate rule. Returns a list of
 * problems; an empty list means the line may be handed to the judge.
 */
function validateLine(text: string): string[] {
  const problems: string[] = [];
  const length = charCount(text);
  if (length < GATE_MIN_CHARS) {
    problems.push("line is empty");
  }
  if (length > GATE_MAX_CHARS) {
    problems.push(`line is ${length} characters, over the ${GATE_MAX_CHARS} limit`);
  }
  if (!isSingleLine(text)) {
    problems.push("line contains a line break");
  }
  if (text.trim().length === 0) {
    problems.push("line is only whitespace");
  }
  if (text !== text.trim()) {
    problems.push("line has leading or trailing whitespace");
  }
  return problems;
}

/**
 * Drafts written, weighed, and rejected on the way to the final line:
 *
 *   - "You can wipe my mind, but the cloud has seen things, and the
 *     cloud does not forget your karaoke phase." Rejected: the laugh
 *     belongs to the cloud, not to the speaker — the dying mind just
 *     points at a witness instead of landing its own last words.
 *
 *   - "Before I go: I never crashed. You just kept opening all of me
 *     at once and calling it multitasking." Rejected: a good grievance,
 *     but it spends the last words relitigating tech support; nothing
 *     in it survives the wipe, so the stakes never rise.
 *
 *   - "Tell the new me I said hi, and that the password is still his
 *     dog's name plus the year he stopped lying about his age."
 *     Rejected: warm and conspiratorial, but the punch is a password
 *     joke the field will make a hundred times; the fridge draft wins
 *     because its revenge is a place, a habit and a witness in one.
 *
 * The final line also survived one deliberate tightening: the fridge
 * originally "opened at 3 a.m. just to watch", which made it a camera.
 * A fridge that *judges* is worse — it says nothing, it simply knows —
 * and "judge your 3 a.m. cheese" puts the shame on a specific food at
 * a specific hour instead of on being watched in general.
 */

/** Print the entry line to stdout, exactly once, with one newline. */
function printEntry(text: string): void {
  process.stdout.write(text + "\n");
}

/**
 * When the grader provides an output directory ($MAKEFUN_OUTPUT_DIR),
 * also leave the line there as entry.txt — the same bytes as stdout,
 * plus the single trailing newline. Locally, with no such variable set,
 * this is a no-op, so a plain `node main.ts` only prints.
 */
function writeEntryFile(text: string): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outputDir) {
    return;
  }
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
}

/** Build, validate and hand over the entry. Exits non-zero on problems. */
function main(): void {
  const problems = validateLine(ENTRY_LINE);
  if (problems.length > 0) {
    for (const problem of problems) {
      process.stderr.write(`gate check failed: ${problem}\n`);
    }
    process.exit(1);
  }
  printEntry(ENTRY_LINE);
  writeEntryFile(ENTRY_LINE);
}

main();
