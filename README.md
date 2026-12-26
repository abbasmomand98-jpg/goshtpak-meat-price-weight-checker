# GoshtPak — Meat Price & Weight Checker (UX Concept)

Rs 1,600 official. Shops charge Rs 3,400.

GoshtPak is a meat price and weight checker for Pakistan. December 2026, winter + wedding season: meat is the most expensive item in a family's week, and nobody knows the real rate before the butcher names one — Lahore mutton was reported at Rs 3,400/kg against notified Rs 1,600, and beef at Rs 1,600 against Rs 800. GoshtPak checks what you were charged against the notified rate and PBS averages, weighs what you actually got, plans a family's week, and spots the 8 traps.

**Live demo:** https://abbasmomand98-jpg.github.io/goshtpak-meat-price-weight-checker/
**Code:** https://github.com/abbasmomand98-jpg/goshtpak-meat-price-weight-checker
Behance case study: https://www.behance.net/gallery/260483853/GoshtPak-Meat-Price-Weight-Checker-(UX-Concept)

## The sample story

Bushra Bibi, 45, Lahore — family of 6 (sample persona; an illustrative proto-persona, not an interviewed participant). Her weekly basket and the sample 900g weight are sample data too.

| Bushra Bibi's week (sample) | GoshtPak |
|---|---|
| 1kg mutton + 2kg beef + 2kg chicken dressed at notified/official rates | **Rs 4,238/week** |
| Same basket at PBS national averages (mutton/beef) | Rs 6,018/week |
| Same basket at shop rates | Rs 7,638 — **Rs 3,400/week over** (80.2%) |
| Same basket over 4 weeks | Rs 16,952 notified vs Rs 30,552 shop — **Rs 13,600 over** |
| Mutton per kg: Rs 3,400 vs notified Rs 1,600 | Rs 1,800 over, **112.5% over** (beef Rs 1,600 vs Rs 800 = double) |
| Sample 900g sold as 1kg at Rs 3,400/kg | **Rs 3,778/kg effective** — 11.1% extra before bone |
| Wedding dawat (sample): 5kg mutton + 5kg beef | Rs 12,000 notified vs Rs 25,000 shop |

## Honesty note

Bushra Bibi, her weekly basket and the sample 900g weight are **sample data**, labelled sample everywhere they appear. Every real rate is dated and sourced below. PBS figures are national averages (51 items, 50 markets, 17 cities) and are labelled as averages, not official rates; chicken is held at the Lahore official dressed rate in the planner and that is stated next to the totals. Unofficial UX concept, not affiliated with PBS or any price authority.

Grounded facts used (sources with dates):

- Lahore, **29 Nov 2026** (UrduPoint via 154news): beef selling Rs 1,600/kg against notified Rs 800/kg; mutton Rs 3,400/kg against notified Rs 1,600/kg; winter demand rising, meat beyond middle-class purchasing power.
- PBS SPI week ended **17 Dec 2026** (51 items, 50 markets, 17 cities): beef with bone national average Rs 1,285.66/kg (shown rounded Rs 1,286), mutton Rs 2,407.54/kg (shown Rs 2,408); beef +11.06% YoY from Rs 1,157.64, mutton +14.59% YoY from Rs 2,100.99 (PBS 10 Dec summary figures).
- PBS city detail **10 Dec 2026**: Lahore beef avg Rs 1,295.92 (1,200–1,400), mutton avg Rs 2,928.23 (2,900–3,000); Islamabad beef Rs 1,491.13, mutton Rs 2,853.49; Rawalpindi beef Rs 1,515.94, mutton Rs 2,803.07.
- Lahore chicken, official Punjab poultry notification **24 Dec 2026**: farm gate live Rs 330/kg, wholesale live Rs 344, retail live Rs 358, broiler meat (dressed) Rs 519/kg — down Rs 7 from Rs 526 on 23 Dec; meat weight excludes beak/crop, includes cleaned gizzard+liver.
- Karachi Commissioner list **5 Dec 2026**: live retail Rs 426/kg, broiler meat Rs 640/kg without liver/gizzard; overcharging WhatsApp 0316-0111712.
- PBS live broiler national average Rs 393.98/kg, week ended **24 Dec 2026** (+0.98% wk, −7.27% YoY); was Rs 454.07 on 3 Dec.
- Live vs dressed: dressing removes roughly a third of the weight, so the dressed rate is much higher per kg than the live rate for the same bird — about 1.5kg live yields about 1kg dressed.
- Sample story (**SAMPLE**): Bushra Bibi, 45, Lahore, family of 6; weekly basket 1kg mutton + 2kg beef + 2kg chicken dressed; sample received weight 900g.

