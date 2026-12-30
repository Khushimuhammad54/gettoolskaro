import Head from 'next/head';
import { useState } from 'react';

const fmt = (n) => 'Rs ' + Math.round(n).toLocaleString('en-PK');
const num = (v) => { const n = Number(v); return Number.isFinite(n) && n > 0 ? n : 0; };

const META = {
  zakat: {
    slug: 'zakat-calculator', title: 'Zakat Calculator Free — Nisab, No Sign-Up | GetToolsKaro',
    h1: 'Zakat Calculator', lede: 'Work out your Zakat at 2.5% on cash, gold, silver and business assets, and check the nisab before Ramadan 2027. Free, private, no sign-up.',
    desc: 'Zakat calculator free online: add cash, gold, silver and business assets, subtract debts, check nisab and see your 2.5% Zakat due. No sign-up.',
    steps: ['Add your cash and bank balance.', 'Add gold and silver weight and today\u2019s price per gram.', 'Add business stock or other zakatable assets.', 'Subtract debts you must pay now.', 'Tap Calculate to see if you reach nisab and your Zakat.'],
    faqs: [
      ['How much Zakat do I pay?', 'Zakat is 2.5% of your zakatable wealth, if it stays at or above the nisab for one lunar year.'],
      ['What is the nisab?', 'The nisab is 87.48 grams of gold (7.5 tola) or 612.36 grams of silver (52.5 tola). Many people use the silver nisab, as it is lower.'],
      ['Is Zakat due on my house or car?', 'No. Zakat is not due on your home, car or personal items. It is due on cash, gold, silver and trade goods.'],
      ['When should I pay Zakat?', 'Pay it once every lunar year, on the date your wealth first reached the nisab. Many people pay in Ramadan.'],
      ['How do I calculate Zakat on gold?', 'Weigh your gold in grams and multiply by today\u2019s price per gram. Add it to your cash and other assets. If the total reaches the nisab, Zakat is 2.5% of the total.'],
    ],
    related: [['/tools/salary-tax-calculator-pakistan/', 'Salary Tax Calculator Pakistan'], ['/tools/electricity-bill-calculator-pakistan/', 'Electricity Bill Calculator'], ['/tools/usd-to-pkr/', 'USD to PKR'], ['/tools/percentage-calculator/', 'Percentage Calculator']],
    guide: [
      ['Zakat Calculator Example: Cash, Gold and Silver', 'Example: you have Rs 800,000 cash, gold worth Rs 400,000 and silver worth Rs 50,000, and you owe Rs 50,000. Your zakatable wealth is Rs 1,200,000. If that stays at or above the nisab for one lunar year, Zakat is 2.5% of Rs 1,200,000, which is Rs 30,000.'],
      ['Prepare Your Zakat Before Ramadan 2027', 'Ramadan 2027 is expected to begin around 8 February 2027, subject to moon sighting. Many people pay Zakat in Ramadan, so list your cash, bank balance, gold, silver and business stock now. Note the date your wealth first reached the nisab. That lunar date is your Zakat date every year.'],
      ['Gold Nisab or Silver Nisab?', 'The gold nisab is 87.48 grams, or 7.5 tola. The silver nisab is 612.36 grams, or 52.5 tola. The silver nisab is lower in rupees, so more people reach it. Pick one basis and use it every year.'],
    ],
    note: 'This is a simple estimate, not a fatwa. For your exact case, ask a trusted scholar.',
  },
  electricity: {
    slug: 'electricity-bill-calculator-pakistan', title: 'Electricity Bill Calculator Pakistan — No Sign-Up',
    h1: 'Electricity Bill Calculator Pakistan', lede: 'Estimate your bijli bill from units used, with protected and unprotected slab rates. Free, no sign-up.',
    desc: 'Electricity bill calculator Pakistan free online: enter units, pick protected or unprotected, and estimate your bijli bill with slab rates. No sign-up.',
    steps: ['Read the units used on your meter or last bill.', 'Pick your category: protected, unprotected or lifeline.', 'Enter your sanctioned load in kW, if you know it.', 'Add fuel or quarterly adjustment per unit, if your bill shows it.', 'Tap Calculate for an itemised estimate.'],
    faqs: [
      ['Who is a protected consumer?', 'A home that used 200 units or less in each of the last 6 months. Protected homes pay Rs 10.54 per unit for the first 100 units and Rs 13.01 for the next 100.'],
      ['What if I use more than 200 units?', 'You become unprotected. Then every unit is charged at the higher slab rate you reach, from Rs 22.44 up to Rs 47.20 per unit.'],
      ['Why is my real bill higher?', 'Bills also add fuel adjustment, quarterly adjustment, surcharge and GST. Add the per-unit adjustment from your bill for a closer estimate.'],
      ['Which companies use these rates?', 'The uniform domestic tariff applies to LESCO, IESCO, MEPCO, FESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO and K-Electric.'],
    ],
    related: [['/tools/zakat-calculator/', 'Zakat Calculator'], ['/tools/salary-tax-calculator-pakistan/', 'Salary Tax Calculator Pakistan'], ['/tools/house-budget/', 'House Budget Maker'], ['/tools/expenditure-calculator/', 'Expenditure Calculator']],
    guide: [
      ['Electricity Bill Calculator Example: 250 Units', 'Example: an unprotected home using 250 units pays the Rs 33.10 slab rate on all 250 units. Energy alone is about Rs 8,275, before the fixed charge, fuel adjustment and GST. A protected home at 180 units pays far less, because protected rates apply per slab.'],
      ['Protected vs Unprotected: Why One Unit Matters', 'Stay at 200 units or less for six months and you stay protected, with much lower rates. Cross 200 units and you become unprotected, and the higher slab rate applies to every unit, not just the extra ones. That is why one heavy month raises bills for months after.'],
      ['LESCO, IESCO, MEPCO and K-Electric Bills', 'This estimate uses the uniform domestic tariff for LESCO, IESCO, MEPCO, FESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO and K-Electric. Copy the fuel and quarterly adjustment per unit from your last bill for a closer estimate.'],
    ],
    note: 'Estimate only, using the domestic tariff notified in S.R.O. 279(I)/2026. Your official bill is the final word.',
  },
  tax: {
    slug: 'salary-tax-calculator-pakistan', title: 'Salary Tax Calculator Pakistan 2026-27 Free Online — No Sign-Up | GetToolsKaro',
    h1: 'Salary Tax Calculator Pakistan', lede: 'See your monthly and yearly income tax on salary for 2026-27, with the new FBR slabs. Free, no sign-up.',
    desc: 'Salary tax calculator Pakistan 2026-27 free online: enter monthly salary and see FBR income tax, take-home pay and your tax slab. No sign-up needed.',
    steps: ['Enter your monthly taxable salary in rupees.', 'Tap Calculate.', 'Read your yearly tax, monthly tax and take-home pay.', 'Check which slab your salary falls in.'],
    faqs: [
      ['How much salary is tax free in Pakistan?', 'Salary up to Rs 600,000 a year, about Rs 50,000 a month, is tax free in 2026-27.'],
      ['What are the 2026-27 salary tax slabs?', '1% above Rs 600,000, then 11%, 20%, 25%, 29% and 32% in higher slabs, and 35% only above Rs 7,000,000 a year.'],
      ['Is tax charged on my full salary?', 'No. Each rate applies only to the part of salary inside that slab, plus the fixed tax from lower slabs.'],
      ['Does this cover freelance income?', 'No. This tool is for salaried income only. Business and freelance income uses different slabs.'],
      ['How much tax on Rs 100,000 monthly salary in 2026-27?', 'Rs 100,000 a month is Rs 1,200,000 a year. Tax is 1% of the Rs 600,000 above the tax-free limit, which is Rs 6,000 a year or Rs 500 a month.'],
    ],
    related: [['/tools/zakat-calculator/', 'Zakat Calculator'], ['/tools/electricity-bill-calculator-pakistan/', 'Electricity Bill Calculator'], ['/tools/house-budget/', 'House Budget Maker'], ['/tools/usd-to-pkr/', 'USD to PKR']],
    guide: [
      ['Salary Tax Calculator Pakistan 2026-27: Slab Table', 'Tax year 2026-27 runs from 1 July 2026 to 30 June 2027, under the Finance Act 2026. Up to Rs 600,000 a year: no tax. Rs 600,001 to 1,200,000: 1% above Rs 600,000. Rs 1,200,001 to 2,200,000: Rs 6,000 plus 11%. Rs 2,200,001 to 3,200,000: Rs 116,000 plus 20%. Rs 3,200,001 to 4,100,000: Rs 316,000 plus 25%. Rs 4,100,001 to 5,600,000: Rs 541,000 plus 29%. Rs 5,600,001 to 7,000,000: Rs 976,000 plus 32%. Above Rs 7,000,000: Rs 1,424,000 plus 35%.'],
      ['Example: Rs 150,000 Monthly Salary', 'Rs 150,000 a month is Rs 1,800,000 a year. Tax is Rs 6,000 plus 11% of the Rs 600,000 above Rs 1,200,000, which is Rs 72,000 a year, or Rs 6,000 a month. Take-home pay is about Rs 144,000 a month before other deductions.'],
      ['What Changed in 2026-27?', 'The Finance Act 2026 cut rates above Rs 2.2 million a year. The 35% rate now starts above Rs 7 million instead of Rs 4.1 million. The old 9% surcharge on high salary income was removed for salaried people.'],
    ],
    note: 'Estimate for salaried income in tax year 2026-27 (Finance Act 2026). Confirm with FBR or a tax advisor before filing.',
  },
  hijri: {
    slug: 'hijri-date-converter', title: 'Hijri Date Converter Free — No Sign-Up | GetToolsKaro',
    h1: 'Hijri Date Converter', lede: 'Convert any date between the Gregorian calendar and the Islamic Hijri calendar. Free, no sign-up.',
    desc: 'Free Hijri date converter: turn a Gregorian date into the Islamic date, or a Hijri date back into Gregorian. No sign-up, works on mobile.',
    steps: ['Pick a Gregorian date to see the Hijri date.', 'Or enter a Hijri day, month and year.', 'Tap Convert.', 'Read the result below.'],
    faqs: [
      ['What is today\u2019s Hijri date?', 'Open this page and today\u2019s Hijri date is shown in the result box, using the Umm al-Qura calendar.'],
      ['Why can the Hijri date differ by one day?', 'The Islamic month starts with the moon sighting. Your local date can be one day before or after the calculated date.'],
      ['How many days are in a Hijri year?', 'A Hijri year has 354 or 355 days. It is about 11 days shorter than the Gregorian year.'],
    ],
    guide: [
      ['Hijri Date Converter Example: Ramadan and Eid Dates', 'Pick 18 February 2026 in the Gregorian box. The converter shows the matching Hijri date in Ramadan 1447 AH. Use the reverse boxes to plan ahead: enter 1 Ramadan 1448 AH and the tool gives the expected Gregorian date. This helps with school holidays, office leave and family events. Treat the result as a planning date. Ramadan and Eid start with the local moon sighting, so the real first day can move by one day.'],
      ['Umm al-Qura Calendar and Moon Sighting Limits', 'This converter uses the Umm al-Qura calendar, the calculated calendar used in Saudi Arabia. Pakistan, India, Bangladesh and other countries announce months from local moon sighting. That is why your local Hijri date can differ by one day from the result here. A Hijri year has 354 or 355 days, so Islamic dates move about 11 days earlier each Gregorian year. For legal documents, write both dates and confirm with the issuing office.'],
    ],
    related: [['/tools/zakat-calculator/', 'Zakat Calculator'], ['/tools/days-calculator/', 'Days Calculator'], ['/tools/age-calculator/', 'Age Calculator'], ['/tools/word-counter/?lang=urdu', 'Word Counter (Urdu)']],
    note: 'Calculated dates can differ by one day from local moon sighting. For Ramadan and Eid, follow your local announcement.',
  },
  urdu: {
    slug: 'urdu-word-counter', title: 'Urdu Word Counter Free — No Sign-Up | GetToolsKaro',
    h1: 'Urdu Word Counter', lede: 'Count Urdu words, characters and sentences as you type. Free, private, no sign-up.',
    desc: 'Free Urdu word counter: paste Urdu text and count words, characters, sentences and reading time instantly in your browser. No sign-up.',
    steps: ['Paste or type your Urdu text.', 'Words and characters count as you type.', 'Use Clean spaces to fix extra gaps.', 'Copy the cleaned text if you need it.'],
    faqs: [
      ['Does this work with Roman Urdu?', 'Yes. Roman Urdu words are counted too. The tool also shows how much of your text is in Urdu script.'],
      ['Is my text uploaded?', 'No. Counting happens in your browser. Your text is not sent to us.'],
      ['How is reading time worked out?', 'Reading time uses about 150 words per minute, a normal speed for Urdu text.'],
    ],
    related: [['/tools/word-counter/', 'Word Counter'], ['/tools/case-converter/', 'Case Converter'], ['/tools/line-break-remover/', 'Line Break Remover'], ['/tools/hijri-date-converter/', 'Hijri Date Converter']],
    note: 'Your text stays in your browser. Nothing is uploaded or stored.',
  },
};

