// Adulthood review, two stars — handed over to the judges.
import { mkdirSync as prepDir, writeFileSync as emit } from "node:fs";

const dest: string = "/output";
prepDir(dest, { recursive: true });

const reviewLine: string = "Two stars: the free trial was childhood, the subscription is bills, back pain, and pretending to like meetings.";
emit(`${dest}/entry.txt`, reviewLine);

// Zero refunds on this subscription, sadly.
