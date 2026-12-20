(function () {
"use strict";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem("nn-" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("nn-" + k, JSON.stringify(v)); } catch (e) {} }
};
const HOVER = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const HS_RE = /\[([^|\]]+)\|([^|\]]+)\|([^\]]+)\]/g;
const plainAr = (s) => s.replace(HS_RE, "$1");
const RULE = Object.fromEntries(RULES.map((r) => [r.id, r]));
const SRC_NAME = { pdf: "Core Rules", qisas: "Class slides", ten: "Ten Lessons", ai: "AI-added · check" };
const lineHash = (id) => "line-" + id.replace(/\./g, "-");
const secHash = (id) => "s-" + id.replace(/\./g, "-");

/* ---------- Flatten Qisas ---------- */
const ALL = [];
QISAS.forEach((st) => {
  if (st.intro) ALL.push(Object.assign({}, st.intro, { kind: "title", story: st.id, section: null, kindName: "Chapter title" }));
  st.sections.forEach((sec) => {
    if (sec.head) ALL.push(Object.assign({}, sec.head, { kind: "title", story: st.id, section: sec.id, kindName: "Section title" }));
    sec.lines.forEach((l) => ALL.push(Object.assign({}, l, { kind: "line", story: st.id, section: sec.id })));
  });
});
const BY_ID = Object.fromEntries(ALL.map((l) => [l.id, l]));

function levels(s) {
  const n = s.length, lv = new Array(n).fill(-1);
  const contains = (a, b) => a !== b && s[b][0] >= s[a][0] && s[b][1] <= s[a][1] &&
    ((s[b][1] - s[b][0]) < (s[a][1] - s[a][0]) || b < a);
  const f = (i) => { if (lv[i] >= 0) return lv[i]; let m = -1; for (let j = 0; j < n; j++) if (contains(i, j)) m = Math.max(m, f(j)); return (lv[i] = m + 1); };
  for (let i = 0; i < n; i++) f(i);
  return lv;
}
ALL.forEach((l) => { l._lv = levels(l.s); l._max = Math.max(0, ...l._lv); });

/* rule → lines that use it (backlinks) */
const SEEN = {};
ALL.forEach((l) => {
  const add = (r) => { if (!r) return; (SEEN[r] = SEEN[r] || new Set()).add(l.id); };
  l.s.forEach((st) => { const lab = LABELS[st[2]]; if (lab) add(lab.r); });
  l.t.forEach((tok) => { let m; HS_RE.lastIndex = 0; while ((m = HS_RE.exec(tok.a))) add(m[2]); });
});

/* ---------- Qisas state ---------- */
const state = {
  scope: "story-1", mode: "study",
  gloss: store.get("gloss", true), tr: store.get("tr", true), arLab: store.get("arlab", false),
  size: store.get("size", 0),
  named: {} // test mode: lineId -> Set of structure indexes named
};

function renderAr(text) {
  return text.replace(HS_RE, (m, t, r, n) => `<span class="hs" data-rule="${esc(r)}" data-note="${esc(n)}" tabindex="0">${t}</span>`);
}
function groupWords(t) {
  const words = [];
  t.forEach((tok, i) => {
    if (tok.j && words.length && !tok.imp && !t[i - 1].imp) words[words.length - 1].push(i);
    else words.push([i]);
  });
  return words;
}

function lineCard(l) {
  const words = groupWords(l.t);
  const wordsHtml = words.map((ix) => {
    const imp = l.t[ix[0]].imp;
    const gl = ix.map((i) => l.t[i].g).filter(Boolean).join(" ");
    const segs = ix.map((i) => `<span class="seg" data-i="${i}" tabindex="-1">${renderAr(l.t[i].a)}</span>`).join("");
    return `<span class="w${imp ? " imp" : ""}"><span class="gl">${esc(gl)}</span><span class="arw">${segs}</span></span>`;
  }).join("");
  const badge = l.status === "checked" ? `<span class="badge ok">Checked by sheikh</span>` : "";
  const kind = "";
  const testBits = state.mode === "test" ? `<span class="score" data-score></span><button class="mini-btn" data-act="reveal">Reveal all</button><button class="mini-btn" data-act="reset">Reset</button>` : "";
  return `<article class="line${l.kind === "title" ? " is-title" : ""}" id="${lineHash(l.id)}" data-id="${l.id}">
    <header class="line-head"><span class="line-id">${l.id}</span>${kind}${badge}<span class="spacer"></span>${testBits}</header>
    <div class="dia-scroll"><div class="diagram${state.gloss ? "" : " hide-gloss"}" dir="rtl" lang="ar">${wordsHtml}<div class="br-layer"></div></div></div>
    ${state.tr ? `<p class="tr">${esc(l.en)}</p>` : ""}
    ${l.note && state.mode !== "test" ? `<div class="note"><b>Note:</b> ${esc(l.note)}</div>` : ""}
  </article>`;
}

function drawBrackets(card) {
  const l = BY_ID[card.dataset.id];
  const dia = $(".diagram", card), layer = $(".br-layer", dia);
  const LH = 46;
  dia.style.setProperty("--rg", (l._max + 1) * LH + 14 + "px");
  layer.innerHTML = "";
  const base = dia.getBoundingClientRect();
  const segs = $$(".seg", dia).sort((a, b) => a.dataset.i - b.dataset.i);
  const rows = {};
  const R = segs.map((el) => {
    const r = el.getBoundingClientRect(), w = el.closest(".w").getBoundingClientRect();
    const key = Math.round((w.top - base.top) / 12);
    rows[key] = Math.max(rows[key] || 0, w.bottom - base.top);
    return { l: r.left - base.left, r: r.right - base.left, key };
  });
  const testing = state.mode === "test";
  const named = state.named[l.id] || new Set();
  const placed = {}; // `${rowKey}:${level}` -> [ [x0,x1] ]
  const frag = document.createDocumentFragment();
  const labs = [];
  l.s.forEach((st, k) => {
    const lab = LABELS[st[2]] || { t: st[2], a: "", c: "particle" };
    const groups = {};
    for (let i = st[0]; i <= st[1]; i++) {
      const g = (groups[R[i].key] = groups[R[i].key] || { l: 1e9, r: -1e9, key: R[i].key });
      g.l = Math.min(g.l, R[i].l); g.r = Math.max(g.r, R[i].r);
    }
    const gs = Object.values(groups).sort((a, b) => a.key - b.key);
    gs.forEach((g, gi) => {
      const top = rows[g.key] + 4 + l._lv[k] * LH;
      const width = Math.max(10, g.r - g.l);
      const b = document.createElement("div");
      b.className = "br"; b.style.cssText = `left:${g.l}px;top:${top}px;width:${width}px;--c:var(--c-${lab.c})`;
      frag.appendChild(b);
      if (gi === 0) {
        const t = document.createElement("button");
        const shown = !testing || named.has(k);
        t.className = "lab" + (shown ? (state.arLab ? " ar-lab" : "") : " q");
        t.dataset.k = k;
        t.style.cssText = `left:${g.l + width / 2}px;top:${top + 10}px;--c:var(--c-${lab.c})`;
        t.textContent = shown ? (state.arLab ? lab.a : (lab.s || lab.t)) : "?";
        t.setAttribute("aria-label", shown ? lab.t : "Name this structure");
        frag.appendChild(t);
        labs.push({ el: t, key: g.key + ":" + l._lv[k] });
      }
    });
  });
  layer.appendChild(frag);
  // stagger labels that would overlap at the same row & level
  const dw = dia.clientWidth;
  labs.forEach((o) => {
    let r = o.el.getBoundingClientRect();
    const cx = parseFloat(o.el.style.left), half = r.width / 2;
    const nx = Math.max(half + 2, Math.min(cx, dw - half - 2));
    if (nx !== cx) { o.el.style.left = nx + "px"; r = o.el.getBoundingClientRect(); }
    const arr = (placed[o.key] = placed[o.key] || []);
    if (arr.some(([a, b]) => r.left < b + 3 && r.right > a - 3)) { o.el.style.top = parseFloat(o.el.style.top) + 17 + "px"; }
    else arr.push([r.left, r.right]);
  });
  updateScore(card);
}

