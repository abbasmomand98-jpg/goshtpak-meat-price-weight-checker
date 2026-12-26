// GoshtPak demo wiring. "Today" is pinned to 2026-12-26 so
// the sample story (Bushra Bibi, Lahore) stays stable.
(function () {
  var D = GoshtPakData, L = GoshtPakLogic;
  var TODAY = D.today; // "2026-12-26"
  function el(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function row(name, sub, val) {
    return '<div class="row"><div><span class="name">' + esc(name) + '</span>' +
      '<div class="sub">' + esc(sub) + '</div></div><div class="val">' + esc(val) + '</div></div>';
  }

  var tabs = ["checker", "planner", "rates", "spotter"];
  tabs.forEach(function (t) {
    el("tab-" + t).addEventListener("click", function () {
      tabs.forEach(function (u) {
        el("section-" + u).style.display = u === t ? "" : "none";
        el("tab-" + u).className = "tab-btn" + (u === t ? " active" : "");
      });
    });
  });

  // Checker — city/item/price/kg/grams all recompute.
  function currentCity() {
    var id = el("check-city").value || D.cities[0].id;
    return D.cities.filter(function (c) { return c.id === id; })[0] || D.cities[0];
  }
  function currentItem() {
    var city = currentCity();
    var id = el("check-item").value || city.items[0].id;
    return city.items.filter(function (i) { return i.id === id; })[0] || city.items[0];
  }
  function fillCities() {
    el("check-city").innerHTML = D.cities.map(function (c) {
      return '<option value="' + c.id + '">' + esc(c.name) + '</option>';
    }).join("");
    el("check-city").value = D.cities[0].id;
    fillItems();
  }
  function fillItems() {
    var city = currentCity();
    el("check-item").innerHTML = city.items.map(function (i) {
      return '<option value="' + i.id + '">' + esc(i.name) + '</option>';
    }).join("");
    el("check-item").value = city.items[0].id;
    el("check-price").value = String(city.items[0].selling);
  }
  function renderCheck() {
    var city = currentCity(), item = currentItem();
    var r = L.checkPrice({
      benchmark: item.benchmark,
      paidPerKg: el("check-price").value,
      kg: el("check-kg").value,
      receivedGrams: el("check-grams").value
    });
    var big = L.rs(r.paidTotal) + " paid" +
      (r.hasBenchmark ? " vs " + L.rs(r.benchmarkTotal) + " at " +
        item.benchmarkLabel + " rate" : " — no benchmark shown");
    var body = city.name + " · " + item.name + ": " + item.note +
      ". Verdict: " + r.verdict + ".";
    var html = '<div class="hero"><p class="eyebrow">PRICE CHECK · ' +
      esc(TODAY) + '</p><div class="big">' + esc(big) + '</div><p>' +
      esc(body) + '</p></div>';
    html += row("Benchmark (" + item.benchmarkLabel + ")", item.note,
      r.hasBenchmark ? L.rs(r.benchmark) + "/kg" : "none shown");
    html += row("You paid", r.kg + "kg at " + L.rs(r.paidPerKg) + "/kg",
      L.rs(r.paidTotal));
    html += row("Weight received (sample grams)",
      r.receivedGrams + "g received" +
        (r.shortGrams > 0 ? " · " + r.shortGrams + "g short" : ""),
      L.rs(Math.round(r.effectivePerKg)) + "/kg effective");
    if (r.hasBenchmark) {
      html += row(r.overPerKg >= 0 ? "Over the benchmark" : "Under the benchmark",
        L.rs(Math.abs(r.overPerKg)) + "/kg · " + Math.abs(r.pctOver).toFixed(1) +
        "% " + (r.overPerKg >= 0 ? "over" : "under"),
        L.rs(Math.abs(r.overTotal)) + " on this purchase");
    }
    el("check-result").innerHTML = html;
    el("check-summary").textContent =
      "Canonical check: mutton Rs 3,400 vs notified Rs 1,600/kg = " +
      "Rs 1,800 over, 112.5% over. Beef Rs 1,600 vs Rs 800 = double. " +
      "Sample 900g sold as 1kg at Rs 3,400 = Rs 3,778/kg effective.";
  }
  el("check-city").addEventListener("change", function () { fillItems(); renderCheck(); });
  el("check-item").addEventListener("change", function () {
    el("check-price").value = String(currentItem().selling);
    renderCheck();
  });
  el("check-btn").addEventListener("click", renderCheck);
  ["check-price", "check-kg", "check-grams"]
    .forEach(function (id) { el(id).addEventListener("change", renderCheck); });

  // Planner — presets priced notified vs PBS vs shop.
  function fillPresets() {
    el("plan-preset").innerHTML = D.presets.map(function (p) {
      return '<option value="' + p.id + '">' + esc(p.label) + '</option>';
    }).join("");
    el("plan-preset").value = D.presets[0].id;
  }
  function currentPreset() {
    var id = el("plan-preset").value || D.presets[0].id;
    return D.presets.filter(function (x) { return x.id === id; })[0] || D.presets[0];
  }
  function renderPlan() {
    var p = currentPreset();
    var r = L.plannerTotals({ items: p.items, weeks: p.weeks });
    var big = L.rs(r.notifiedTotal) + " notified vs " + L.rs(r.shopTotal) + " at shops";
    var body = p.note + ". Difference " + L.rs(r.overNotified) +
      " over notified (" + r.pctOverNotified.toFixed(1) + "%); PBS column " +
      L.rs(r.pbsTotal) + ".";
    var html = '<div class="hero"><p class="eyebrow">WEEKLY PLANNER · ' +
      esc(TODAY) + '</p><div class="big">' + esc(big) + '</div><p>' +
      esc(body) + '</p></div>';
    r.items.forEach(function (it) {
      html += row(it.name,
        "notified " + L.rs(it.notified) + " · PBS " + L.rs(it.pbs),
        L.rs(it.shop) + " at shops");
    });
    html += row("Basket total", p.label,
      L.rs(r.notifiedTotal) + " → " + L.rs(r.shopTotal));
    html += row("Over notified", "shop minus notified",
      L.rs(r.overNotified) + " (" + r.pctOverNotified.toFixed(1) + "%)");
    el("plan-result").innerHTML = html;
    el("checklist-list").innerHTML = D.checklist.map(function (c, i) {
      return '<div class="check-item"><label><input type="checkbox" id="check-item-' + i +
        '"> ' + esc(c) + "</label></div>";
    }).join("");
    D.checklist.forEach(function (c, i) {
      el("check-item-" + i).addEventListener("change", renderProgress);
    });
    renderProgress();
  }
  function renderProgress() {
    var done = 0;
    D.checklist.forEach(function (c, i) { if (el("check-item-" + i).checked) done++; });
    var p = L.progress(done, D.checklist.length);
    el("checklist-progress").textContent = p.done + " of " + p.total +
      " before-you-buy checks done (" + p.pct + "%)";
  }
  el("plan-preset").addEventListener("change", renderPlan);
  el("plan-btn").addEventListener("click", renderPlan);

  // Rates — dated notified/PBS rates + PBS trend.
  function renderRates() {
    el("rates-list").innerHTML = D.rates.map(function (r) {
      return row(r.name + " · " + r.date, r.note, L.rs2(r.price));
    }).join("");
    el("trend-list").innerHTML = D.trend.map(function (p) {
      return row("PBS · " + p.date, p.note, L.rs2(p.price));
    }).join("");
    var lhr = L.liveDressed({ livePerKg: 358, dressedPerKg: 519 });
    var khi = L.liveDressed({ livePerKg: 426, dressedPerKg: 640 });
    el("trend-list").innerHTML +=
      row("Live vs dressed — Lahore (24 Dec 2026)",
        "1.5kg live at Rs 358 = " + L.rs(lhr.liveCostForOneDressedKg) +
        " for ~1kg dressed; official dressed Rs 519/kg",
        L.rs(lhr.dressedPerKg) + "/kg dressed") +
      row("Live vs dressed — Karachi (5 Dec 2026)",
        "1.5kg live at Rs 426 = " + L.rs(khi.liveCostForOneDressedKg) +
        " for ~1kg dressed; list dressed Rs 640/kg",
        L.rs(khi.dressedPerKg) + "/kg dressed");
  }

  // Spotter — quiz, traps, facts.
  function renderSpotter() {
    el("quiz-list").innerHTML = D.quiz.map(function (q, i) {
      return '<div class="quiz-item"><p>' + (i + 1) + ". " + esc(q.q) + "</p>" +
        '<label><input type="radio" name="quiz-' + i + '" id="quiz-' + i + '-true"> True</label> ' +
        '<label><input type="radio" name="quiz-' + i + '" id="quiz-' + i + '-false"> False</label></div>';
    }).join("");
    el("flags-list").innerHTML = D.traps.map(function (t, i) {
      return row((i + 1) + ". " + t.title, t.fix, "TRAP");
    }).join("");
    el("facts-strip").innerHTML = D.facts.map(function (f) {
      return row(f, "dated as labelled", "FACT");
    }).join("");
  }
  function renderQuiz() {
    var answers = D.quiz.map(function (q, i) {
      if (el("quiz-" + i + "-true").checked) return true;
      if (el("quiz-" + i + "-false").checked) return false;
      return null;
    });
    var r = L.scoreQuiz(D.quiz, answers);
    var html = '<div class="hero"><p class="eyebrow">SPOTTER QUIZ</p>' +
      '<div class="big">' + r.score + " of " + r.total + "</div><p>" +
      (r.score === r.total ? "Rs 1,600 official — no split rate can fool you."
        : "Check the traps below, then try again before you pay.") + "</p></div>";
    html += r.detail.map(function (d, i) {
      return row("Q" + (i + 1) + (d.ok ? " — correct" : " — not yet"), d.why, d.ok ? "OK" : "TRAP");
    }).join("");
    el("quiz-result").innerHTML = html;
  }
  el("quiz-btn").addEventListener("click", renderQuiz);

  el("reset-demo").addEventListener("click", function () {
    fillCities();
    el("check-kg").value = "1";
    el("check-grams").value = "900";
    fillPresets();
    renderCheck(); renderPlan(); renderRates(); renderSpotter();
    el("quiz-result").innerHTML = "";
  });

  fillCities();
  fillPresets();
  renderCheck(); renderPlan(); renderRates(); renderSpotter();
})();