function salaryTax(annual) {
  const slabs = [[600000, 0, 0], [1200000, 0, 0.01], [2200000, 6000, 0.11], [3200000, 116000, 0.20], [4100000, 316000, 0.25], [5600000, 541000, 0.29], [7000000, 976000, 0.32], [Infinity, 1424000, 0.35]];
  const floors = [0, 600000, 1200000, 2200000, 3200000, 4100000, 5600000, 7000000];
  for (let i = 0; i < slabs.length; i++) {
    if (annual <= slabs[i][0]) return { tax: slabs[i][1] + (annual - floors[i]) * slabs[i][2], rate: slabs[i][2] };
  }
  return { tax: 0, rate: 0 };
}

export default function PakistanTool({ kind }) {
  const m = META[kind];
  const [v, setV] = useState({});
  const [out, setOut] = useState('');
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });
  const field = (k, label, ph, type = 'number') => (
    <div key={k}><label htmlFor={k}>{label}</label>
      <input id={k} type={type} inputMode={type === 'number' ? 'decimal' : undefined} min={type === 'number' ? '0' : undefined} step="any" placeholder={ph} value={v[k] || ''} onChange={set(k)} /></div>
  );

  function calc(e) {
    e.preventDefault();
    if (kind === 'zakat') {
      const gold = num(v.goldG) * num(v.goldPrice);
      const silver = num(v.silverG) * num(v.silverPrice);
      const total = num(v.cash) + gold + silver + num(v.assets) - num(v.debts);
      const nisab = v.basis === 'gold' ? 87.48 * num(v.goldPrice) : 612.36 * num(v.silverPrice);
      if (total <= 0) { setOut('Enter your cash, gold, silver or assets first.'); return; }
      if (!nisab) { setOut('Enter the price per gram of ' + (v.basis === 'gold' ? 'gold' : 'silver') + ' so we can work out the nisab. Your zakatable wealth is ' + fmt(total) + '.'); return; }
      setOut(total >= nisab
        ? 'Zakatable wealth: ' + fmt(total) + ' · Nisab: ' + fmt(nisab) + ' · Zakat due (2.5%): ' + fmt(total * 0.025)
        : 'Zakatable wealth: ' + fmt(total) + ' · Nisab: ' + fmt(nisab) + ' · Below nisab, so no Zakat is due on this wealth.');
    } else if (kind === 'electricity') {
      const units = num(v.units), kw = num(v.kw) || 1, extra = num(v.extra), gst = v.gst === '' || v.gst == null ? 18 : num(v.gst);
      if (!units) { setOut('Enter the units used first.'); return; }
      const cat = v.cat || 'unprotected';
      let energy = 0, fixed = 0, label = '';
      if (cat === 'protected') {
        if (units > 200) { setOut('Protected homes use 200 units or less. Pick Unprotected for ' + units + ' units.'); return; }
        energy = Math.min(units, 100) * 10.54 + Math.max(0, units - 100) * 13.01;
        fixed = kw * (units <= 100 ? 200 : 300); label = 'Protected slab rates';
      } else if (cat === 'lifeline') {
        if (units > 100) { setOut('Lifeline is only up to 100 units. Pick Protected or Unprotected.'); return; }
        energy = units * (units <= 50 ? 3.95 : 7.74); label = 'Lifeline rate';
      } else {
        const slabs = [[100, 22.44, 275], [200, 28.91, 300], [300, 33.10, 350], [400, 36.46, 400], [500, 38.95, 500], [600, 40.22, 675], [700, 41.85, 675], [Infinity, 47.20, 675]];
        const s = slabs.find((x) => units <= x[0]);
        energy = units * s[1]; fixed = kw * s[2]; label = 'Unprotected rate Rs ' + s[1] + ' per unit on all units';
      }
      const adj = units * extra;
      const sub = energy + fixed + adj;
      const tax = sub * gst / 100;
      setOut(label + ' · Energy: ' + fmt(energy) + ' · Fixed charge: ' + fmt(fixed) + (adj ? ' · Adjustments: ' + fmt(adj) : '') + ' · GST ' + gst + '%: ' + fmt(tax) + ' · Estimated bill: ' + fmt(sub + tax));
    } else if (kind === 'tax') {
      const monthly = num(v.salary);
      if (!monthly) { setOut('Enter your monthly salary first.'); return; }
      const annual = monthly * 12;
      const { tax, rate } = salaryTax(annual);
      setOut('Yearly salary: ' + fmt(annual) + ' · Yearly tax: ' + fmt(tax) + ' · Monthly tax: ' + fmt(tax / 12) + ' · Take-home per month: ' + fmt(monthly - tax / 12) + ' · Top slab rate: ' + Math.round(rate * 100) + '%');
    } else if (kind === 'hijri') {
      if (v.gdate) {
        const d = new Date(v.gdate + 'T12:00:00');
        const h = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
        setOut(d.toDateString() + ' = ' + h);
      } else if (v.hy && v.hm && v.hd) {
        // Tabular Islamic calendar to Julian day, then to Gregorian.
        const y = num(v.hy), mo = Math.min(12, Math.max(1, num(v.hm))), d = Math.min(30, Math.max(1, num(v.hd)));
        const jd = d + Math.ceil(29.5 * (mo - 1)) + (y - 1) * 354 + Math.floor((3 + 11 * y) / 30) + 1948439.5 - 1;
        const g = new Date((jd - 2440587.5) * 86400000);
        setOut(d + '/' + mo + '/' + y + ' AH is about ' + g.toUTCString().slice(0, 16) + ' (can differ by one day with moon sighting).');
      } else setOut('Pick a Gregorian date, or enter a Hijri day, month and year.');
    }
  }

  const text = v.text || '';
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const urduChars = (text.match(/[\u0600-\u06FF]/g) || []).length;
  const letters = (text.match(/\S/g) || []).length;
  const sentences = (text.match(/[.!?\u06D4]+/g) || []).length;

  const schema = {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'WebPage', dateModified: '2026-12-22', name: m.h1, url: 'https://gettoolskaro.com/tools/' + m.slug + '/' },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://gettoolskaro.com/' },
        { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://gettoolskaro.com/tools/' },
        { '@type': 'ListItem', position: 3, name: m.h1, item: 'https://gettoolskaro.com/tools/' + m.slug + '/' }] },
      { '@type': 'FAQPage', mainEntity: m.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  };

  return (
    <>
      <Head>
        <title>{m.title}</title>
        <meta name="description" content={m.desc} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href={'https://gettoolskaro.com/tools/' + m.slug + '/'} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={m.title.replace(' | GetToolsKaro', '')} />
        <meta property="og:description" content={m.desc} />
        <meta property="og:url" content={'https://gettoolskaro.com/tools/' + m.slug + '/'} />
        <meta property="og:image" content={'https://gettoolskaro.com/api/og?tool='+m.slug} />
        <meta property="og:image:alt" content={m.h1 + ' — GetToolsKaro'} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={m.title.replace(' | GetToolsKaro', '')} />
        <meta name="twitter:description" content={m.desc} />
        <meta name="twitter:image" content={'https://gettoolskaro.com/api/og?tool='+m.slug} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </Head>
      <div className="wrap">
        <div className="crumbs"><a href="/">Home</a> › <a href="/tools/">Tools</a> › {m.h1}</div>
        <h1 className="page">{m.h1}</h1>
        <p className="lede">{m.lede}</p>
        <form className="toolbox" onSubmit={calc}>
          {kind === 'zakat' && <>
            {field('cash', 'Cash and bank balance (Rs)', 'e.g. 500000')}
            {field('goldG', 'Gold you own (grams)', 'e.g. 20')}
            {field('goldPrice', 'Gold price today (Rs per gram)', 'e.g. 27000')}
            {field('silverG', 'Silver you own (grams)', 'e.g. 100')}
            {field('silverPrice', 'Silver price today (Rs per gram)', 'e.g. 350')}
            {field('assets', 'Business stock and other assets (Rs)', 'e.g. 200000')}
            {field('debts', 'Debts you must pay now (Rs)', 'e.g. 50000')}
            <label htmlFor="basis">Nisab based on</label>
            <select id="basis" value={v.basis || 'silver'} onChange={set('basis')}>
              <option value="silver">Silver nisab (612.36 g)</option>
              <option value="gold">Gold nisab (87.48 g)</option>
            </select>
          </>}
          {kind === 'electricity' && <>
            {field('units', 'Units used this month', 'e.g. 250')}
            <label htmlFor="cat">Consumer category</label>
            <select id="cat" value={v.cat || 'unprotected'} onChange={set('cat')}>
              <option value="unprotected">Unprotected (over 200 units in last 6 months)</option>
              <option value="protected">Protected (200 units or less for 6 months)</option>
              <option value="lifeline">Lifeline (100 units or less)</option>
            </select>
            {field('kw', 'Sanctioned load (kW)', 'e.g. 1')}
            {field('extra', 'Fuel + quarterly adjustment (Rs per unit, optional)', 'e.g. 4.05')}
            {field('gst', 'GST % (leave empty for 18%)', '18')}
          </>}
          {kind === 'tax' && field('salary', 'Monthly taxable salary (Rs)', 'e.g. 150000')}
          {kind === 'hijri' && <>
            {field('gdate', 'Gregorian date', '', 'date')}
            <p>Or enter a Hijri date:</p>
            {field('hd', 'Hijri day (1-30)', 'e.g. 1')}
            {field('hm', 'Hijri month (1-12)', 'e.g. 9 for Ramadan')}
            {field('hy', 'Hijri year (AH)', 'e.g. 1448')}
          </>}
          {kind === 'urdu' && <>
            <label htmlFor="text">Your Urdu text</label>
            <textarea id="text" dir="auto" placeholder="یہاں اردو متن لکھیں یا پیسٹ کریں" value={text} onChange={set('text')} />
            <button className="btn" type="button" onClick={() => setV({ ...v, text: text.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim() })}>Clean spaces</button>
          </>}
          {kind !== 'urdu' && <button className="btn" type="submit">Calculate</button>}
          {kind === 'urdu'
            ? <div className="result" style={{ display: 'block' }} aria-live="polite">Words: {words} · Characters: {text.length} · Sentences: {sentences} · Urdu script: {letters ? Math.round(urduChars / letters * 100) : 0}% · Reading time: {words ? Math.max(1, Math.ceil(words / 150)) : 0} min</div>
            : out && <div className="result" style={{ display: 'block' }} aria-live="polite">{out}</div>}
          <p>{m.note}</p>
        </form>
        <details className="guide-panel" open><summary>How to use {m.h1}</summary>
          <ol>{m.steps.map((s) => <li key={s}>{s}</li>)}</ol>
        </details>
        <details className="guide-panel"><summary>Common questions</summary>
          {m.faqs.map(([q, a]) => <div className="faq" key={q}><h3>{q}</h3><p>{a}</p></div>)}
        </details>
        {m.guide && m.guide.map(([h, t]) => <section className="block" key={h}><h2>{h}</h2><p>{t}</p></section>)}
        <section className="block"><h2>Related Tools</h2><div className="related">
          {m.related.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </div></section>
      </div>
    </>
  );
}