function updateScore(card) {
  const sc = $("[data-score]", card);
  if (!sc) return;
  const l = BY_ID[card.dataset.id];
  const n = (state.named[l.id] || new Set()).size;
  sc.textContent = `${n} / ${l.s.length} named`;
}

function scopeLines() {
  const s = state.scope;
  if (s.startsWith("line-")) return ALL.filter((l) => lineHash(l.id) === s);
  if (s.startsWith("s-")) return ALL.filter((l) => l.section && secHash(l.section) === s);
  return ALL;
}

function renderQisas() {
  // chips
  const chips = [`<a class="chip" href="#qisas" aria-pressed="${state.scope === "story-1"}">All of story 1</a>`];
  QISAS.forEach((st) => st.sections.forEach((sec) => chips.push(`<a class="chip" href="#${secHash(sec.id)}" aria-pressed="${state.scope === secHash(sec.id)}">${sec.id}</a>`)));
  $("#scope-chips").innerHTML = chips.join("");

  const lines = scopeLines();
  let html = "", lastSec = undefined;
  lines.forEach((l) => {
    if (!state.scope.startsWith("line-") && l.section !== lastSec) {
      lastSec = l.section;
      if (l.section) {
        const sec = QISAS[0].sections.find((x) => x.id === l.section);
        html += `<div class="section-title"><span class="num">${sec.id}</span><span class="ar-t" lang="ar">${sec.title.ar}</span><h2>${esc(sec.title.en)}</h2></div>`;
      } else {
        const st = QISAS.find((x) => x.id === l.story);
        html += `<div class="section-title"><span class="num">Story ${st.id}</span><span class="ar-t" lang="ar">${st.title.ar}</span><h2>${esc(st.title.en)}</h2></div>`;
      }
    }
    html += lineCard(l);
  });
  if (state.scope.startsWith("line-") && lines[0]) {
    const i = ALL.indexOf(lines[0]);
    const prev = ALL[i - 1], next = ALL[i + 1];
    html += `<div class="pager">${prev ? `<a class="chip" href="#${lineHash(prev.id)}">← ${prev.id}</a>` : "<span></span>"}${next ? `<a class="chip" href="#${lineHash(next.id)}">${next.id} →</a>` : ""}</div>`;
  }
  $("#lines").innerHTML = html;
  $("#lines").classList.toggle("testing", state.mode === "test");
  document.documentElement.style.setProperty("--ar-size", state.size ? `calc(${window.innerWidth < 760 ? 27 : 34}px + ${state.size * 4}px)` : "");
  requestAnimationFrame(drawAll);
}
function drawAll() { $$("#lines .line").forEach(drawBrackets); }

function renderLegend() { return;
  const items = Object.entries(CATS).map(([k, c]) => `<span><i style="--c:var(--c-${k})"></i>${esc(c.name)}</span>`);
  items.push(`<span><span class="hs-key">ـُ</span> hover for the rule</span>`, `<span><span class="pill-key">هُوَ</span> hidden pronoun</span>`);
  $("#legend").innerHTML = items.join("");
}

/* ---------- Tooltip ---------- */
const tip = $("#tip");
let tipFor = null, hideTimer = null, pinned = false;
function showTip(target, html, pin) {
  clearTimeout(hideTimer);
  if (tipFor && tipFor !== target) tipFor.classList.remove("on");
  tipFor = target; pinned = !!pin;
  target.classList.add("on");
  tip.innerHTML = (pin ? `<button class="x" aria-label="Close">×</button>` : "") + html;
  tip.hidden = false;
  const r = target.getBoundingClientRect(), t = tip.getBoundingClientRect();
  let x = r.left + r.width / 2 - t.width / 2;
  x = Math.max(12, Math.min(x, window.innerWidth - t.width - 12));
  let y = r.bottom + 10;
  if (y + t.height > window.innerHeight - 12) y = Math.max(12, r.top - t.height - 10);
  tip.style.left = x + "px"; tip.style.top = y + "px";
}
function hideTip(now) {
  clearTimeout(hideTimer);
  const go = () => { tip.hidden = true; if (tipFor) tipFor.classList.remove("on"); tipFor = null; pinned = false; clearHL(); };
  if (now) go(); else hideTimer = setTimeout(go, 180);
}
tip.addEventListener("mouseenter", () => clearTimeout(hideTimer));
tip.addEventListener("mouseleave", () => { if (!pinned) hideTip(); });
tip.addEventListener("click", (e) => {
  if (e.target.closest(".x")) hideTip(true);
  if (e.target.closest(".tl")) hideTip(true);
});

function ruleLink(id) {
  const r = RULE[id];
  return r ? `<a class="tl" href="#rule-${id}">Full rule: ${esc(r.t)} →</a>` : "";
}
function hsHtml(el) {
  return `<div class="tk">Why this harakah?</div><div class="ta" lang="ar" dir="rtl">${esc(el.textContent)}</div><p>${esc(el.dataset.note)}</p>${ruleLink(el.dataset.rule)}`;
}
function hangers(l, i) {
  const hs = l.s.filter((st) => taqOf(l, st) === i);
  return hs.length ? `<p><b>Mutaʿallaq bihi</b> for: ${hs.map((st) => `<span class="ar-in">${esc(l.t.slice(st[0], st[1] + 1).map((t) => plainAr(t.a)).join(" ").replace(/[.،:!؟«»﴿﴾]/g, ""))}</span>`).join(", ")}</p>` : "";
}
function segHtml(el) {
  const l = BY_ID[el.closest(".line").dataset.id], tok = l.t[+el.dataset.i];
  const testing = state.mode === "test";
  return `<div class="tk">${tok.imp ? "Hidden pronoun (not written)" : "Word"}</div><div class="ta" lang="ar" dir="rtl">${esc(plainAr(tok.a))}</div>
    ${tok.g ? `<div class="tt">${esc(tok.g)}</div>` : ""}${testing ? `<p><i>Grammar hidden in test mode.</i></p>` : `<p>${esc(tok.i || "")}</p>${hangers(l, +el.dataset.i)}`}`;
}
const TAQ = window.TAALLUQ || {};
const taqOf = (l, st) => TAQ[l.id + ":" + st[0] + "-" + st[1]];
const wordOf = (l, i) => esc(plainAr(l.t[i].a).replace(/[.،:!؟«»﴿﴾]/g, ""));
function taqHtml(l, st) {
  const v = taqOf(l, st);
  if (v == null) return "";
  return typeof v === "number"
    ? `<p><b>Mutaʿallaq bihi:</b> it hangs on <span class="ar-in">${wordOf(l, v)}</span> (dotted).</p>`
    : `<p><b>Mutaʿallaq bihi:</b> ${esc(v)}</p>`;
}
function labHtml(el) {
  const l = BY_ID[el.closest(".line").dataset.id], st = l.s[+el.dataset.k], lab = LABELS[st[2]];
  return `<div class="tk">${esc(CATS[lab.c].name)}</div><div class="tt">${esc(lab.t)}</div><div class="ta" lang="ar" dir="rtl">${esc(lab.a)}</div>
    <p>${esc(lab.d)}</p>${st[3] ? `<p><b>Here:</b> ${esc(st[3])}</p>` : ""}${state.mode === "test" ? "" : taqHtml(l, st)}${ruleLink(lab.r)}`;
}
function highlight(el) {
  clearHL();
  const card = el.closest(".line"), l = BY_ID[card.dataset.id], st = l.s[+el.dataset.k];
  const lab = LABELS[st[2]];
  $$(".seg", card).forEach((s) => { const i = +s.dataset.i; if (i >= st[0] && i <= st[1]) { s.classList.add("hl"); s.style.setProperty("--hl", `var(--c-${lab.c})`); } });
  const v = state.mode === "test" ? null : taqOf(l, st);
  if (typeof v === "number") { const t = $(`.seg[data-i="${v}"]`, card); if (t) t.classList.add("hl2"); }
}
function clearHL() { $$(".seg.hl").forEach((s) => s.classList.remove("hl")); $$(".seg.hl2").forEach((s) => s.classList.remove("hl2")); }

