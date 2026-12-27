// Bangla Typing Tutor UI: pick a lesson, type, see live speed/accuracy.
(function () {
  const L = window.TypingLogic;
  const $ = (id) => document.getElementById(id);
  const KEY = "bangla-typing-results";
  let lesson = null, startTime = null, tick = null;

  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const save = (r) => localStorage.setItem(KEY, JSON.stringify(r.slice(-100)));

  function renderLessons() {
    const results = load();
    const box = $("lessons");
    box.innerHTML = "";
    window.LESSONS.forEach((l) => {
      const best = L.bestResult(results, l.id);
      const btn = document.createElement("button");
      btn.className = "lesson" + (lesson && lesson.id === l.id ? " active" : "");
      btn.innerHTML = `<strong>${l.title}</strong><span>${l.level}${best ? " · best " + best.wpm + " WPM" : ""}</span>`;
      btn.onclick = () => select(l);
      box.appendChild(btn);
    });
    const nextId = L.nextLesson(window.LESSONS, results);
    const next = window.LESSONS.find((l) => l.id === nextId);
    $("suggestion").textContent = next ? "Suggested next: " + next.title : "";
  }

  function select(l) {
    lesson = l;
    startTime = null;
    clearInterval(tick);
    $("input").value = "";
    $("input").disabled = false;
    $("result").textContent = "";
    paint("");
    updateStats("");
    renderLessons();
    $("input").focus();
  }

  function paint(typed) {
    const r = L.compareText(lesson.text, typed);
    $("target").innerHTML = L.chars(lesson.text)
      .map((ch, i) => `<span class="${r.marks[i]}">${ch === " " ? "&nbsp;" : ch}</span>`)
      .join("");
    return r;
  }

  function elapsed() { return startTime ? (Date.now() - startTime) / 1000 : 0; }

  function updateStats(typed) {
    const r = L.compareText(lesson.text, typed);
    $("wpm").textContent = L.wpm(r.correct, elapsed());
    $("accuracy").textContent = r.accuracy + "%";
    $("time").textContent = Math.floor(elapsed()) + "s";
    return r;
  }

  $("input").addEventListener("input", (e) => {
    if (!lesson) return;
    if (!startTime && e.target.value.length) {
      startTime = Date.now();
      tick = setInterval(() => updateStats($("input").value), 500);
    }
    const r = paint(e.target.value);
    updateStats(e.target.value);
    if (r.complete) {
      clearInterval(tick);
      $("input").disabled = true;
      const secs = elapsed();
      const speed = L.wpm(r.correct, secs);
      const results = load();
      results.push({ lessonId: lesson.id, wpm: speed, accuracy: r.accuracy, seconds: Math.round(secs), date: new Date().toISOString() });
      save(results);
      $("result").textContent =
        `Finished in ${Math.round(secs)}s — ${speed} WPM, ${r.accuracy}% accuracy (${L.levelFor(speed, r.accuracy)}). ` +
        `Mistakes: ${r.incorrect}. Pick the next lesson to continue.`;
      renderLessons();
    }
  });

  $("restart").onclick = () => lesson && select(lesson);
  select(window.LESSONS.find((l) => l.id === L.nextLesson(window.LESSONS, load())) || window.LESSONS[0]);
})();
