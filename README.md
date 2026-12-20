# Arabic Fundamentals Semester 1

A study site for our Arabic class: sentence diagrams of *Qisas an-Nabiyyin*, a vocab quiz, the grammar rules we've covered, verb tables and a map of Arabic grammar.

Website: https://sameenabbasi.github.io/arabic-notebook/

Also on Claude: https://claude.ai/artifact/5Jw8RbgGQ9km7psmHuJGcU

## What's inside

| Section | What it does |
| --- | --- |
| **Qisas** | Story of Ibrahim, sections 1.1–1.5, line by line. Colour brackets show each structure (kāna, fāʿil, mafʿūl bihi…), with word-by-word English and hover notes on every harakah. *Test me* mode hides the labels so you can practise naming them. |
| **Vocab** | Arabic → English quiz over 479 words (Qisas + *Ten Lessons of Arabic*), one shuffled round at a time, plus a browsable word list. |
| **Rules** | 63 rules, one at a time, each with a "Why is it like this?" note and a quick question. |
| **Practice** | 78 mixed grammar questions that are not on the rule pages, shuffled, filterable by topic. |
| **Verbs** | All 14 forms of any regular verb: past, present (active and passive), command and prohibition. |
| **Map** | A zoomable tree of Arabic grammar, from a single word up to a full sentence. |

The Qisas breakdowns were drafted with AI and are being checked by our sheikh. Lines marked "Checked by sheikh" have been confirmed.

## Folders

```
docs/                  the website (GitHub Pages serves this folder)
  index.html           page layout and styles
  app.js               all the interactive behaviour
  data-qisas.js        Qisas 1.1–1.2 line breakdowns + bracket labels
  data-qisas-2.js      Qisas 1.3–1.5
  data-qisas-3.js      Qisas 1.6
  data-qisas-4.js      Qisas 1.7, plus which word each jārr + majrūr hangs on (TAALLUQ)
  data-vocab.js        Qisas vocab
  data-vocab-ten.js    Ten Lessons vocab, by lesson
  data-verbinfo.js     transitive / intransitive and irregular notes for verbs
  data-rules.js        rules
  data-rules-learn.js  newer rules, menu groups, "why" notes and quiz questions
  data-map.js          the grammar map
  data-rules-2.js      ṣilah, tawkīd, ḥāl, mutaʿalliq, simple verb forms, Hans Wehr
  data-practice.js     the Practice question bank
  data-vocab-qisas2/3.js  Qisas 1.3–1.7 vocab
exports/               vocab as vocab.csv (opens in Excel / Google Sheets / Anki) and vocab.json
tools/export-vocab.js  regenerates exports/ after the vocab changes
```

## Running it

No install or build step. Open `docs/index.html` in a browser, or serve the folder:

```bash
cd docs && python3 -m http.server 8000
```

then go to http://localhost:8000.

## Adding things

- **Vocab:** add a line to `data-vocab.js` or `data-vocab-ten.js`, then run `node tools/export-vocab.js` to refresh the exports.
- **Qisas lines:** see the comment at the top of `data-qisas.js` for the format.
- **Rules:** add an entry to `data-rules-learn.js`, and put its id in one of the `RULE_GROUPS`.

## Sources

- *Qisas an-Nabiyyin* by Shaykh Abul Hasan Ali Nadwi (text of sections 1.3–1.5 checked against the Madinah Arabic Institute's copy).
- *Ten Lessons of Arabic*, 2nd online edition, revised by ʿAamir Bashir (shared with unrestricted permission to copy).
- Class notes: Core Rules and the Qisas class slides.

Want to help? Ask to be added as a collaborator, or open an issue with corrections.