/* test-mode chooser */
function chooserHtml(el) {
  const l = BY_ID[el.closest(".line").dataset.id];
  const own = [...new Set(l.s.map((s) => s[2]))];
  const others = Object.keys(LABELS).filter((k) => !own.includes(k)).sort(() => Math.random() - 0.5).slice(0, 3);
  const opts = own.concat(others).sort((a, b) => LABELS[a].t.localeCompare(LABELS[b].t));
  return `<div class="tk">What is this structure?</div><div class="chooser">${opts.map((k) =>
    `<button data-pick="${k}">${esc(LABELS[k].t)}<span>${esc(LABELS[k].a)}</span></button>`).join("")}</div>`;
}
let chooserFor = null;
tip.addEventListener("click", (e) => {
  const b = e.target.closest("[data-pick]");
  if (!b || !chooserFor) return;
  const el = chooserFor, card = el.closest(".line"), l = BY_ID[card.dataset.id], k = +el.dataset.k;
  const correct = l.s[k][2] === b.dataset.pick;
  if (correct) {
    (state.named[l.id] = state.named[l.id] || new Set()).add(k);
    hideTip(true); chooserFor = null;
    drawBrackets(card);
    const nl = $(`.lab[data-k="${k}"]`, card); if (nl) nl.classList.add("right");
  } else {
    b.disabled = true; b.style.opacity = .45; b.style.textDecoration = "line-through";
    el.classList.remove("wrong"); void el.offsetWidth; el.classList.add("wrong");
  }
});

document.addEventListener("mouseover", (e) => {
  if (!HOVER || pinned) return;
  const hs = e.target.closest(".hs"), lab = e.target.closest(".lab"), seg = e.target.closest(".seg");
  if (hs && state.mode !== "test") showTip(hs, hsHtml(hs));
  else if (lab && !lab.classList.contains("q")) { showTip(lab, labHtml(lab)); highlight(lab); }
  else if (lab) highlight(lab);
  else if (seg) showTip(seg, segHtml(seg));
});
document.addEventListener("mouseout", (e) => {
  if (!HOVER || pinned) return;
  const el = e.target.closest(".hs, .lab, .seg");
  if (el && !el.contains(e.relatedTarget) && !tip.contains(e.relatedTarget)) hideTip();
});
document.addEventListener("click", (e) => {
  const hs = e.target.closest(".hs"), lab = e.target.closest(".lab"), seg = e.target.closest(".seg");
  const act = e.target.closest("[data-act]");
  if (act && act.closest(".line")) {
    const card = act.closest(".line"), l = BY_ID[card.dataset.id];
    state.named[l.id] = act.dataset.act === "reveal" ? new Set(l.s.map((_, i) => i)) : new Set();
    drawBrackets(card); return;
  }
  if (lab && lab.classList.contains("q")) { chooserFor = lab; showTip(lab, chooserHtml(lab), true); highlight(lab); return; }
  if (hs && state.mode !== "test") {
    if (HOVER) { location.hash = "rule-" + hs.dataset.rule; hideTip(true); }
    else showTip(hs, hsHtml(hs), true);
    return;
  }
  if (lab) {
    const l = BY_ID[lab.closest(".line").dataset.id], r = LABELS[l.s[+lab.dataset.k][2]].r;
    if (HOVER) { location.hash = "rule-" + r; hideTip(true); }
    else { showTip(lab, labHtml(lab), true); highlight(lab); }
    return;
  }
  if (seg) { showTip(seg, segHtml(seg), true); return; }
  if (!tip.contains(e.target)) hideTip(true);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") hideTip(true);
  if (e.key === "Enter" && e.target.classList && e.target.classList.contains("hs")) e.target.click();
});
window.addEventListener("scroll", () => { if (!tip.hidden && !pinned) hideTip(true); }, { passive: true });

/* ---------- Qisas controls ---------- */
function setMode(m) {
  state.mode = m;
  $("#mode-study").setAttribute("aria-pressed", m === "study");
  $("#mode-test").setAttribute("aria-pressed", m === "test");
  hideTip(true); renderQisas();
}
$("#mode-study").onclick = () => setMode("study");
$("#mode-test").onclick = () => setMode("test");
const bindOpt = (id, key, sk) => { const el = $(id); el.checked = state[key]; el.onchange = () => { state[key] = el.checked; store.set(sk, el.checked); renderQisas(); }; };
bindOpt("#opt-gloss", "gloss", "gloss"); bindOpt("#opt-tr", "tr", "tr"); bindOpt("#opt-arlab", "arLab", "arlab");
$("#size-up").onclick = () => { state.size = Math.min(4, state.size + 1); store.set("size", state.size); renderQisas(); };
$("#size-down").onclick = () => { state.size = Math.max(-2, state.size - 1); store.set("size", state.size); renderQisas(); };
let rz; window.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { if (!$("#view-qisas").hidden) renderQisas(); }, 150); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!$("#view-qisas").hidden) drawAll(); });

