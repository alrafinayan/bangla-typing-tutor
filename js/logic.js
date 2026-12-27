// Core typing logic for Bangla Typing Tutor (pure functions, unit-tested).
// Note: Bangla text is compared by Unicode code points via Array.from,
// so conjuncts/vowel signs are handled consistently for scoring.
(function (root) {
  function chars(text) { return Array.from(text || ""); }

  // Compare typed text against the target, character by character.
  function compareText(target, typed) {
    const t = chars(target), y = chars(typed);
    let correct = 0, incorrect = 0;
    const marks = t.map((ch, i) => {
      if (i >= y.length) return "pending";
      if (y[i] === ch) { correct++; return "correct"; }
      incorrect++;
      return "incorrect";
    });
    const typedCount = Math.min(y.length, t.length);
    return {
      marks, correct, incorrect,
      typed: typedCount,
      remaining: t.length - typedCount,
      complete: typedCount >= t.length,
      accuracy: typedCount ? Math.round((correct / typedCount) * 100) : 100,
    };
  }

  // Words per minute: standard typing-test definition (5 chars = 1 word).
  function wpm(correctChars, elapsedSeconds) {
    if (!elapsedSeconds || elapsedSeconds <= 0) return 0;
    return Math.round((correctChars / 5) / (elapsedSeconds / 60));
  }

  function cpm(typedChars, elapsedSeconds) {
    if (!elapsedSeconds || elapsedSeconds <= 0) return 0;
    return Math.round(typedChars / (elapsedSeconds / 60));
  }

  function levelFor(wpmValue, accuracy) {
    if (wpmValue >= 40 && accuracy >= 95) return "Expert";
    if (wpmValue >= 25 && accuracy >= 90) return "Advanced";
    if (wpmValue >= 15 && accuracy >= 85) return "Intermediate";
    if (wpmValue >= 8) return "Beginner";
    return "Keep practicing";
  }

  // Recommend the next lesson: first not completed, else the weakest score.
  function nextLesson(lessons, results) {
    const done = new Set(results.map((r) => r.lessonId));
    const fresh = lessons.find((l) => !done.has(l.id));
    if (fresh) return fresh.id;
    let weakest = null;
    for (const r of results) {
      if (!weakest || r.wpm < weakest.wpm) weakest = r;
    }
    return weakest ? weakest.lessonId : (lessons[0] && lessons[0].id);
  }

  function bestResult(results, lessonId) {
    const mine = results.filter((r) => r.lessonId === lessonId);
    if (!mine.length) return null;
    return mine.reduce((a, b) => (b.wpm > a.wpm ? b : a));
  }

  const api = { chars, compareText, wpm, cpm, levelFor, nextLesson, bestResult };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.TypingLogic = api;
})(typeof window !== "undefined" ? window : globalThis);
