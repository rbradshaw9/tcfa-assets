// node --test test/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");
const raw = read("wealth-freedom-challenge-jan-2027.ics");
const ics = raw.replace(/\r\n/g, "\n");

test("every line ends in CRLF", () => {
  assert.doesNotMatch(raw, /(^|[^\r])\n/);
});

test("five daily sessions from Mon Jan 11 2027, 17:00-18:00 UTC", () => {
  assert.match(ics, /^DTSTART:20270111T170000Z$/m);
  assert.match(ics, /^DTEND:20270111T180000Z$/m);
  assert.match(ics, /^RRULE:FREQ=DAILY;INTERVAL=1;COUNT=5$/m);
  assert.match(ics, /January 11–15\\, 2027/);
  assert.doesNotMatch(ics, /2026081|August|aug-2026/);
});

test("has its own UID, so it does not overwrite the August event", () => {
  const uid = (text) => /^UID:(.+)$/m.exec(text)[1];
  assert.notEqual(uid(ics), uid(read("wealth-freedom-challenge-aug-2026.ics")));
});
