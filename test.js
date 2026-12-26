// GoshtPak unit tests — node test.js
const D = require("./data.js");
const L = require("./logic.js");
let n = 0;
function eq(actual, expected, msg) {
  n++;
  if (actual !== expected) { console.error("FAIL:", msg, "got", actual, "want", expected); process.exit(1); }
}
function ok(cond, msg) { n++; if (!cond) { console.error("FAIL:", msg); process.exit(1); } }

// Canonical math (must match mockups, slides, copy).
eq(3400 - 1600, 1800, "mutton Rs 1,800 over");
eq(1800 / 1600 * 100, 112.5, "mutton 112.5% over");
eq(1600 - 800, 800, "beef Rs 800 over");
eq(800 / 800 * 100, 100, "beef 100% over (double)");
eq(1600 + 2 * 800 + 2 * 519, 4238, "weekly notified Rs 4,238");
eq(2408 + 2 * 1286 + 2 * 519, 6018, "weekly PBS Rs 6,018");
eq(3400 + 2 * 1600 + 2 * 519, 7638, "weekly shop Rs 7,638");
eq(7638 - 4238, 3400, "Rs 3,400/week over");
eq(Math.round(3400 / 4238 * 1000) / 10, 80.2, "80.2% over notified");
eq(7638 - 6018, 1620, "Rs 1,620/week over PBS");
eq(Math.round(1620 / 6018 * 1000) / 10, 26.9, "26.9% over PBS");
eq(6018 - 4238, 1780, "PBS Rs 1,780 over notified");
eq(Math.round(1780 / 4238 * 1000) / 10, 42.0, "PBS 42.0% over notified");
eq(4238 * 4, 16952, "4 weeks notified Rs 16,952");
eq(6018 * 4, 24072, "4 weeks PBS Rs 24,072");
eq(7638 * 4, 30552, "4 weeks shop Rs 30,552");
eq(30552 - 16952, 13600, "Rs 13,600 over in 4 weeks");
eq(5 * 1600 + 5 * 800, 12000, "dawat notified Rs 12,000");
eq(5 * 2408 + 5 * 1286, 18470, "dawat PBS Rs 18,470");
eq(5 * 3400 + 5 * 1600, 25000, "dawat shop Rs 25,000");
eq(Math.round(3400 / 0.9 * 100) / 100, 3777.78, "900g Rs 3,400 = Rs 3,777.78/kg");
eq(Math.round(3777.78), 3778, "shown Rs 3,778/kg");

// Checker canonical — full weight first
const check = L.checkPrice({ benchmark: 1600, paidPerKg: 3400, kg: 1, receivedGrams: 1000 });
eq(check.overPerKg, 1800, "mutton over per kg");
eq(check.pctOver, 112.5, "mutton pct over 112.5");
eq(check.paidTotal, 3400, "paid total 3400");
eq(check.benchmarkTotal, 1600, "benchmark total 1600");
eq(check.overTotal, 1800, "over total 1800");
eq(check.effectivePerKg, 3400, "full weight effective 3400");
eq(check.shortGrams, 0, "no short weight");
ok(check.verdict.includes("OVER THE BENCHMARK"), "over verdict");
const beef = L.checkPrice({ benchmark: 800, paidPerKg: 1600, kg: 2, receivedGrams: 2000 });
eq(beef.overPerKg, 800, "beef over per kg");
eq(beef.pctOver, 100, "beef 100% over");
eq(beef.paidTotal, 3200, "beef 2kg shop Rs 3,200");
eq(beef.benchmarkTotal, 1600, "beef 2kg notified Rs 1,600");
eq(beef.overTotal, 1600, "beef over total 1600");
// Short weight: sample 900g sold as 1kg
const short = L.checkPrice({ benchmark: 1600, paidPerKg: 3400, kg: 1, receivedGrams: 900 });
eq(short.effectivePerKg, 3777.78, "short-weight effective Rs 3,777.78/kg");
eq(short.shortGrams, 100, "100g short");
eq(short.benchmarkTotal, 1440, "900g at notified = Rs 1,440");
eq(short.overTotal, 1960, "over total on 900g = Rs 1,960");
eq(short.overPerKg, 2177.78, "over per kg on 900g");
eq(short.pctOver, 136.1, "136.1% over notified per effective kg");
// PBS benchmark
const pbs = L.checkPrice({ benchmark: 2408, paidPerKg: 3400, kg: 1, receivedGrams: 1000 });
eq(pbs.overPerKg, 992, "shop mutton Rs 992 over PBS");
eq(pbs.pctOver, 41.2, "41.2% over PBS mutton");
const pbsBeef = L.checkPrice({ benchmark: 1286, paidPerKg: 1600, kg: 1, receivedGrams: 1000 });
eq(pbsBeef.overPerKg, 314, "shop beef Rs 314 over PBS");
eq(pbsBeef.pctOver, 24.4, "24.4% over PBS beef");
// At / under / no benchmark / junk
eq(L.checkPrice({ benchmark: 519, paidPerKg: 519, kg: 2, receivedGrams: 2000 }).overTotal, 0, "at official chicken = 0");
ok(L.checkPrice({ benchmark: 519, paidPerKg: 519, kg: 1 }).verdict.includes("AT THE BENCHMARK"), "at verdict");
ok(L.checkPrice({ benchmark: 1600, paidPerKg: 1500, kg: 1 }).verdict.includes("UNDER"), "under verdict");
eq(L.checkPrice({ benchmark: null, paidPerKg: 3400, kg: 1 }).pctOver, null, "no benchmark = null pct");
eq(L.checkPrice({ benchmark: 0, paidPerKg: 3400, kg: 1 }).hasBenchmark, false, "zero benchmark = none");
eq(L.checkPrice({ benchmark: 1600, paidPerKg: "x", kg: null }).paidTotal, 0, "junk input safe");
eq(L.checkPrice({ benchmark: 1600, paidPerKg: 3400, kg: 1 }).receivedGrams, 1000, "grams default to kg paid");

