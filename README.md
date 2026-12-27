# Bangla Typing Tutor ⌨️

A Bangla typing practice web app with graded lessons, live speed and accuracy tracking, and per-character mistake highlighting. Useful for students, office workers and anyone preparing for typing tests in Bangladesh.

**Live demo:** https://alrafinayan.github.io/bangla-typing-tutor/

## Features

- **8 graded lessons** (`js/lessons.js`) — Beginner home-row and simple words, Intermediate proverbs and paragraphs, Advanced literature and office text.
- **Live feedback** — every character turns green (correct) or red (mistake) as you type; WPM, accuracy and elapsed time update in real time.
- **Standard scoring** — WPM uses the typing-test standard of 5 characters = 1 word, counting only correct characters; accuracy is correct ÷ typed.
- **Progress memory** — results are saved in `localStorage`; each lesson shows your best WPM, and the app suggests the next unfinished lesson (or your weakest one to retry).
- **Keyboard agnostic** — works with Avro Phonetic, Bijoy, or any Bangla input method, since it compares the produced Unicode text.
- **No dependencies** — plain HTML/CSS/JavaScript.

## How to run

Open `index.html` in any browser, or serve the folder:

```bash
npx serve .
```

## Project structure

```
index.html        Page markup
css/style.css     Styling
js/lessons.js     Lesson texts (data only)
js/logic.js       Pure scoring logic (compare, WPM, levels) — unit tested
js/app.js         UI wiring, timer, localStorage
tests/            node:test suite
```

## Tests

```bash
node --test
```

Covers character comparison (including Bangla code points), WPM/CPM calculation, level grading, next-lesson recommendation and best-result lookup.

## Author

Al Rafi Nayan — CSE student at United International University, Dhaka.

## License

MIT
