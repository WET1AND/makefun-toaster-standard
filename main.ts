// Candidate pool: 9 first-person toaster excuses for burnt toast (A-I).
// Scored pairwise on specificity, twist, numbers, scene, memorability, voice.
// Ranked order: A > G > H > D > C > I > E > B > F (H over cap).
// Beats in winner A: intent ("on purpose"), specific grudge (crumb tray
// untouched since 14 October), tired-of habit (one more slice at 11:40pm),
// and a back-half petty verdict ("somebody here has to hold a standard").
// A beat G on specificity (exact date + nightly time vs Sunday/April).
// A beat H on numbers and back-half punchline, though H had finer voice.
// A beat D on concrete grudge (crumb tray vs generic 400 mornings).
// Runner-up G had a nicer mirrored twist but weaker named petty detail.
// No quotation marks around the whole line; single object voice throughout.
// Cap check: Unicode code-point length via [...text].length, guarded below.
// Output contract: mkdir /output, write /output/entry.txt, log "n/CAP" + text.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 160;
const text =
  "I burned it on purpose. You blame setting 4; no crumb tray emptied since 14 October, one more slice at 11:40pm, and somebody here has to hold a standard.";
const n = [...text].length;
if (n > CAP) throw new Error(`over cap: ${n}/${CAP}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${n}/${CAP} ${text}`);