/* ---------- Vocab ---------- */
const ALLV = VOCAB.concat(window.VOCAB_TEN || []);
const vstate = { lesson: store.get("vlesson", "all"), mode: "quiz", srcs: new Set(store.get("vsrc", SOURCES.map((x) => x.id))), types: new Set(store.get("vtype", ["noun", "verb", "particle"])), missed: false, q: null, answered: false, right: 0, total: 0, streak: 0 };
const TYPE_GROUPS = { noun: ["noun", "adj"], verb: ["verb"], particle: ["particle", "pronoun"] };
const TYPE_NAMES = { noun: "Nouns & adjectives", verb: "Verbs", particle: "Particles & pronouns" };
let stats = store.get("vstats", {});
const typeGroup = (w) => Object.keys(TYPE_GROUPS).find((g) => TYPE_GROUPS[g].includes(w.type));
function pool() {
  return ALLV.filter((w) => vstate.srcs.has(w.src) && vstate.types.has(typeGroup(w)) &&
    (w.src !== "ten" || vstate.lesson === "all" || String(w.lesson) === vstate.lesson) &&
    (!vstate.missed || ((stats[w.ar] || {}).wrong || 0) > 0));
}
function renderVocabControls() {
  $("#src-chips").innerHTML = SOURCES.map((s) => {
    const n = ALLV.filter((w) => w.src === s.id).length;
    return `<button class="chip" data-src="${s.id}" aria-pressed="${vstate.srcs.has(s.id)}">${esc(s.name)} · ${n}</button>`;
  }).join("");
  const ls = $("#lesson-select");
  ls.hidden = !vstate.srcs.has("ten");
  ls.innerHTML = `<option value="all">Ten Lessons: all lessons</option>` + Array.from({ length: 10 }, (_, i) => `<option value="${i + 1}"${vstate.lesson === String(i + 1) ? " selected" : ""}>Ten Lessons: lesson ${i + 1}</option>`).join("");
  $("#type-chips").innerHTML = Object.keys(TYPE_GROUPS).map((g) => `<button class="chip" data-type="${g}" aria-pressed="${vstate.types.has(g)}">${TYPE_NAMES[g]}</button>`).join("");
  $("#vm-quiz").setAttribute("aria-pressed", vstate.mode === "quiz");
  $("#vm-list").setAttribute("aria-pressed", vstate.mode === "list");
}
function deckKey() { return [...vstate.srcs].sort() + "|" + [...vstate.types].sort() + "|" + vstate.lesson + "|" + vstate.missed; }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function newDeck(words) { vstate.deck = shuffle(words); vstate.pos = 0; vstate.roundMissed = []; vstate.roundRight = 0; vstate.key = deckKey(); }
function pickQuestion() {
  const p = pool();
  if (!p.length) return null;
  if (!vstate.deck || vstate.key !== deckKey()) newDeck(p);
  if (vstate.pos >= vstate.deck.length) return { done: true };
  const w = vstate.deck[vstate.pos];
  const same = ALLV.filter((x) => x.ar !== w.ar && x.en !== w.en && typeGroup(x) === typeGroup(w));
  const any = ALLV.filter((x) => x.ar !== w.ar && x.en !== w.en);
  const opts = [w];
  const fill = (src) => { shuffle(src).forEach((x) => { if (opts.length < 4 && !opts.some((o) => o.en === x.en)) opts.push(x); }); };
  fill(same); fill(any);
  return { w, opts: shuffle(opts) };
}
const bare = (s) => (s || "").replace(/[\u064B-\u0652\u0670]/g, "").replace(/\s*\(.*\)/, "").trim();
function verbInfo(w) {
  if (w.type !== "verb") return null;
  const key = bare(w.ar) + (/عَلَى/.test(w.en) && bare(w.ar) === "كتب" ? " على" : "");
  return (window.VERB_INFO || {})[key] || null;
}
function transText(tr) {
  return tr.split("|").map((t) => t.startsWith("q:") ? TRANS.q + t.slice(2) : TRANS[t]).join(" Also: ");
}
function detailHtml(w) {
  const rows = [];
  if (w.pl) rows.push(["Plural", w.pl]);
  if (w.fem) rows.push(["Feminine", w.fem]);
  if (w.pres) rows.push(["Present", w.pres]);
  if (w.masdar) rows.push(["Maṣdar", w.masdar]);
  if (w.root) rows.push(["Root", w.root]);
  if (w.bab) rows.push(["Bāb / form", w.bab + (BABS[w.bab] ? "  ·  " + BABS[w.bab] : "")]);
  const src = SOURCES.find((s) => s.id === w.src);
  const vi = verbInfo(w);
  const viHtml = vi ? `${vi.tr ? `<div style="grid-column:1/-1"><dt>Object</dt><dd class="lat">${esc(transText(vi.tr))}</dd></div>` : ""}${vi.irr ? `<div style="grid-column:1/-1"><dt>Irregular</dt><dd class="lat irr">${esc(IRREGULAR[vi.irr])}</dd></div>` : ""}` : "";
  return `<dl class="detail">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd lang="ar">${esc(v)}</dd></div>`).join("")}
    <div><dt>Type</dt><dd class="lat">${esc(w.type)}</dd></div><div><dt>From</dt><dd class="lat">${esc(src ? src.name : w.src)}${w.lesson ? " · lesson " + w.lesson : ""}</dd></div>
    ${viHtml}${w.note ? `<div style="grid-column:1/-1"><dt>Note</dt><dd class="lat">${esc(w.note)}</dd></div>` : ""}</dl>`;
}
function renderQuiz() {
  const body = $("#vocab-body");
  if (!vstate.q) vstate.q = pickQuestion();
  const q = vstate.q;
  if (!q) {
    body.innerHTML = `<div class="quiz empty">${vstate.missed ? "No missed words in this selection yet. Nice." : "No words match these filters."}</div>`;
    return;
  }
  if (q.done) {
    const n = vstate.deck.length, m = vstate.roundMissed.length;
    body.innerHTML = `<div class="quiz done"><div class="q-hint">Round complete</div>
      <div class="big-score">${vstate.roundRight} / ${n}</div>
      <p class="q-hint">You went through every word in this selection once.</p>
      <div class="next-row" style="justify-content:center">${m ? `<button class="btn" data-act="missed-round">Practise the ${m} I missed</button>` : ""}<button class="btn ${m ? "ghost" : ""}" data-act="new-round">Start a new round</button></div></div>`;
    return;
  }
  const typeHint = { noun: "noun", adj: "adjective", verb: "verb (past tense)", particle: "particle / short word", pronoun: "pronoun" }[q.w.type];
  body.innerHTML = `<div class="quiz">
    <div class="quiz-top"><span>${vstate.right} / ${vstate.total} correct${vstate.streak > 2 ? ` · streak ${vstate.streak}` : ""}</span><span>Word ${vstate.pos + 1} of ${vstate.deck.length}</span></div>
    <div class="progress"><i style="width:${(vstate.pos / vstate.deck.length) * 100}%"></i></div>
    <div class="q-word" lang="ar" dir="rtl">${esc(q.w.ar)}</div>
    <div class="q-hint">${typeHint}</div>
    <div class="opts">${q.opts.map((o, i) => `<button class="opt" data-opt="${i}"><kbd>${i + 1}</kbd><span>${esc(o.en)}</span></button>`).join("")}</div>
    <div id="after"></div>
  </div>`;
}
function answer(i) {
  if (vstate.answered || !vstate.q) return;
  vstate.answered = true;
  const q = vstate.q, picked = q.opts[i], ok = picked.ar === q.w.ar;
  const s = (stats[q.w.ar] = stats[q.w.ar] || { right: 0, wrong: 0, seen: 0 });
  s.seen++; ok ? s.right++ : s.wrong++;
  store.set("vstats", stats);
  vstate.total++; if (ok) { vstate.right++; vstate.streak++; vstate.roundRight++; } else { vstate.streak = 0; vstate.roundMissed.push(q.w); }
  $$(".opt").forEach((b, j) => { b.disabled = true; if (q.opts[j].ar === q.w.ar) b.classList.add("right"); else if (j === i) b.classList.add("wrong"); });
  $(".quiz-top span").textContent = `${vstate.right} / ${vstate.total} correct${vstate.streak > 2 ? ` · streak ${vstate.streak}` : ""}`;
  $("#after").innerHTML = detailHtml(q.w) + `<div class="next-row"><button class="btn" id="next">Next word ↵</button></div>`;
  $("#next").focus();
}
function nextQ() { if (vstate.q && !vstate.q.done) vstate.pos++; vstate.q = pickQuestion(); vstate.answered = false; renderQuiz(); }
function renderList() {
  const p = pool();
  if (!p.length) { $("#vocab-body").innerHTML = `<div class="empty">No words match these filters.</div>`; return; }
  $("#vocab-body").innerHTML = `<div class="vlist">${p.map((w) => {
    const s = stats[w.ar] || {};
    const meta = [w.pl && `pl. <span class="ar-in">${esc(w.pl)}</span>`, w.pres && `<span class="ar-in">${esc(w.pres)}</span>`, w.masdar && `<span class="ar-in">${esc(w.masdar)}</span>`, w.bab && `(${esc(w.bab)})`].filter(Boolean).join(" · ");
    const vi = verbInfo(w);
    const tags = vi ? [vi.tr && vi.tr.split("|").map((t) => t === "t" ? "transitive" : t === "t2" ? "2 objects" : t === "i" ? "intransitive" : t === "naqis" ? "nāqiṣ" : "with " + t.slice(2)).join(" · "), vi.irr && "irregular"].filter(Boolean) : [];
    return `<div class="vcard"><div class="va" lang="ar" dir="rtl">${esc(w.ar)}</div><div class="ve">${esc(w.en)}</div>${meta ? `<div class="vm">${meta}</div>` : ""}${tags.length ? `<div class="vtags">${tags.map((t) => `<span${t === "irregular" ? ' class="irr"' : ""}>${esc(t)}</span>`).join("")}</div>` : ""}${s.wrong ? `<div class="miss">missed ${s.wrong}×</div>` : ""}</div>`;
  }).join("")}</div>`;
}
function renderVocab() { renderVocabControls(); vstate.mode === "quiz" ? renderQuiz() : renderList(); }
$("#view-vocab").addEventListener("click", (e) => {
  const o = e.target.closest("[data-opt]"); if (o) return answer(+o.dataset.opt);
  if (e.target.closest("#next")) return nextQ();
  const ra = e.target.closest("[data-act]");
  if (ra && ra.dataset.act === "missed-round") { newDeck(vstate.roundMissed); vstate.q = null; vstate.answered = false; return renderQuiz(); }
  if (ra && ra.dataset.act === "new-round") { newDeck(pool()); vstate.q = null; vstate.answered = false; return renderQuiz(); }
  const sc = e.target.closest("[data-src]"), tc = e.target.closest("[data-type]");
  if (sc || tc) {
    const set = sc ? vstate.srcs : vstate.types, v = sc ? sc.dataset.src : tc.dataset.type;
    if (set.has(v) && set.size > 1) set.delete(v); else set.add(v);
    store.set("vsrc", [...vstate.srcs]); store.set("vtype", [...vstate.types]);
    vstate.q = null; vstate.answered = false; renderVocab();
  }
});
$("#vm-quiz").onclick = () => { vstate.mode = "quiz"; renderVocab(); };
$("#vm-list").onclick = () => { vstate.mode = "list"; renderVocab(); };
$("#lesson-select").onchange = (e) => { vstate.lesson = e.target.value; store.set("vlesson", vstate.lesson); vstate.q = null; vstate.answered = false; renderVocab(); };
$("#opt-missed").onchange = (e) => { vstate.missed = e.target.checked; vstate.q = null; vstate.answered = false; renderVocab(); };
document.addEventListener("keydown", (e) => {
  if ($("#view-vocab").hidden || vstate.mode !== "quiz" || e.target.matches("input, select, textarea")) return;
  if (/^[1-4]$/.test(e.key)) answer(+e.key - 1);
  else if (e.key === "Enter" && vstate.answered) { e.preventDefault(); nextQ(); }
});

/* ---------- Rules (one at a time) ---------- */
const ORDER = RULE_GROUPS.flatMap(([, ids]) => ids).filter((id) => RULE[id]);
const GROUP_OF = {};
RULE_GROUPS.forEach(([g, ids]) => ids.forEach((id) => (GROUP_OF[id] = g)));
let curRule = store.get("rule", ORDER[0]);
if (!RULE[curRule]) curRule = ORDER[0];
const normTxt = (x) => x.toLowerCase().normalize("NFD").replace(/[̀-ًͯ-ْٰʿʾ']/g, "");
function renderRuleNav() {
  const q = normTxt(($("#rule-search").value || "").trim());
  const match = (r) => !q || normTxt(r.t + " " + r.a + " " + r.sum + " " + r.body.replace(/<[^>]+>/g, " ")).includes(q);
  $("#rnav-groups").innerHTML = RULE_GROUPS.map(([g, ids]) => {
    const rs = ids.map((id) => RULE[id]).filter((r) => r && match(r));
    if (!rs.length) return "";
    const open = q || GROUP_OF[curRule] === g;
    return `<details class="rg"${open ? " open" : ""}><summary>${esc(g)}</summary><div class="rg-list">${rs.map((r) =>
      `<a href="#rule-${r.id}"${r.id === curRule ? ' aria-current="page"' : ""}>${esc(r.t)}</a>`).join("")}</div></details>`;
  }).join("") || `<p class="empty">No rules match.</p>`;
}
function optHtml(o) { return /[؀-ۿ]/.test(o) && !/[a-z]{3}/i.test(o) ? `<span class="ar-in">${esc(o)}</span>` : esc(o); }
function renderRule(id) {
  curRule = id; store.set("rule", id);
  const r = RULE[id], i = ORDER.indexOf(id), g = GROUP_OF[id];
  const inGroup = RULE_GROUPS.find(([n]) => n === g)[1];
  const prev = ORDER[i - 1] && RULE[ORDER[i - 1]], next = ORDER[i + 1] && RULE[ORDER[i + 1]];
  const seen = SEEN[id] ? [...SEEN[id]] : [];
  const rare = seen.length && seen.length <= 4;
  const c = r.check;
  $("#rule-view").innerHTML = `
    <div class="rv-crumb">${esc(g)} · ${inGroup.indexOf(id) + 1} of ${inGroup.length}</div>
    <div class="rv-head"><h1>${esc(r.t)}</h1><span class="rv-ar" lang="ar" dir="rtl">${r.a}</span></div>
    <p class="rv-sum">${esc(r.sum)}</p>
    <div class="rv-body">${r.body}</div>
    ${r.why ? `<section class="rv-card rv-why"><h3>Why is it like this?</h3><p>${esc(r.why)}</p></section>` : ""}
    ${c ? `<section class="rv-card rv-check" data-rule="${id}"><h3>Check yourself</h3><p class="rv-q">${optHtml(c.q)}</p>
      <div class="rv-opts">${c.opts.map((o, k) => `<button data-k="${k}" class="${/[؀-ۿ]/.test(o) && !/[a-z]{3}/i.test(o) ? "" : "lat"}">${optHtml(o)}</button>`).join("")}</div>
      <p class="rv-fb" hidden></p></section>` : ""}
    <div class="rv-meta"><span>Source: ${SRC_NAME[r.src]}</span>${rare ? `<span>Seen in Qisas: ${seen.map((x) => `<a href="#${lineHash(x)}">${x}</a>`).join(" · ")}</span>` : ""}</div>
    <nav class="rv-pager">${prev ? `<a href="#rule-${prev.id}">← Previous<b>${esc(prev.t)}</b></a>` : "<span></span>"}${next ? `<a href="#rule-${next.id}" style="text-align:right">Next →<b>${esc(next.t)}</b></a>` : ""}</nav>`;
  renderRuleNav();
  const cur = $('#rnav-groups a[aria-current="page"]'); if (cur && window.innerWidth > 760) cur.scrollIntoView({ block: "nearest" });
}
$("#rule-view").addEventListener("click", (e) => {
  const b = e.target.closest(".rv-opts button"); if (!b) return;
  const box = b.closest(".rv-check"), c = RULE[box.dataset.rule].check, k = +b.dataset.k;
  $$(".rv-opts button", box).forEach((x, j) => { x.disabled = true; if (j === c.a) x.classList.add("right"); else if (j === k) x.classList.add("wrong"); });
  const fb = $(".rv-fb", box); fb.hidden = false;
  fb.innerHTML = (k === c.a ? "<b>Right.</b> " : "<b>Not quite.</b> ") + esc(c.ex) + ` <button class="mini-btn" data-retry>Try again</button>`;
});
$("#rule-view").addEventListener("click", (e) => { if (e.target.closest("[data-retry]")) renderRule(curRule); });
$("#rule-search").addEventListener("input", renderRuleNav);
$("#rnav-groups").addEventListener("click", (e) => { if (e.target.closest("a") && window.innerWidth <= 760) $("#rnav").open = false; });
if (window.innerWidth <= 760) $("#rnav").open = false;

/* ---------- Conjugations ---------- */
const CJ = {
  V: { a: "َ", i: "ِ", u: "ُ" }, SUK: "ْ", SH: "ّ",
  BAB: { "ن": ["a", "u"], "ض": ["a", "i"], "ف": ["a", "a"], "س": ["i", "a"], "ك": ["u", "u"], "ح": ["i", "i"] },
  WHO: [["هُوَ", "he"], ["هُمَا", "they (2)"], ["هُمْ", "they (m.)"], ["هِيَ", "she"], ["هُمَا", "they (2 f.)"], ["هُنَّ", "they (f.)"],
        ["أَنْتَ", "you (m.)"], ["أَنْتُمَا", "you (2)"], ["أَنْتُمْ", "you (m. pl.)"], ["أَنْتِ", "you (f.)"], ["أَنْتُمَا", "you (2 f.)"], ["أَنْتُنَّ", "you (f. pl.)"], ["أَنَا", "I"], ["نَحْنُ", "we"]],
  PAST: ["َ", "َا", "ُوا", "َتْ", "َتَا", "ْنَ", "ْتَ", "ْتُمَا", "ْتُمْ", "ْتِ", "ْتُمَا", "ْتُنَّ", "ْتُ", "ْنَا"],
  PRE_P: ["ي", "ي", "ي", "ت", "ت", "ي", "ت", "ت", "ت", "ت", "ت", "ت", "أ", "ن"],
  PRE_S: ["ُ", "َانِ", "ُونَ", "ُ", "َانِ", "ْنَ", "ُ", "َانِ", "ُونَ", "ِينَ", "َانِ", "ْنَ", "ُ", "ُ"],
  JUS: { 6: "ْ", 7: "َا", 8: "ُوا", 9: "ِي", 10: "َا", 11: "ْنَ" },
  TENSES: [["past", "Past"], ["pastp", "Past passive"], ["pres", "Present"], ["presp", "Present passive"], ["amr", "Command"], ["nahy", "Don't…"]],
  RULE: { past: "madi", pastp: "madi", pres: "mudari", presp: "mudari", amr: "amr-nahy", nahy: "amr-nahy" },
  HOW: {
    past: "Put the root on <b>فَعَلَ</b> and add the ending. The ending alone tells you who did it, so no separate pronoun is needed.",
    pastp: "Passive: a <b>ḍamma on the 1st letter</b> and a <b>kasra on the 2nd</b> (فُعِلَ), then the same endings as the active past.",
    pres: "<b>Prefix</b> (يَـ تَـ أَـ نَـ) + root with a sukūn on the 1st letter + <b>ending</b>. The ḍamma shows rafʿ; the ـَانِ / ـُونَ / ـِينَ forms show rafʿ with their nūn.",
    presp: "Passive: a <b>ḍamma on the prefix</b> and a <b>fatḥa on the 2nd root letter</b> (يُفْعَلُ). Endings stay the same.",
    amr: "Take the ‘you’ form of the present, give it jazm (sukūn, or drop the nūn), remove the تَـ, and add a helper alif: <b>اُ</b> if the middle letter has a ḍamma, otherwise <b>اِ</b>.",
    nahy: "<b>لَا</b> + the ‘you’ present form in jazm: the ḍamma becomes a sukūn and the nūn drops (except ـنَ for a group of women). The prefix stays."
  }
};
CJ.verbs = (function () {
  const seen = new Set(), out = [{ ar: "فَعَلَ", en: "the pattern (to do)", root: ["ف", "ع", "ل"], bab: "ف" }];
  ALLV.filter((w) => w.type === "verb" && CJ.BAB[w.bab]).forEach((w) => {
    const r = bare(w.ar).split("");
    if (r.length !== 3 || /[اأإآءؤئوىي]/.test(r.join("")) || r[1] === r[2] || seen.has(r.join(""))) return;
    seen.add(r.join("")); out.push({ ar: w.ar, en: w.en.replace(/^he /, ""), root: r, bab: w.bab });
  });
  return out;
})();
let cjVerb = store.get("cjverb", "كتب"), cjTense = store.get("cjtense", "past");
function cjJoin(L, suf) { // merge like letters: حَزِنْنَ → حَزِنَّ ، ثَبَتْتُ → ثَبَتُّ
  if (suf[0] === CJ.SUK && suf[1] === L) return { L: L + CJ.SH, suf: suf.slice(2) };
  return { L, suf };
}
function cjForm(v, tense, k) {
  const [F, A, L] = v.root, [pv, rv] = CJ.BAB[v.bab], V = CJ.V;
  const E = (x) => x ? `<span class="e">${x}</span>` : "";
  const P = (x) => `<span class="p">${x}</span>`;
  if (tense === "past" || tense === "pastp") {
    const stem = tense === "past" ? F + V.a + A + V[pv] : F + V.u + A + V.i;
    const j = cjJoin(L, CJ.PAST[k]);
    return stem + j.L + j.suf[0] + E(j.suf.slice(1));
  }
  if (tense === "pres" || tense === "presp") {
    const pre = CJ.PRE_P[k] + (tense === "pres" ? V.a : V.u);
    const mid = F + CJ.SUK + A + (tense === "pres" ? V[rv] : V.a);
    const j = cjJoin(L, CJ.PRE_S[k]);
    return P(pre) + mid + j.L + j.suf[0] + E(j.suf.slice(1));
  }
  const jus = CJ.JUS[k]; if (jus == null) return null;
  const j = cjJoin(L, jus);
  const tail = F + CJ.SUK + A + V[rv] + j.L + j.suf[0] + E(j.suf.slice(1));
  if (tense === "amr") return P("ا" + (rv === "u" ? V.u : V.i)) + tail;
  return `<span class="x">لَا </span>` + P("ت" + V.a) + tail;
}
function renderConj() {
  const v = CJ.verbs.find((x) => bare(x.ar) === cjVerb) || CJ.verbs[1] || CJ.verbs[0];
  $("#conj-verb").innerHTML = CJ.verbs.map((x) => `<option value="${bare(x.ar)}"${x === v ? " selected" : ""}>${x.ar}  ·  ${esc(x.en)}</option>`).join("");
  $("#conj-tabs").innerHTML = CJ.TENSES.map(([k, n]) => `<button data-t="${k}" aria-pressed="${k === cjTense}">${n}</button>`).join("");
  const cell = (k, span) => { const f = cjForm(v, cjTense, k); if (!f) return ""; return `<div class="cj-cell${span ? " span2" : ""}"><div class="cj-v" lang="ar">${f}</div><div class="cj-who"><span class="ar-in">${CJ.WHO[k][0]}</span><span>${CJ.WHO[k][1]}</span></div></div>`; };
  const block = (title, ar, rows, hdr = true) => `<div class="cj-block"><h3>${title}<span>${ar}</span></h3><div class="cj-table">${hdr ? `<span></span><span class="ch">Masculine</span><span class="ch">Feminine</span>` : ""}${rows}</div></div>`;
  const row = (lab, m, f) => `<span class="rl">${lab}</span>${cell(m)}${cell(f)}`;
  const third = block("He / she / they", "الغَائِب", row("One", 0, 3) + row("Two", 1, 4) + row("3 +", 2, 5));
  const second = block("You", "المُخَاطَب", row("One", 6, 9) + row("Two", 7, 10) + row("3 +", 8, 11));
  const first = block("I / we", "المُتَكَلِّم", `<span class="rl">One</span>${cell(12, true)}<span class="rl">2 +</span>${cell(13, true)}`, false);
  const onlyYou = cjTense === "amr" || cjTense === "nahy";
  $("#conj-body").innerHTML = `<div class="cj-key"><span><i style="background:var(--c-jarr)"></i>prefix / helper alif</span><span><i style="background:var(--c-verbal)"></i>ending</span><span>${v.ar} · bāb ${v.bab}${BABS[v.bab] ? " · " + BABS[v.bab] : ""}</span></div>
    <div class="cj-grid">${onlyYou ? second : third + second + first}</div>
    <p class="cj-how">${CJ.HOW[cjTense]} <a href="#rule-${CJ.RULE[cjTense]}">Full rule →</a></p>
    <p class="cj-how" style="color:var(--muted)">Only regular (sound) verbs are listed. Weak verbs like قَالَ، وَجَدَ، رَأَى change their letters, so they don't follow these tables exactly.</p>`;
}
$("#conj-verb").addEventListener("change", (e) => { cjVerb = e.target.value; store.set("cjverb", cjVerb); renderConj(); });
$("#conj-tabs").addEventListener("click", (e) => { const b = e.target.closest("[data-t]"); if (!b) return; cjTense = b.dataset.t; store.set("cjtense", cjTense); renderConj(); });