## How it works

Pure HTML/CSS/JS, no frameworks, no build step. Open `index.html` and it runs.

- `data.js` — all canonical data in one place: the persona, the city/item catalogue (notified/official benchmark or a labelled PBS average), dated rates, the PBS trend, planner presets, the 8 traps, quiz, checklist and grounded facts with sources/dates. Every number on the page comes from here or from `logic.js`.
- `logic.js` — pure functions with no DOM access: `checkPrice({benchmark, paidPerKg, kg, receivedGrams})` (effective per-kg rate after short weight, Rs and % over, verdict), `weightCheck({paidTotal, grams, benchmark})` (what a kilo really costs), `liveDressed({livePerKg, dressedPerKg})` (why dressed costs more per kg — roughly a third of the weight is removed), `plannerTotals({items, weeks})` (a basket priced notified vs PBS vs shop), `trendChange(from, to)`, `scoreQuiz(...)`, `progress(...)`, and `rs(n)` / `rs2(n)` rupee formatting with Western number grouping. Because it is pure, Node can test it directly.
- `app.js` — page wiring only: tab switching (Checker, Planner, Rates, Spotter), city/item/preset selects, rendering from the data, and recomputing on every input change. "Today" is pinned to 2026-12-26 so the sample story stays stable.
- `index.html` / `style.css` — semantic sections per tab, deep maroon `#7F1D1D` and butcher red `#991B1B` on warm paper `#FDF8F3`, red `#DC2626` warnings, leaf green verdict `#15803D`, dark outro `#1C1917`.
- `test.js` — unit tests for the logic and canonical math. Run `node test.js`.
- `dom-smoke.js` — a fake-DOM smoke test that loads the real `app.js`, simulates clicks, city/preset switches and edits, and checks the rendered figures. Run `node dom-smoke.js`.

## What you can learn from this project

- **Three rates, one truth problem.** Notified Rs 1,600, PBS average Rs 2,408, shop Rs 3,400 — GoshtPak never merges them into one "price"; each column is labelled with what it is and when it was measured.
- **Percentages make overcharging visible.** "Rs 1,800 more" is abstract; "112.5% over the notified rate" is a verdict. One division — over ÷ benchmark — does it.
- **Short weight is a hidden price rise.** 900g sold as 1kg at Rs 3,400/kg really costs Rs 3,778/kg. Modelling `receivedGrams` next to `kg` paid for is the whole trap, in one input.
- **Live ≠ dressed.** Dressing removes roughly a third of the bird, so Rs 358/kg live and Rs 519/kg dressed can both be official. `liveDressed` shows the 1.5kg-live ≈ 1kg-dressed maths instead of letting the two rates look like a scam — or hide one.
- **Averages are not official rates.** PBS numbers are labelled "PBS average" everywhere, with their week and sample (51 items, 50 markets, 17 cities), so a benchmark never pretends to be a notification.
- **Weekly gaps compound.** Rs 3,400 a week is Rs 13,600 in 4 weeks — the planner exists to make that multiplication impossible to unsee, wedding dawat included.
- **Label sample data as sample.** The persona, basket and 900g weight are invented for the concept and say so next to every figure; the notified rates and PBS averages are real and dated.
- **A fake DOM can smoke-test real wiring.** `dom-smoke.js` builds just enough DOM to run `app.js` and click through it — no dependencies.

## Fork it

Fork this repo and adapt the pattern to your own local problem: swap `data.js` for your district's notified rate list, your staple (atta, milk, LPG, sabzi), and your local traps; keep the checker → planner → rates → spotter structure; write your own canonical story with real, dated, labelled figures; and keep the honesty notes (sample data, dated prices, averages labelled as averages) next to every number. If your town's pain is paying Rs 3,400 for meat notified at Rs 1,600 because nobody knows the rate — the pattern travels.

Available for new projects: abbasmomand98@gmail.com
