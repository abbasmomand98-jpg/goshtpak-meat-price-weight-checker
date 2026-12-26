// GoshtPak pure logic — no DOM, unit-testable in Node.
// Benchmarks are notified/official rates or labelled PBS
// averages (see data.js). Persona and sample weights are
// sample data.
const GoshtPakLogic = (() => {
  function rs(n) { return "Rs " + Number(n).toLocaleString("en-US"); }
  function rs2(n) {
    return "Rs " + Number(n).toLocaleString("en-US",
      { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function num(v) { return Math.max(0, Number(v) || 0); }
  function round2(n) { return Math.round(n * 100) / 100; }
  function round1(n) { return Math.round(n * 10) / 10; }

  // Checker: price charged per kg vs notified/PBS benchmark,
  // corrected for the weight actually received.
  // Canonical: mutton Rs 3,400 vs notified Rs 1,600/kg =
  // Rs 1,800 over, 112.5%. Sample 900g received for a paid
  // 1kg at Rs 3,400 = Rs 3,777.78/kg effective.
  // benchmark = null/0 means no benchmark — nothing invented.
  function checkPrice(input) {
    const benchmark = input.benchmark == null ? null : num(input.benchmark);
    const paidPerKg = num(input.paidPerKg);
    const kg = num(input.kg);
    const receivedGrams = input.receivedGrams == null
      ? kg * 1000 : num(input.receivedGrams);
    const paidTotal = round2(paidPerKg * kg);
    const effectivePerKg = receivedGrams > 0
      ? round2(paidTotal / (receivedGrams / 1000)) : paidPerKg;
    const hasBenchmark = benchmark != null && benchmark > 0;
    const overPerKg = hasBenchmark ? round2(effectivePerKg - benchmark) : null;
    const pctOver = hasBenchmark ? round1(overPerKg / benchmark * 100) : null;
    return {
      benchmark, paidPerKg, kg, receivedGrams, hasBenchmark,
      paidTotal, effectivePerKg,
      benchmarkTotal: hasBenchmark
        ? round2(benchmark * receivedGrams / 1000) : null,
      overPerKg, pctOver,
      overTotal: hasBenchmark
        ? round2(paidTotal - benchmark * receivedGrams / 1000) : null,
      shortGrams: round1(kg * 1000 - receivedGrams),
      verdict: !hasBenchmark
        ? "NO BENCHMARK SHOWN — ASK FOR THE NOTIFIED RATE LIST"
        : overPerKg > 0
          ? "OVER THE BENCHMARK RATE — ASK FOR THE NOTIFIED RATE"
          : overPerKg < 0
            ? "UNDER THE BENCHMARK RATE — CHECK THE WEIGHT AND CUT"
            : "AT THE BENCHMARK RATE — FAIR PRICE"
    };
  }

  // Short-weight checker: what a kilo really costs.
  // Canonical: sample 900g paid as 1kg at Rs 3,400/kg =
  // Rs 3,777.78/kg, 11.1% extra, 136.1% over notified 1,600.
  function weightCheck(input) {
    const paidTotal = num(input.paidTotal);
    const grams = num(input.grams);
    const benchmark = input.benchmark == null ? null : num(input.benchmark);
    const effectivePerKg = grams > 0 ? round2(paidTotal / (grams / 1000)) : 0;
    const hasBenchmark = benchmark != null && benchmark > 0;
    const overPerKg = hasBenchmark ? round2(effectivePerKg - benchmark) : null;
    return {
      paidTotal, grams, benchmark, hasBenchmark, effectivePerKg,
      shortBy: round1(1000 - grams),
      overPerKg,
      pctOver: hasBenchmark ? round1(overPerKg / benchmark * 100) : null,
      fairPriceForWeight: hasBenchmark
        ? round2(benchmark * grams / 1000) : null
    };
  }

  // Live vs dressed chicken, explained plainly: dressing
  // removes roughly a third of the weight, so about 1.5kg
  // live yields about 1kg dressed.
  // Canonical Lahore 24 Dec 2026: live Rs 358/kg, dressed
  // Rs 519/kg. 1.5kg live = Rs 537 for ~1kg dressed.
  // Karachi 5 Dec 2026: live Rs 426, dressed Rs 640;
  // 1.5kg live = Rs 639 for ~1kg dressed.
  function liveDressed(input) {
    const livePerKg = num(input.livePerKg);
    const dressedPerKg = num(input.dressedPerKg);
    const liveKgForOneDressedKg = 1.5; // roughly a third removed
    const liveCostForOneDressedKg = round2(livePerKg * liveKgForOneDressedKg);
    return {
      livePerKg, dressedPerKg, liveKgForOneDressedKg,
      liveCostForOneDressedKg,
      dressedMinusLiveCost: round2(dressedPerKg - liveCostForOneDressedKg),
      dressedYieldFromOneLiveKg: round1(1000 / liveKgForOneDressedKg)
    };
  }

  // Planner: a basket priced notified vs PBS vs shop.
  // Canonical Bushra Bibi (sample), 1 week: notified
  // Rs 4,238, PBS Rs 6,018, shop Rs 7,638 (Rs 3,400 over,
  // 80.2%). 4 weeks: Rs 16,952 / 24,072 / 30,552.
  function plannerTotals(input) {
    const weeks = input.weeks == null ? 1 : num(input.weeks);
    const items = (input.items || []).map((it) => {
      const kg = num(it.kg);
      return {
        name: it.name, kg,
        notified: round2(num(it.notified) * kg * weeks),
        pbs: round2(num(it.pbs) * kg * weeks),
        shop: round2(num(it.shop) * kg * weeks)
      };
    });
    const sum = (key) => round2(items.reduce((a, i) => a + i[key], 0));
    const notifiedTotal = sum("notified");
    const pbsTotal = sum("pbs");
    const shopTotal = sum("shop");
    return {
      weeks, items, notifiedTotal, pbsTotal, shopTotal,
      overNotified: round2(shopTotal - notifiedTotal),
      overPbs: round2(shopTotal - pbsTotal),
      pctOverNotified: notifiedTotal > 0
        ? round1((shopTotal - notifiedTotal) / notifiedTotal * 100) : null,
      pctOverPbs: pbsTotal > 0
        ? round1((shopTotal - pbsTotal) / pbsTotal * 100) : null
    };
  }

  // Trend: change between two dated prices.
  // Canonical: PBS mutton Rs 2,100.99 -> Rs 2,407.54
  // = +14.59% YoY; beef Rs 1,157.64 -> Rs 1,285.66 = +11.06%.
  function trendChange(from, to) {
    const f = num(from), t = num(to);
    const diff = round2(t - f);
    return {
      from: f, to: t, diff,
      pct: f > 0 ? round1(diff / f * 100) : 0,
      pct2: f > 0 ? round2(diff / f * 100) : 0
    };
  }

  function scoreQuiz(quiz, answers) {
    let score = 0; const detail = quiz.map((item, i) => {
      const ok = answers[i] === item.a; if (ok) score++;
      return { ok, why: item.why };
    });
    return { score, total: quiz.length, detail };
  }
  function progress(done, totalItems) {
    return { done, total: totalItems,
      pct: totalItems ? Math.round(done / totalItems * 100) : 0 };
  }
  return { rs, rs2, checkPrice, weightCheck, liveDressed,
           plannerTotals, trendChange, scoreQuiz, progress };
})();
if (typeof module !== "undefined") module.exports = GoshtPakLogic;
