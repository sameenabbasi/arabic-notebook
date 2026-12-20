// Exports every vocab word (Qisas + Ten Lessons) to exports/vocab.csv and exports/vocab.json.
// Run from the repo root:  node tools/export-vocab.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const site = path.join(__dirname, "..", "docs");
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["data-vocab.js", "data-vocab-ten.js", "data-verbinfo.js", "data-vocab-qisas2.js", "data-vocab-qisas3.js"]) {
  vm.runInContext(fs.readFileSync(path.join(site, f), "utf8"), ctx);
}
const W = ctx.window;
const bare = (s) => (s || "").replace(/[ً-ْٰ]/g, "").replace(/\s*\(.*\)/, "").trim();
const srcName = Object.fromEntries(W.SOURCES.map((s) => [s.id, s.name]));
const trName = { t: "transitive", t2: "two objects", i: "intransitive", naqis: "incomplete (kāna)" };

const rows = W.VOCAB.concat(W.VOCAB_TEN).map((w) => {
  const vi = w.type === "verb" ? W.VERB_INFO[bare(w.ar)] || {} : {};
  return {
    arabic: w.ar,
    english: w.en,
    type: w.type,
    plural: w.pl || "",
    feminine: w.fem || "",
    present: w.pres || "",
    masdar: w.masdar || "",
    bab: w.bab || "",
    root: w.root || "",
    object: vi.tr ? vi.tr.split("|").map((t) => (t.startsWith("q:") ? "with " + t.slice(2) : trName[t])).join("; ") : "",
    irregular: vi.irr || "",
    source: srcName[w.src] || w.src,
    lesson: w.lesson || "",
    note: w.note || ""
  };
});

const out = path.join(__dirname, "..", "exports");
fs.mkdirSync(out, { recursive: true });
const cols = Object.keys(rows[0]);
const cell = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
// UTF-8 BOM so Excel opens the Arabic correctly
fs.writeFileSync(path.join(out, "vocab.csv"), "﻿" + [cols.join(","), ...rows.map((r) => cols.map((c) => cell(r[c])).join(","))].join("\n") + "\n");
fs.writeFileSync(path.join(out, "vocab.json"), JSON.stringify(rows, null, 2) + "\n");
console.log(`Exported ${rows.length} words to exports/vocab.csv and exports/vocab.json`);