/* ---------- Grammar map (zoomable tree) ---------- */
const MAP = { open: new Set(), s: 1, tx: 0, ty: 0, vis: [] };
const BRANCH = { "الاسْم": "nominal", "الفِعْل": "verbal", "الحَرْف": "particle", "الجُمْلَة": "kana", "شِبْهُ الجُمْلَة": "phrase" };
(function prep() {
  let id = 0;
  const walk = (n, depth, parent, k) => {
    n.id = "m" + id++; n.depth = depth; n.parent = parent; n.k = BRANCH[n.ar] || k;
    if (n.c && depth < 3) MAP.open.add(n.id);
    (n.c || []).forEach((c) => walk(c, depth + 1, n, n.k));
  };
  GRAMMAR_MAP.forEach((n) => walk(n, 0, null, null));
})();
const colorOf = (n) => (n.k ? `var(--c-${n.k})` : "var(--accent)");
function applyMap() { $("#map-world").style.transform = `translate(${MAP.tx}px, ${MAP.ty}px) scale(${MAP.s})`; $("#map-zoom-val").textContent = Math.round(MAP.s * 100) + "%"; }
function renderMap() {
  const world = $("#map-world");
  $$(".mnode", world).forEach((e) => e.remove());
  const vis = [];
  const walk = (n) => { vis.push(n); if (n.c && MAP.open.has(n.id)) n.c.forEach(walk); };
  GRAMMAR_MAP.forEach(walk);
  MAP.vis = vis;
  vis.forEach((n) => {
    const el = document.createElement("div");
    const open = n.c && MAP.open.has(n.id);
    el.className = "mnode" + (n.c ? " has-kids" : "") + (open ? " open" : "") + (n.depth === 0 ? " root" : "");
    el.dataset.id = n.id;
    el.style.setProperty("--c", colorOf(n));
    el.innerHTML = `${n.ar ? `<div class="mn-ar" lang="ar">${n.ar}</div>` : ""}<div class="mn-t">${esc(n.t)}</div>${n.d ? `<div class="mn-d">${esc(n.d)}</div>` : ""}` +
      `${(n.r && RULE[n.r]) || n.c ? `<div class="mn-foot">${n.r && RULE[n.r] ? `<a class="mn-r" href="#rule-${n.r}">rule →</a>` : ""}${n.c ? `<span class="mn-tog">${open ? "− close" : "+ " + n.c.length + " more"}</span>` : ""}</div>` : ""}`;
    world.appendChild(el);
    n.el = el; n.w = el.offsetWidth; n.h = el.offsetHeight;
  });
  const HG = 22, VG = 64, rowH = {}, rowY = {};
  vis.forEach((n) => (rowH[n.depth] = Math.max(rowH[n.depth] || 0, n.h)));
  let y = 0;
  Object.keys(rowH).map(Number).sort((p, q) => p - q).forEach((dd) => { rowY[dd] = y; y += rowH[dd] + VG; });
  const kidsOf = (n) => (n.c && MAP.open.has(n.id) ? n.c : []);
  const size = (n) => { const k = kidsOf(n); n.sw = k.length ? Math.max(n.w, k.reduce((t, c) => t + size(c), 0) + HG * (k.length - 1)) : n.w; return n.sw; };
  const place = (n, x0) => {
    n.x = x0 + n.sw / 2; n.y = rowY[n.depth];
    const k = kidsOf(n); if (!k.length) return;
    const tot = k.reduce((t, c) => t + c.sw, 0) + HG * (k.length - 1);
    let x = x0 + (n.sw - tot) / 2;
    k.forEach((c) => { place(c, x); x += c.sw + HG; });
  };
  let x = 40;
  GRAMMAR_MAP.forEach((r) => { size(r); place(r, x); x += r.sw + HG * 3; });
  vis.forEach((n) => { n.el.style.left = n.x - n.w / 2 + "px"; n.el.style.top = n.y + 20 + "px"; });
  const W = x + 40, H = y + 40;
  world.style.width = W + "px"; world.style.height = H + "px";
  MAP.W = W; MAP.H = H;
  const svg = $("#map-links");
  svg.setAttribute("width", W); svg.setAttribute("height", H);
  const shown = new Set(vis);
  svg.innerHTML = vis.filter((n) => n.parent && shown.has(n.parent)).map((n) => {
    const p = n.parent, x1 = p.x, y1 = p.y + 20 + p.h, x2 = n.x, y2 = n.y + 20, my = (y1 + y2) / 2;
    return `<path d="M${x1} ${y1} C ${x1} ${my}, ${x2} ${my}, ${x2} ${y2}" style="stroke:${colorOf(n)}"/>`;
  }).join("");
}
function fitMap() {
  const vp = $("#map-vp"), vw = vp.clientWidth, vh = vp.clientHeight;
  MAP.s = Math.max(0.25, Math.min(1, (vw - 40) / MAP.W, (vh - 40) / MAP.H));
  MAP.tx = (vw - MAP.W * MAP.s) / 2; MAP.ty = 10;
  applyMap();
}
function zoomAt(k, px, py) {
  const ns = Math.max(0.2, Math.min(2.5, MAP.s * k)); k = ns / MAP.s;
  MAP.tx = px - (px - MAP.tx) * k; MAP.ty = py - (py - MAP.ty) * k; MAP.s = ns; applyMap();
}
function toggleNode(id) {
  const n = MAP.vis.find((v) => v.id === id); if (!n || !n.c) return;
  const sx = n.x * MAP.s + MAP.tx, sy = n.y * MAP.s + MAP.ty;
  MAP.open.has(id) ? MAP.open.delete(id) : MAP.open.add(id);
  renderMap();
  MAP.tx = sx - n.x * MAP.s; MAP.ty = sy - n.y * MAP.s; applyMap();
}
(function mapInput() {
  const vp = $("#map-vp"), pts = new Map();
  let down = null, moved = 0, pinch = null;
  vp.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a, button")) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    vp.setPointerCapture(e.pointerId);
    if (pts.size === 1) { down = { x: e.clientX, y: e.clientY, tx: MAP.tx, ty: MAP.ty, target: e.target }; moved = 0; vp.classList.add("grabbing"); }
    if (pts.size === 2) { const [p1, p2] = [...pts.values()]; pinch = { d: Math.hypot(p1.x - p2.x, p1.y - p2.y), s: MAP.s }; moved = 99; }
  });
  vp.addEventListener("pointermove", (e) => {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 2 && pinch) {
      const [p1, p2] = [...pts.values()], r = vp.getBoundingClientRect();
      const dd = Math.hypot(p1.x - p2.x, p1.y - p2.y);
      zoomAt((pinch.s * dd / pinch.d) / MAP.s, (p1.x + p2.x) / 2 - r.left, (p1.y + p2.y) / 2 - r.top);
    } else if (down) {
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      moved = Math.max(moved, Math.abs(dx) + Math.abs(dy));
      MAP.tx = down.tx + dx; MAP.ty = down.ty + dy; applyMap();
    }
  });
  const end = (e) => {
    if (!pts.has(e.pointerId)) return;
    pts.delete(e.pointerId);
    if (pts.size < 2) pinch = null;
    if (pts.size === 0) {
      vp.classList.remove("grabbing");
      if (down && moved < 6) { const node = down.target.closest(".mnode"); if (node) toggleNode(node.dataset.id); }
      down = null;
    }
  };
  vp.addEventListener("pointerup", end);
  vp.addEventListener("pointercancel", end);
  vp.addEventListener("wheel", (e) => {
    e.preventDefault();
    const r = vp.getBoundingClientRect();
    if (e.ctrlKey || e.metaKey) zoomAt(Math.exp(-e.deltaY * 0.01), e.clientX - r.left, e.clientY - r.top);
    else { MAP.tx -= e.deltaX; MAP.ty -= e.deltaY; applyMap(); }
  }, { passive: false });
  const mid = () => ({ x: vp.clientWidth / 2, y: vp.clientHeight / 2 });
  $("#map-zoom-in").onclick = () => { const m = mid(); zoomAt(1.25, m.x, m.y); };
  $("#map-zoom-out").onclick = () => { const m = mid(); zoomAt(0.8, m.x, m.y); };
  $("#map-fit").onclick = fitMap;
  $("#map-expand").onclick = () => { const all = (n) => { if (n.c) { MAP.open.add(n.id); n.c.forEach(all); } }; GRAMMAR_MAP.forEach(all); renderMap(); fitMap(); };
  $("#map-collapse").onclick = () => { MAP.open.clear(); GRAMMAR_MAP.forEach((n) => { MAP.open.add(n.id); (n.c || []).forEach((c) => c.c && MAP.open.add(c.id)); }); renderMap(); fitMap(); };
})();

