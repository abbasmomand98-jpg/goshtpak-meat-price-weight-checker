// GoshtPak canonical data. Demo "today" pinned 26 Dec 2026.
// Facts as given, use ONLY these, dated:
// Lahore, 29 Nov 2026 (UrduPoint via 154news): beef selling
// Rs 1,600/kg against notified Rs 800/kg; mutton Rs 3,400/kg
// against notified Rs 1,600/kg; winter demand rising, meat
// beyond middle-class purchasing power.
// PBS SPI week ended 17 Dec 2026 (51 items, 50 markets, 17
// cities): beef with bone national average Rs 1,285.66/kg
// (shown rounded Rs 1,286), mutton Rs 2,407.54/kg (Rs 2,408);
// beef +11.06% YoY (from Rs 1,157.64), mutton +14.59% YoY
// (from Rs 2,100.99) per PBS 10 Dec summary figures.
// PBS city detail 10 Dec 2026: Lahore beef avg Rs 1,295.92
// (min 1,200 max 1,400), mutton avg Rs 2,928.23
// (2,900-3,000); Islamabad beef 1,491.13, mutton 2,853.49;
// Rawalpindi beef 1,515.94, mutton 2,803.07.
// Chicken: Lahore official Punjab poultry notification
// 24 Dec 2026: farm gate live Rs 330/kg, wholesale live
// Rs 344, retail live Rs 358, broiler meat (dressed)
// Rs 519/kg (down Rs 7 from Rs 526 on 23 Dec; meat weight
// excludes beak/crop, includes cleaned gizzard+liver).
// Karachi Commissioner list 5 Dec 2026: live retail Rs 426,
// broiler meat Rs 640/kg (without liver/gizzard),
// overcharging WhatsApp 0316-0111712. PBS live broiler
// national average Rs 393.98/kg week ended 24 Dec 2026
// (+0.98% wk, -7.27% YoY); was Rs 454.07 on 3 Dec.
// Live vs dressed: dressing removes roughly a third of the
// weight, so the dressed rate is much higher per kg than
// the live rate for the same bird. Persona is SAMPLE.
const GoshtPakData = {
  today: "2026-12-26",
  persona: { name: "Bushra Bibi", age: 45, city: "Lahore", familySize: 6 },
  canonical: {
    muttonNotified: 1600, muttonShop: 3400, muttonOver: 1800, muttonPct: 112.5,
    beefNotified: 800, beefShop: 1600, beefOver: 800, beefPct: 100,
    pbsBeef: 1286, pbsMutton: 2408,
    weeklyNotified: 4238, weeklyPbs: 6018, weeklyShop: 7638,
    weeklyOver: 3400, weeklyPct: 80.2, fourWeekOver: 13600,
    sampleGrams: 900, sampleEffectivePerKg: 3777.78,
    chickenLiveLahore: 358, chickenDressedLahore: 519
  },
  // Checker catalogue. benchmark = notified/official rate, or
  // a PBS average where labelled; null = no benchmark shown.
  cities: [
    { id: "lahore", name: "Lahore", items: [
      { id: "mutton-lhr", name: "Mutton (per kg)", benchmark: 1600, selling: 3400,
        benchmarkLabel: "notified",
        note: "notified Rs 1,600/kg vs selling Rs 3,400/kg — reported 29 Nov 2026 (UrduPoint via 154news)" },
      { id: "beef-lhr", name: "Beef (per kg)", benchmark: 800, selling: 1600,
        benchmarkLabel: "notified",
        note: "notified Rs 800/kg vs selling Rs 1,600/kg — reported 29 Nov 2026" },
      { id: "chicken-dressed-lhr", name: "Broiler meat, dressed (per kg)", benchmark: 519, selling: 519,
        benchmarkLabel: "official",
        note: "Lahore official Rs 519/kg, 24 Dec 2026 (down Rs 7 from Rs 526 on 23 Dec); excludes beak/crop, includes cleaned gizzard+liver" },
      { id: "chicken-live-lhr", name: "Chicken, live retail (per kg)", benchmark: 358, selling: 358,
        benchmarkLabel: "official",
        note: "Lahore official retail live Rs 358/kg, 24 Dec 2026 — live rate, not dressed meat" }
    ]},
    { id: "karachi", name: "Karachi", items: [
      { id: "chicken-dressed-khi", name: "Broiler meat, dressed (per kg)", benchmark: 640, selling: 640,
        benchmarkLabel: "official list",
        note: "Karachi Commissioner list 5 Dec 2026: broiler meat Rs 640/kg without liver/gizzard; overcharging WhatsApp 0316-0111712" },
      { id: "chicken-live-khi", name: "Chicken, live retail (per kg)", benchmark: 426, selling: 426,
        benchmarkLabel: "official list",
        note: "Karachi Commissioner list 5 Dec 2026: live retail Rs 426/kg — live rate, not dressed meat" }
    ]},
    { id: "national", name: "National (PBS)", items: [
      { id: "mutton-pbs", name: "Mutton — PBS national average (per kg)", benchmark: 2408, selling: 3400,
        benchmarkLabel: "PBS average",
        note: "PBS SPI week ended 17 Dec 2026: mutton Rs 2,407.54/kg (shown Rs 2,408), +14.59% YoY; selling shown is Lahore reported Rs 3,400 (29 Nov 2026)" },
      { id: "beef-pbs", name: "Beef with bone — PBS national average (per kg)", benchmark: 1286, selling: 1600,
        benchmarkLabel: "PBS average",
        note: "PBS SPI week ended 17 Dec 2026: beef with bone Rs 1,285.66/kg (shown Rs 1,286), +11.06% YoY; selling shown is Lahore reported Rs 1,600 (29 Nov 2026)" },
      { id: "broiler-live-pbs", name: "Live broiler — PBS national average (per kg)", benchmark: 393.98, selling: 393.98,
        benchmarkLabel: "PBS average",
        note: "PBS live broiler Rs 393.98/kg, week ended 24 Dec 2026 (+0.98% wk, -7.27% YoY); was Rs 454.07 on 3 Dec" }
    ]}
  ],
  // Dated rates. Every rate carries its date and source.
  rates: [
    { id: "lhr-mutton", name: "Lahore mutton — notified vs selling", date: "29 Nov 2026",
      price: 1600, note: "notified Rs 1,600/kg · selling Rs 3,400/kg (UrduPoint via 154news); winter demand rising" },
    { id: "lhr-beef", name: "Lahore beef — notified vs selling", date: "29 Nov 2026",
      price: 800, note: "notified Rs 800/kg · selling Rs 1,600/kg (UrduPoint via 154news)" },
    { id: "pbs-mutton", name: "PBS mutton — national average", date: "week ended 17 Dec 2026",
      price: 2407.54, note: "Rs 2,407.54/kg (shown Rs 2,408) · +14.59% YoY from Rs 2,100.99 · 51 items, 50 markets, 17 cities" },
    { id: "pbs-beef", name: "PBS beef with bone — national average", date: "week ended 17 Dec 2026",
      price: 1285.66, note: "Rs 1,285.66/kg (shown Rs 1,286) · +11.06% YoY from Rs 1,157.64" },
    { id: "pbs-lahore", name: "PBS Lahore averages — beef / mutton", date: "10 Dec 2026",
      price: 1295.92, note: "beef avg Rs 1,295.92 (1,200-1,400) · mutton avg Rs 2,928.23 (2,900-3,000)" },
    { id: "pbs-isb-rwp", name: "PBS Islamabad / Rawalpindi averages", date: "10 Dec 2026",
      price: 1491.13, note: "Islamabad beef Rs 1,491.13, mutton Rs 2,853.49 · Rawalpindi beef Rs 1,515.94, mutton Rs 2,803.07" },
    { id: "lhr-chicken", name: "Lahore chicken — official notification", date: "24 Dec 2026",
      price: 519, note: "farm gate live Rs 330 · wholesale live Rs 344 · retail live Rs 358 · broiler meat dressed Rs 519/kg (was Rs 526 on 23 Dec)" },
    { id: "khi-chicken", name: "Karachi chicken — Commissioner list", date: "5 Dec 2026",
      price: 640, note: "live retail Rs 426/kg · broiler meat Rs 640/kg without liver/gizzard · overcharging WhatsApp 0316-0111712" },
    { id: "pbs-broiler", name: "PBS live broiler — national average", date: "week ended 24 Dec 2026",
      price: 393.98, note: "Rs 393.98/kg (+0.98% wk, -7.27% YoY) · was Rs 454.07 on 3 Dec 2026" }
  ],
  // PBS trend points (dated).
  trend: [
    { date: "Mutton, year ago (PBS)", price: 2100.99, note: "per kg, national average" },
    { date: "Mutton, week ended 17 Dec 2026", price: 2407.54, note: "+14.59% year on year (PBS SPI)" },
    { date: "Beef with bone, year ago (PBS)", price: 1157.64, note: "per kg, national average" },
    { date: "Beef with bone, week ended 17 Dec 2026", price: 1285.66, note: "+11.06% year on year (PBS SPI)" },
    { date: "Live broiler, 3 Dec 2026 (PBS)", price: 454.07, note: "per kg, national average" },
    { date: "Live broiler, week ended 24 Dec 2026", price: 393.98, note: "+0.98% on the week, -7.27% year on year (PBS)" }
  ],
  // Planner presets: weekly basket priced notified / PBS /
  // shop. Chicken uses the Lahore official dressed rate in
  // all three columns (labelled in the note).
  presets: [
    { id: "bushra-week", label: "Bushra Bibi, Lahore — weekly basket (sample)",
      weeks: 1,
      items: [
        { name: "Mutton 1kg", kg: 1, notified: 1600, pbs: 2408, shop: 3400 },
        { name: "Beef 2kg", kg: 2, notified: 800, pbs: 1286, shop: 1600 },
        { name: "Chicken dressed 2kg", kg: 2, notified: 519, pbs: 519, shop: 519 }
      ],
      note: "sample basket: notified Rs 4,238 vs PBS Rs 6,018 vs shop Rs 7,638 a week; chicken at Lahore official Rs 519/kg (24 Dec 2026) in all three" },
    { id: "bushra-4weeks", label: "Bushra Bibi — same basket, 4 weeks (sample)",
      weeks: 4,
      items: [
        { name: "Mutton 1kg/week", kg: 1, notified: 1600, pbs: 2408, shop: 3400 },
        { name: "Beef 2kg/week", kg: 2, notified: 800, pbs: 1286, shop: 1600 },
        { name: "Chicken dressed 2kg/week", kg: 2, notified: 519, pbs: 519, shop: 519 }
      ],
      note: "sample: 4 weeks notified Rs 16,952 vs PBS Rs 24,072 vs shop Rs 30,552 — Rs 13,600 over notified" },
    { id: "dawat", label: "Wedding dawat — 5kg mutton + 5kg beef (sample)",
      weeks: 1,
      items: [
        { name: "Mutton 5kg", kg: 5, notified: 1600, pbs: 2408, shop: 3400 },
        { name: "Beef 5kg", kg: 5, notified: 800, pbs: 1286, shop: 1600 }
      ],
      note: "sample dawat basket: notified Rs 12,000 vs PBS Rs 18,470 vs shop Rs 25,000" }
  ],
  traps: [
    { title: "Mutton at Rs 3,400 against Rs 1,600 notified",
      fix: "Lahore, reported 29 Nov 2026: mutton selling Rs 3,400/kg against notified Rs 1,600 — Rs 1,800 over, 112.5%. Ask for the notified rate before the cut." },
    { title: "Beef at Rs 1,600 against Rs 800 notified",
      fix: "Same Lahore report, 29 Nov 2026: beef selling Rs 1,600/kg against notified Rs 800 — exactly double, 100% over." },
    { title: "Short weight — 900g sold as 1kg",
      fix: "Pay Rs 3,400 for a sample 900g and the real rate is Rs 3,778/kg — 11.1% extra before bone. Watch the scale settle, then re-weigh." },
    { title: "Extra bone and fat in the mutton",
      fix: "Bone and fat at mutton price is the quiet rise. Say the cut and the bone share you want before weighing, not after." },
    { title: "Live rate quoted, dressed rate charged",
      fix: "Lahore official 24 Dec 2026: retail live Rs 358/kg, broiler meat dressed Rs 519/kg. Dressing removes roughly a third of the weight — the two rates are not comparable." },
    { title: "Water-soaked chicken",
      fix: "Water sold at meat price inflates the kilo. Ask for the bird drained, and re-weigh after draining." },
    { title: "Mince mixed with fat or older meat",
      fix: "Watch your own piece go into the mincer. Mince made out of sight can carry extra fat or older meat at fresh price." },
    { title: "\"Today's rate\" from last month",
      fix: "Rates move: Lahore dressed chicken fell Rs 526 to Rs 519 in a day (23-24 Dec 2026) and PBS live broiler fell from Rs 454.07 (3 Dec) to Rs 393.98 (24 Dec). Date every rate." }
  ],
  quiz: [
    { q: "Lahore mutton was reported selling at Rs 3,400/kg against notified Rs 1,600 on 29 Nov 2026.", a: true,
      why: "UrduPoint via 154news, 29 Nov 2026: mutton Rs 3,400 vs notified Rs 1,600; beef Rs 1,600 vs Rs 800." },
    { q: "Rs 3,400 against a notified Rs 1,600 is 112.5% over.", a: true,
      why: "Rs 3,400 - Rs 1,600 = Rs 1,800 over; 1,800 / 1,600 = 112.5%." },
    { q: "900g sold as 1kg at Rs 3,400/kg still costs Rs 3,400/kg.", a: false,
      why: "Trap #3 — Rs 3,400 / 0.9kg = Rs 3,778/kg effective, 11.1% extra." },
    { q: "Lahore's official dressed chicken rate was Rs 519/kg on 24 Dec 2026.", a: true,
      why: "Punjab poultry notification 24 Dec 2026: retail live Rs 358, broiler meat dressed Rs 519 (down from Rs 526)." },
    { q: "A live rate of Rs 358/kg and a dressed rate of Rs 519/kg mean the dressed meat is overpriced.", a: false,
      why: "Trap #5 — dressing removes roughly a third of the weight, so dressed meat costs more per kg for the same bird." },
    { q: "PBS mutton averaged about Rs 2,408/kg in the week ended 17 Dec 2026.", a: true,
      why: "PBS SPI: mutton Rs 2,407.54/kg (shown Rs 2,408), +14.59% YoY; beef with bone Rs 1,285.66, +11.06% YoY." },
    { q: "Bushra Bibi (sample) pays Rs 3,400/week over notified at shop rates.", a: true,
      why: "Sample basket: shop Rs 7,638 vs notified Rs 4,238 a week = Rs 3,400 over; Rs 13,600 in 4 weeks." },
    { q: "Karachi's list put broiler meat at Rs 640/kg on 5 Dec 2026.", a: true,
      why: "Karachi Commissioner list 5 Dec 2026: live retail Rs 426, broiler meat Rs 640/kg without liver/gizzard." }
  ],
  checklist: [
    "Ask for the notified rate — Lahore mutton Rs 1,600, beef Rs 800/kg (29 Nov 2026)",
    "Name the cut and bone share before weighing",
    "Watch the scale settle — 900g is not 1kg",
    "Chicken: live or dressed? Lahore Rs 358 live vs Rs 519 dressed (24 Dec 2026)",
    "Drain soaked chicken and re-weigh",
    "Watch your piece go into the mincer",
    "Date the rate — last month's rate is not today's"
  ],
  facts: [
    "Lahore, 29 Nov 2026 (UrduPoint via 154news): beef selling Rs 1,600/kg against notified Rs 800/kg; mutton Rs 3,400/kg against notified Rs 1,600/kg; winter demand rising, meat beyond middle-class purchasing power",
    "PBS SPI week ended 17 Dec 2026 (51 items, 50 markets, 17 cities): beef with bone national average Rs 1,285.66/kg (shown Rs 1,286), mutton Rs 2,407.54/kg (shown Rs 2,408); beef +11.06% YoY from Rs 1,157.64, mutton +14.59% YoY from Rs 2,100.99",
    "PBS city detail 10 Dec 2026: Lahore beef avg Rs 1,295.92 (1,200-1,400), mutton avg Rs 2,928.23 (2,900-3,000); Islamabad beef Rs 1,491.13, mutton Rs 2,853.49; Rawalpindi beef Rs 1,515.94, mutton Rs 2,803.07",
    "Lahore chicken, official Punjab poultry notification 24 Dec 2026: farm gate live Rs 330/kg, wholesale live Rs 344, retail live Rs 358, broiler meat dressed Rs 519/kg (down Rs 7 from Rs 526 on 23 Dec; excludes beak/crop, includes cleaned gizzard+liver)",
    "Karachi Commissioner list 5 Dec 2026: live retail Rs 426/kg, broiler meat Rs 640/kg without liver/gizzard; overcharging WhatsApp 0316-0111712",
    "PBS live broiler national average Rs 393.98/kg, week ended 24 Dec 2026 (+0.98% wk, -7.27% YoY); was Rs 454.07 on 3 Dec 2026",
    "Live vs dressed: dressing removes roughly a third of the weight, so the dressed rate is much higher per kg than the live rate for the same bird",
    "Sample story: Bushra Bibi, 45, Lahore, family of 6 — weekly basket 1kg mutton + 2kg beef + 2kg chicken dressed = Rs 4,238 notified vs Rs 6,018 PBS vs Rs 7,638 shop (Rs 3,400/week over); sample 900g mutton at Rs 3,400 = Rs 3,778/kg effective"
  ]
};
if (typeof module !== "undefined") module.exports = GoshtPakData;
