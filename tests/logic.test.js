const { test } = require("node:test");
const assert = require("node:assert");
const L = require("../js/logic.js");
const LESSONS = require("../js/lessons.js");

test("compareText marks correct, incorrect and pending characters", () => {
  const r = L.compareText("আমি", "আমx");
  assert.strictEqual(r.correct, 2);
  assert.strictEqual(r.incorrect, 1);
  assert.strictEqual(r.complete, true);
  assert.strictEqual(r.accuracy, 67);
  const partial = L.compareText("বাংলাদেশ", "বাং");
  assert.strictEqual(partial.complete, false);
  assert.ok(partial.remaining > 0);
  assert.strictEqual(partial.marks[partial.marks.length - 1], "pending");
});

test("wpm uses the 5-characters-per-word standard", () => {
  assert.strictEqual(L.wpm(250, 60), 50); // 250 chars = 50 words in 1 minute
  assert.strictEqual(L.wpm(100, 0), 0);
  assert.strictEqual(L.cpm(120, 60), 120);
});

test("levelFor combines speed and accuracy", () => {
  assert.strictEqual(L.levelFor(45, 97), "Expert");
  assert.strictEqual(L.levelFor(45, 80), "Beginner"); // fast but sloppy
  assert.strictEqual(L.levelFor(3, 100), "Keep practicing");
});

test("nextLesson suggests unfinished lessons first, then the weakest", () => {
  assert.strictEqual(L.nextLesson(LESSONS, []), LESSONS[0].id);
  const allDone = LESSONS.map((l, i) => ({ lessonId: l.id, wpm: 10 + i }));
  assert.strictEqual(L.nextLesson(LESSONS, allDone), LESSONS[0].id);
});

test("bestResult returns the fastest attempt for a lesson", () => {
  const results = [
    { lessonId: "a", wpm: 12 }, { lessonId: "a", wpm: 20 }, { lessonId: "b", wpm: 30 },
  ];
  assert.strictEqual(L.bestResult(results, "a").wpm, 20);
  assert.strictEqual(L.bestResult(results, "zzz"), null);
});

test("lessons are well-formed", () => {
  assert.ok(LESSONS.length >= 8);
  for (const l of LESSONS) assert.ok(l.id && l.level && l.title && l.text.length > 10);
});