// Weight checker canonical
const w = L.weightCheck({ paidTotal: 3400, grams: 900, benchmark: 1600 });
eq(w.effectivePerKg, 3777.78, "Rs 3,777.78/kg effective");
eq(w.shortBy, 100, "100g short of 1kg");
eq(w.overPerKg, 2177.78, "Rs 2,177.78/kg over notified");
eq(w.pctOver, 136.1, "136.1% over per effective kg");
eq(w.fairPriceForWeight, 1440, "fair 900g price Rs 1,440 at notified");
eq(L.weightCheck({ paidTotal: 3400, grams: 1000, benchmark: 1600 }).pctOver, 112.5, "full kg 112.5% over");
eq(L.weightCheck({ paidTotal: 1600, grams: 900, benchmark: 800 }).effectivePerKg, 1777.78, "900g beef Rs 1,777.78/kg");
eq(L.weightCheck({ paidTotal: 3400, grams: 0, benchmark: 1600 }).effectivePerKg, 0, "zero grams safe");
eq(L.weightCheck({ paidTotal: 3400, grams: 900, benchmark: null }).pctOver, null, "no benchmark weight pct null");

// Live vs dressed
const lhr = L.liveDressed({ livePerKg: 358, dressedPerKg: 519 });
eq(lhr.liveKgForOneDressedKg, 1.5, "1.5kg live per 1kg dressed (roughly a third removed)");
eq(lhr.liveCostForOneDressedKg, 537, "Lahore 1.5kg live = Rs 537");
eq(lhr.dressedMinusLiveCost, -18, "Lahore dressed Rs 18 under live-equivalent cost");
eq(lhr.dressedYieldFromOneLiveKg, 666.7, "~667g dressed from 1kg live");
const khi = L.liveDressed({ livePerKg: 426, dressedPerKg: 640 });
eq(khi.liveCostForOneDressedKg, 639, "Karachi 1.5kg live = Rs 639");
eq(khi.dressedMinusLiveCost, 1, "Karachi dressed Rs 1 over live-equivalent cost");

// Planner canonical
const plan = L.plannerTotals({ items: D.presets[0].items, weeks: 1 });
eq(plan.notifiedTotal, 4238, "planner notified 4238");
eq(plan.pbsTotal, 6018, "planner PBS 6018");
eq(plan.shopTotal, 7638, "planner shop 7638");
eq(plan.overNotified, 3400, "planner over notified 3400");
eq(plan.overPbs, 1620, "planner over PBS 1620");
eq(plan.pctOverNotified, 80.2, "planner 80.2% over notified");
eq(plan.pctOverPbs, 26.9, "planner 26.9% over PBS");
eq(plan.items[0].shop, 3400, "mutton line shop 3400");
eq(plan.items[1].notified, 1600, "beef line notified 1600");
eq(plan.items[2].shop, 1038, "chicken line 1038");
const plan4 = L.plannerTotals({ items: D.presets[1].items, weeks: D.presets[1].weeks });
eq(plan4.notifiedTotal, 16952, "4-week notified 16952");
eq(plan4.pbsTotal, 24072, "4-week PBS 24072");
eq(plan4.shopTotal, 30552, "4-week shop 30552");
eq(plan4.overNotified, 13600, "4-week over 13600");
const dawat = L.plannerTotals({ items: D.presets[2].items, weeks: 1 });
eq(dawat.notifiedTotal, 12000, "dawat notified 12000");
eq(dawat.pbsTotal, 18470, "dawat PBS 18470");
eq(dawat.shopTotal, 25000, "dawat shop 25000");
eq(L.plannerTotals({ items: [], weeks: 1 }).shopTotal, 0, "empty basket safe");

