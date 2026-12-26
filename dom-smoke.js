// GoshtPak DOM smoke test — fake DOM, node dom-smoke.js
const fs = require("fs");
let n = 0;
function ok(cond, msg) { n++; if (!cond) { console.error("FAIL:", msg); process.exit(1); } }
function has(id, s, msg) { ok(els[id].innerHTML.includes(s) || els[id].textContent.includes(s), msg + " (missing: " + s + ")"); }

class El {
  constructor(tag) {
    this.tagName = tag; this.children = []; this.style = {}; this.className = "";
    this._innerHTML = ""; this.textContent = ""; this.value = ""; this.checked = false;
    this.selected = false; this.listeners = {};
  }
  set innerHTML(v) {
    this._innerHTML = v;
    const re = /id="([^"]+)"/g; let m;
    while ((m = re.exec(v))) { if (!els[m[1]]) els[m[1]] = new El("div"); }
  }
  get innerHTML() { return this._innerHTML; }
  appendChild(c) {
    this.children.push(c);
    if (c.selected) this.value = c.value;
    if (!this.value) this.value = c.value;
    return c;
  }
  addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
  dispatch(ev) { (this.listeners[ev] || []).forEach(fn => fn()); }
}

const html = fs.readFileSync(__dirname + "/index.html", "utf8");
const els = {};
let m; const idRe = /id="([^"]+)"/g;
while ((m = idRe.exec(html))) els[m[1]] = new El("div");
ok(Object.keys(els).length >= 20, "index.html exposes ids");
const valRe = /id="([^"]+)"[^>]*value="([^"]*)"/g;
while ((m = valRe.exec(html))) els[m[1]].value = m[2];

global.document = {
  getElementById: id => { if (!els[id]) els[id] = new El("div"); return els[id]; },
  createElement: tag => new El(tag)
};

global.GoshtPakData = require("./data.js");
global.GoshtPakLogic = require("./logic.js");
require("./app.js");

// Initial checker: Lahore mutton Rs 3,400/kg, 1kg paid, sample 900g
has("check-result", "Rs 3,400 paid vs Rs 1,440 at notified rate", "canonical totals");
has("check-result", "136.1% over", "short-weight pct over");
has("check-result", "Rs 3,778/kg effective", "effective per kg");
has("check-result", "100g short", "short grams shown");
has("check-result", "29 Nov 2026", "notified dated");
has("check-summary", "Rs 1,800 over, 112.5% over", "summary over");
has("check-summary", "Rs 3,778/kg effective", "summary short weight");
// Full weight received
els["check-grams"].value = "1000"; els["check-btn"].dispatch("click");
has("check-result", "Rs 3,400 paid vs Rs 1,600 at notified rate", "full-weight totals");
has("check-result", "112.5% over", "full-weight pct");
// Beef item: double the notified rate
els["check-item"].value = "beef-lhr"; els["check-item"].dispatch("change");
has("check-result", "100.0% over", "beef pct over");
has("check-result", "Rs 800/kg", "beef notified");
// At official rate (chicken dressed)
els["check-item"].value = "chicken-dressed-lhr"; els["check-item"].dispatch("change");
has("check-result", "AT THE BENCHMARK RATE", "at official verdict");
has("check-result", "24 Dec 2026", "chicken dated");
// Switch city to Karachi
els["check-city"].value = "karachi"; els["check-city"].dispatch("change");
has("check-result", "Rs 640", "Karachi dressed list");
has("check-result", "0316-0111712", "Karachi WhatsApp");
// National PBS benchmark
els["check-city"].value = "national"; els["check-city"].dispatch("change");
has("check-result", "PBS average", "PBS benchmark labelled");
has("check-result", "41.2% over", "shop vs PBS mutton pct");

// Planner canonical (Bushra Bibi preset)
has("plan-result", "Rs 4,238 notified vs Rs 7,638 at shops", "planner hero");
has("plan-result", "Rs 3,400", "planner difference");
has("plan-result", "80.2%", "planner pct over");
has("plan-result", "Rs 6,018", "planner PBS column");
has("checklist-progress", "0 of 7", "checklist start");
els["check-item-0"].checked = true; els["check-item-0"].dispatch("change");
has("checklist-progress", "1 of 7", "checklist progress");
// 4-week preset
els["plan-preset"].value = "bushra-4weeks"; els["plan-preset"].dispatch("change");
has("plan-result", "Rs 16,952 notified vs Rs 30,552 at shops", "4-week preset");
has("plan-result", "Rs 13,600", "4-week over");
// Dawat preset
els["plan-preset"].value = "dawat"; els["plan-preset"].dispatch("change");
has("plan-result", "Rs 12,000 notified vs Rs 25,000 at shops", "dawat preset");
has("plan-result", "Rs 18,470", "dawat PBS");

// Rates
has("rates-list", "29 Nov 2026", "Lahore dated");
has("rates-list", "17 Dec 2026", "PBS dated");
has("rates-list", "24 Dec 2026", "chicken dated");
has("rates-list", "0316-0111712", "Karachi WhatsApp in rates");
has("trend-list", "Rs 2,407.54", "PBS mutton trend");
has("trend-list", "Rs 1,285.66", "PBS beef trend");
has("trend-list", "14.59%", "mutton YoY");
has("trend-list", "Rs 537", "live vs dressed Lahore");
has("trend-list", "Rs 639", "live vs dressed Karachi");

// Spotter
has("flags-list", "Short weight", "trap 3");
has("flags-list", "Live rate quoted, dressed rate charged", "trap 5");
has("facts-strip", "29 Nov 2026", "Lahore fact");
has("facts-strip", "roughly a third", "live vs dressed fact");
const D = global.GoshtPakData;
D.quiz.forEach((q, i) => { els["quiz-" + i + (q.a ? "-true" : "-false")].checked = true; });
els["quiz-btn"].dispatch("click");
has("quiz-result", "8 of 8", "quiz perfect score");
has("quiz-result", "Rs 1,600 official", "quiz reward line");

// Tabs (Checker / Planner / Rates / Spotter)
els["tab-planner"].dispatch("click");
ok(els["section-planner"].style.display === "", "planner visible");
ok(els["section-checker"].style.display === "none", "checker hidden");
ok(els["tab-planner"].className.includes("active"), "planner tab active");
els["tab-rates"].dispatch("click");
ok(els["section-rates"].style.display === "", "rates visible");
els["tab-checker"].dispatch("click");
ok(els["section-checker"].style.display === "", "checker visible again");

// Reset
els["reset-demo"].dispatch("click");
has("check-result", "Rs 3,400 paid vs Rs 1,440 at notified rate", "reset checker");
has("plan-result", "Rs 4,238 notified vs Rs 7,638 at shops", "reset planner");
ok(els["quiz-result"].innerHTML === "", "reset quiz cleared");

// HTML honesty + structure
["SAMPLE DATA", "sample data", "unofficial",
 "abbasmomand98@gmail.com", "Rs 1,600 official. Shops charge Rs 3,400.",
 "Bushra Bibi", "Rs 4,238", "Rs 7,638", "29 Nov 2026"].forEach(s => ok(html.includes(s), "html contains " + s));
["data.js", "logic.js", "app.js", "style.css"].forEach(f => ok(html.includes(f), "html loads " + f));

console.log(n + " DOM assertions passed");