/* ---------- Practice (mixed question bank) ---------- */
const PQ = (window.PRACTICE || []).map(([q, opts, a, ex, r], id) => ({ id, q, opts, a, ex, r }));
const pstate = { group: store.get("pgroup", "all"), deck: [], pos: 0, right: 0, missed: [], answered: false, order: null };
const pGroups = () => RULE_GROUPS.map(([g]) => g).filter((g) => PQ.some((x) => GROUP_OF[x.r] === g));
function pNewDeck(items) {
  const pool = items || PQ.filter((x) => pstate.group === "all" || GROUP_OF[x.r] === pstate.group);
  pstate.deck = shuffleArr(pool.slice()); pstate.pos = 0; pstate.right = 0; pstate.missed = []; pstate.answered = false; pstate.order = null;
}
function shuffleArr(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function renderPractice() {
  $("#p-groups").innerHTML = [`<button class="chip" data-pg="all" aria-pressed="${pstate.group === "all"}">Everything</button>`]
    .concat(pGroups().map((g) => `<button class="chip" data-pg="${esc(g)}" aria-pressed="${pstate.group === g}">${esc(g)}</button>`)).join("");
  if (!pstate.deck.length) pNewDeck();
  const body = $("#practice-body"), n = pstate.deck.length;
  if (pstate.pos >= n) {
    const m = pstate.missed.length;
    body.innerHTML = `<div class="quiz done"><div class="q-hint">Round complete</div><div class="big-score">${pstate.right} / ${n}</div>
      <div class="next-row" style="justify-content:center">${m ? `<button class="btn" data-pact="missed">Redo the ${m} I missed</button>` : ""}<button class="btn ${m ? "ghost" : ""}" data-pact="new">New round</button></div></div>`;
    return;
  }
  const x = pstate.deck[pstate.pos];
  if (!pstate.order) pstate.order = shuffleArr(x.opts.map((_, i) => i));
  body.innerHTML = `<div class="quiz pq">
    <div class="quiz-top"><span>${pstate.right} correct</span><span>Question ${pstate.pos + 1} of ${n}</span></div>
    <div class="progress"><i style="width:${(pstate.pos / n) * 100}%"></i></div>
    <p class="pq-q">${pqText(x.q)}</p>
    <div class="opts pq-opts">${pstate.order.map((oi, k) => `<button class="opt" data-po="${oi}"><kbd>${k + 1}</kbd><span>${optHtml(x.opts[oi])}</span></button>`).join("")}</div>
    <div id="p-after"></div></div>`;
}
// Arabic runs inside an English question get the Arabic font
function pqText(q) { return esc(q).replace(/([\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF][\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF\s\u064B-\u0652…]*[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF])/g, '<span class="ar-in">$1</span>'); }
function pAnswer(oi) {
  if (pstate.answered) return;
  const x = pstate.deck[pstate.pos]; pstate.answered = true;
  const ok = oi === x.a; if (ok) pstate.right++; else pstate.missed.push(x);
  $$("#practice-body .opt").forEach((b) => { const j = +b.dataset.po; b.disabled = true; if (j === x.a) b.classList.add("right"); else if (j === oi) b.classList.add("wrong"); });
  $(".pq .quiz-top span").textContent = `${pstate.right} correct`;
  const r = RULE[x.r];
  $("#p-after").innerHTML = `<p class="pq-fb"><b>${ok ? "Right." : "Not quite."}</b> ${pqText(x.ex)}</p>${r ? `<a class="tl" href="#rule-${x.r}">Rule: ${esc(r.t)} →</a>` : ""}
    <div class="next-row"><button class="btn" id="p-next">Next ↵</button></div>`;
  $("#p-next").focus();
}
function pNext() { pstate.pos++; pstate.answered = false; pstate.order = null; renderPractice(); }
$("#view-practice").addEventListener("click", (e) => {
  const g = e.target.closest("[data-pg]");
  if (g) { pstate.group = g.dataset.pg; store.set("pgroup", pstate.group); pNewDeck(); renderPractice(); return; }
  const o = e.target.closest("[data-po]"); if (o) { pAnswer(+o.dataset.po); return; }
  if (e.target.closest("#p-next")) { pNext(); return; }
  const a = e.target.closest("[data-pact]");
  if (a) { if (a.dataset.pact === "missed") pNewDeck(pstate.missed.slice()); else pNewDeck(); renderPractice(); }
});
document.addEventListener("keydown", (e) => {
  if ($("#view-practice").hidden || e.target.matches("input, select, textarea")) return;
  if (/^[1-4]$/.test(e.key) && !pstate.answered) { const b = $$("#practice-body .opt")[+e.key - 1]; if (b) pAnswer(+b.dataset.po); }
  else if (e.key === "Enter" && pstate.answered) { e.preventDefault(); pNext(); }
});

/* ---------- Router ---------- */
const scrollMem = {};
let current = null;
function show(view) {
  if (current && current !== view) scrollMem[current] = window.scrollY;
  $$("[data-view]").forEach((v) => (v.hidden = v.dataset.view !== view));
  $$(".tabs a").forEach((a) => { if (a.dataset.tab === view) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  const changed = current !== view;
  current = view;
  return changed;
}
let vocabRendered = false, mapRendered = false;
function route() {
  hideTip(true);
  const h = decodeURIComponent(location.hash.slice(1)) || "qisas";
  if (h === "map") { show("map"); if (!mapRendered) { renderMap(); fitMap(); mapRendered = true; } window.scrollTo(0, 0); return; }
  if (h === "vocab") { show("vocab"); if (!vocabRendered) { renderVocab(); vocabRendered = true; } window.scrollTo(0, scrollMem.vocab || 0); return; }
  if (h === "verbs") { show("verbs"); renderConj(); window.scrollTo(0, 0); return; }
  if (h === "practice") { show("practice"); renderPractice(); window.scrollTo(0, 0); return; }
  if (h === "rules" || h.startsWith("rule-")) {
    show("rules");
    const id = h.startsWith("rule-") ? h.slice(5) : curRule;
    renderRule(RULE[id] ? id : ORDER[0]);
    window.scrollTo(0, 0);
    return;
  }
  // qisas scopes
  const wasQisas = current === "qisas";
  show("qisas");
  let scope = "story-1";
  if (h.startsWith("line-") && ALL.some((l) => lineHash(l.id) === h)) scope = h;
  else if (h.startsWith("s-") && QISAS.some((st) => st.sections.some((s) => secHash(s.id) === h))) scope = h;
  const scopeChanged = scope !== state.scope;
  state.scope = scope;
  renderQisas();
  if (scopeChanged || !wasQisas) {
    if (scopeChanged) window.scrollTo(0, 0); else window.scrollTo(0, scrollMem.qisas || 0);
  }
}
window.addEventListener("hashchange", route);
renderLegend();
route();
})();