// Trend canonical
eq(L.trendChange(2100.99, 2407.54).diff, 306.55, "mutton YoY diff Rs 306.55");
eq(L.trendChange(2100.99, 2407.54).pct2, 14.59, "mutton +14.59% YoY");
eq(L.trendChange(1157.64, 1285.66).diff, 128.02, "beef YoY diff Rs 128.02");
eq(L.trendChange(1157.64, 1285.66).pct2, 11.06, "beef +11.06% YoY");
eq(L.trendChange(454.07, 393.98).diff, -60.09, "live broiler diff -Rs 60.09");
eq(L.trendChange(454.07, 393.98).pct, -13.2, "live broiler -13.2% since 3 Dec");
eq(L.trendChange(526, 519).diff, -7, "Lahore dressed down Rs 7");
eq(L.trendChange(0, 519).pct, 0, "zero base trend safe");

// Formatting
eq(L.rs(7638), "Rs 7,638", "rs grouping");
eq(L.rs(3400), "Rs 3,400", "rs 3400");
eq(L.rs2(2407.54), "Rs 2,407.54", "rs2 PBS mutton");
eq(L.rs2(3777.78), "Rs 3,777.78", "rs2 effective");

// Data integrity
eq(D.today, "2026-12-26", "today pinned 26 Dec 2026");
eq(D.persona.name, "Bushra Bibi", "persona name");
eq(D.persona.city, "Lahore", "persona city");
eq(D.canonical.muttonShop, 3400, "canonical mutton shop");
eq(D.canonical.weeklyShop, 7638, "canonical weekly shop");
eq(D.cities.length, 3, "3 city groups");
eq(D.cities[0].items.length, 4, "Lahore 4 items");
eq(D.cities[0].items[0].benchmark, 1600, "Lahore mutton notified in data");
eq(D.cities[0].items[2].benchmark, 519, "Lahore dressed official in data");
eq(D.cities[1].items[0].benchmark, 640, "Karachi dressed list in data");
eq(D.cities[2].items[0].benchmark, 2408, "PBS mutton rounded in data");
eq(D.rates.length, 9, "9 dated rates");
ok(D.rates.every(r => r.date && r.note), "every rate dated with note");
eq(D.trend.length, 6, "6 trend points");
eq(D.presets.length, 3, "3 planner presets");
eq(D.traps.length, 8, "8 traps");
eq(D.quiz.length, 8, "8 quiz questions");
eq(D.checklist.length, 7, "7 checklist items");
ok(D.facts.length >= 7, "grounded facts present");
ok(D.facts.join(" ").includes("29 Nov 2026"), "Lahore date in facts");
ok(D.facts.join(" ").includes("17 Dec 2026"), "PBS date in facts");
ok(D.facts.join(" ").includes("24 Dec 2026"), "chicken date in facts");
ok(D.facts.join(" ").includes("0316-0111712"), "Karachi WhatsApp in facts");
ok(D.traps[2].fix.includes("Rs 3,778"), "trap 3 effective rate");
ok(D.traps[4].fix.includes("roughly a third"), "trap 5 live vs dressed explained");

// Quiz + progress
const perfect = L.scoreQuiz(D.quiz, D.quiz.map(q => q.a));
eq(perfect.score, 8, "quiz perfect 8");
eq(perfect.total, 8, "quiz total 8");
eq(L.scoreQuiz(D.quiz, D.quiz.map(() => null)).score, 0, "quiz blank 0");
eq(L.progress(0, 7).pct, 0, "progress 0%");
eq(L.progress(7, 7).pct, 100, "progress 100%");
eq(L.progress(1, 7).pct, 14, "progress 1/7 = 14%");
eq(L.progress(0, 0).pct, 0, "progress zero total safe");

console.log(n + " unit assertions passed");
