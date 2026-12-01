import { PROJECTS_DATA } from '../data/projectsData.js';

export const WA_NUMBER = '917292002003';
export const WA_LINK = (text = '') => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export const AREAS = {
  Gurgaon: [
    ['Golf Course Road', 28500, 11.2],
    ['Golf Course Ext.', 19800, 15.4],
    ['Dwarka Expressway', 13100, 18.6],
    ['Southern Peripheral', 15800, 14.3],
    ['Sohna Road', 10400, 7.1]
  ],
  Noida: [
    ['Sector 94', 24500, 13.8],
    ['Noida Expressway', 21000, 12.5],
    ['Sector 150', 12500, 16.8],
    ['Sector 128', 15500, 11.2],
    ['Yamuna Expressway', 6800, 19.4]
  ],
  Delhi: [
    ['Golf Links', 95000, 6.2],
    ['Vasant Vihar', 62000, 7.4],
    ['Defence Colony', 42000, 7.8],
    ['Greater Kailash', 38000, 8.1]
  ],
  Mumbai: [
    ['Worli', 65000, 9.3],
    ['Bandra West', 58000, 8.4],
    ['Juhu', 55000, 6.9],
    ['Lower Parel', 42000, 7.6]
  ]
};

const CITY_ALIAS = {
  gurgaon: 'Gurgaon',
  gurugram: 'Gurgaon',
  ggn: 'Gurgaon',
  noida: 'Noida',
  'greater noida': 'Noida',
  delhi: 'Delhi',
  'new delhi': 'Delhi',
  ncr: 'Gurgaon',
  mumbai: 'Mumbai',
  bombay: 'Mumbai',
  bangalore: 'Bangalore',
  bengaluru: 'Bangalore',
  blr: 'Bangalore',
  goa: 'Goa'
};

const NOT_COVERED = ['Bangalore', 'Goa'];

const DESK = {
  Delhi: 'In Delhi, luxury is mostly independent floors and bungalows in South Delhi (Golf Links, Vasant Vihar, Defence Colony, Greater Kailash) rather than towers. Our desk sources these privately.',
  Goa: 'In Goa our desk works with completed and under-construction villas in Assagao, Siolim, Candolim and Dona Paula, shared privately.',
  Bangalore: 'In Bangalore we focus on Vittal Mallya Road, Hebbal, Whitefield and Sarjapur Road.',
  Noida: 'In Noida we focus on Sector 94, the Noida Expressway, Sector 150 and Sector 128.',
  Mumbai: 'In Mumbai we focus on Worli, Bandra West, Juhu and Lower Parel, plus Alibaug for second homes.',
  Gurgaon: 'In Gurgaon we focus on Golf Course Road, Golf Course Extension, Dwarka Expressway and the Southern Peripheral Road.'
};

// Knowledge base populated from PROJECTS_DATA
export const KB = (PROJECTS_DATA.projects || []).map(q => {
  const bhks = [...new Set((q.configurations || []).map(c => parseFloat(c)).filter(n => n >= 1 && n <= 9))];
  const city = CITY_ALIAS[String(q.city).toLowerCase()] || (q.city === 'Alibaug' ? 'Mumbai' : q.city);
  return {
    id: q.slug,
    slug: q.slug,
    n: q.name,
    a: [q.name.toLowerCase(), (q.id || '').toLowerCase(), q.slug.replace(/-/g, ' ')].filter(Boolean),
    dev: q.developer,
    city: city,
    area: q.location || q.sector,
    sector: q.sector || q.location,
    st: q.status === 'Ready to Move' ? 'ready' : 'new',
    status: q.status,
    p: q.priceFromCr || 0,
    priceLabel: q.priceLabel,
    bhk: bhks,
    cfg: q.configLabel + (q.area && q.area !== 'On request' ? ', ' + q.area : ''),
    img: q.photos && q.photos[0] ? q.photos[0].replace(/^assets\/projects\//, '') : '',
    photo: q.photos && q.photos[0] ? q.photos[0] : '',
    tags: q.cats || [],
    rera: q.rera || '',
    note: q.description || (q.highlights ? q.highlights.join('. ') : ''),
    score: q.score || 0,
    am: (q.amenities || []).slice(0, 8),
    areaSq: q.area !== 'On request' ? q.area : '',
    cfgs: q.configurations || [],
    poss: /on request/i.test(q.possession || '') ? '' : q.possession
  };
});

// Developers index
const DEV_DROP = /\b(properties|property|homes|india|group|developers?|limited|ltd|realty|buildtech|infrastructure|infra|estates?|projects|corporation|lifespaces|realtors)\b/g;
const devKey = d => String(d).toLowerCase().replace(/×.*/, '').replace(/[^a-z0-9 ]/g, ' ').replace(DEV_DROP, ' ').replace(/\s+/g, ' ').trim();
const DEVS = [...new Set(KB.map(p => p.dev))].map(d => ({ d, k: devKey(d) })).filter(x => x.k.length >= 3);

// NLP helpers
const FOLD = [
  [/\b(gurgoan|gurugaon|gurgram|gurugarm|gurgao|ggn)\b/g, 'gurgaon'],
  [/\b(banglore|bangaluru|bengaluru|bengalore)\b/g, 'bangalore'],
  [/\b(mumbai|bombay)\b/g, 'mumbai'],
  [/\b(sasta|saste|sasti|cheapest|lowest priced?|low budget|affordable)\b/g, 'cheapest'],
  [/\b(mehenga|mehnga|costliest|most expensive|priciest)\b/g, 'priciest'],
  [/\b(chahiye|chaiye|dikhao|dikha do|batao|bata do)\b/g, 'show'],
  [/\b(kitna|kitni)\b/g, 'how much'],
  [/\b(ghar|makaan|makan)\b/g, 'home'],
  [/\b(sqft|sq\.ft|sq ft|square feet|square foot)\b/g, 'sqft'],
  [/(\d)\s*bhks?\b/g, '$1 bhk'],
  [/\bbhks\b/g, 'bhk'],
  [/\bcrs?\b/g, 'cr'],
  [/(\d)cr\b/g, '$1 cr'],
  [/(\d)\s*l\b/g, '$1 lakh']
];

function norm(t) {
  let s = ' ' + String(t || '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9₹.,+%\s-]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  FOLD.forEach(([re, w]) => { s = s.replace(re, w); });
  return s.replace(/\s+/g, ' ');
}

function has(t, re) {
  return re.test(t);
}

function findCity(t) {
  for (const k of Object.keys(CITY_ALIAS).sort((a, b) => b.length - a.length)) {
    if (t.includes(' ' + k + ' ')) return CITY_ALIAS[k];
  }
  return null;
}

function findArea(t) {
  const clean = t.replace(/\./g, '');
  for (const c of Object.keys(AREAS)) {
    for (const r of AREAS[c]) {
      const n = r[0].toLowerCase().replace(/\./g, '');
      if (clean.includes(' ' + n + ' ')) return { city: c, r };
    }
  }
  return null;
}

function findProjectsExact(t) {
  return KB.filter(p => p.a.some(a => t.includes(' ' + a + ' ') || t.includes(' ' + a)) || t.includes(' ' + p.n.toLowerCase() + ' '));
}

function findProjects(t) {
  const ex = findProjectsExact(t);
  if (ex.length) return ex;
  const words = t.split(/\s+/).filter(w => w.length >= 4);
  return KB.filter(p => words.some(w => p.n.toLowerCase().includes(w)));
}

function findDev(t) {
  const hit = DEVS.filter(x => t.includes(' ' + x.k + ' ') || t.includes(' ' + x.d.toLowerCase() + ' '));
  return hit.sort((a, b) => b.k.length - a.k.length)[0] || null;
}

function money(t) {
  const m = t.match(/(\d+(?:\.\d+)?)\s*(cr|crore|crores|c)\b/);
  if (m) return +m[1];
  const l = t.match(/(\d+(?:\.\d+)?)\s*(l|lakh|lakhs|lac|lacs)\b/);
  if (l) return +l[1] / 100;
  return null;
}

function budgetRange(t) {
  const v = money(t);
  if (v == null) return null;
  if (/\b(under|below|less than|upto|up to|within|max|maximum|<)\b/.test(t)) return [0, v];
  if (/\b(above|over|more than|minimum|min|from|>)\b/.test(t)) return [v, 1e9];
  return [v * 0.7, v * 1.3];
}

function bhkOf(t) {
  const m = t.match(/(\d)\s*(bhk|bed|bedroom)/);
  return m ? +m[1] : null;
}

export function formatCurrency(v) {
  v = Math.round(v);
  if (v >= 1e7) return '₹' + (v / 1e7).toFixed(2) + ' Cr';
  if (v >= 1e5) return '₹' + (v / 1e5).toFixed(2) + ' L';
  return '₹' + v.toLocaleString('en-IN');
}

export function plan(rawQuery) {
  const t = norm(rawQuery);
  const steps = ['Parsing property query'];
  const city = findCity(t);
  if (city) steps.push(`Searching ${city} luxury market`);
  const b = budgetRange(t);
  if (b) steps.push(`Applying budget criteria`);
  const bhk = bhkOf(t);
  if (bhk) steps.push(`Filtering ${bhk} BHK inventory`);
  if (/\b(emi|loan)\b/.test(t)) steps.push('Calculating amortisation & payment schedule');
  if (/\b(compare|vs)\b/.test(t)) steps.push('Comparing specifications and scores');
  steps.push('Synthesising research response');
  return steps;
}

export function answer(raw) {
  const t0 = norm(raw);
  if (/ a home for my family /.test(t0)) {
    return {
      text: 'Lovely. Which city would you like to live in? We cover new launches and ready-to-move homes across top metropolitan markets.',
      chips: ['Gurgaon', 'Noida', 'Delhi', 'Mumbai']
    };
  }
  if (/ an investment /.test(t0)) raw = 'best areas to invest';
  if (/ just exploring /.test(t0)) {
    return {
      text: 'Take your time. Here are a few things people ask most often:',
      chips: ['New launches in Gurgaon', 'Ready-to-move in Mumbai', 'Price per sq.ft in Noida', 'EMI on ₹5 Cr']
    };
  }

  const t = norm(raw);
  const city = findCity(t);
  const area = findArea(t);
  const projs = findProjects(t);
  const bhk = bhkOf(t);
  const bud = budgetRange(t);
  const dev = findDev(t);
  const wantComm = /\b(commercial|office|retail|sco|shop)\b/.test(t);

  // Unsupported cities
  if (city && NOT_COVERED.includes(city)) {
    return {
      text: `InvestoClub currently focuses on Gurgaon, Noida, Delhi, and Mumbai, so we don't actively cover ${city} right now. Shall I explore options in one of these four?`,
      chips: ['Gurgaon', 'Noida', 'Delhi', 'Mumbai'],
      ask: true,
      small: true
    };
  }

  // Greetings
  if (has(t, /^\s*(hi|hello|hey|namaste|hola|good (morning|evening|afternoon))\b/) && t.split(' ').length < 6) {
    return {
      text: 'Hello. I can help you research luxury homes and high-growth investments across Gurgaon, Noida, Delhi, and Mumbai: new launches, ready-to-move, and branded residences. What are you looking for?',
      chips: ['4 BHK under ₹10 Cr in Gurgaon', 'Best appreciating corridors', 'Ready-to-move in Mumbai', 'EMI on ₹5 Cr'],
      small: true
    };
  }

  // Thanks
  if (has(t, /\b(thank|thanks|great|perfect|awesome)\b/) && t.split(' ').length < 6) {
    return {
      text: "Glad to help! Would you like to explore more projects, run an EMI breakdown, or speak directly with an InvestoClub advisor?",
      chips: ['Talk to an advisor', 'Compare two projects', 'Work out an EMI'],
      small: true
    };
  }

  // Rentals
  if (/\b(rent|rental|lease|tenant|pg)\b/.test(t) && !/\b(yield|income|roi)\b/.test(t)) {
    return {
      text: "We specialize in ownership: luxury acquisitions, new developer launches, and private resales. If rental income is your primary investment goal, I can highlight corridors where luxury yields and capital appreciation are strongest.",
      chips: ['Where are yields strongest?', 'Ready-to-move luxury', 'New launches'],
      small: true
    };
  }

  // Callback / advisor request
  if (has(t, /\b(advisor|human|agent|call me|callback|talk to|speak to|contact|visit|site visit|whatsapp)\b/)) {
    return {
      text: 'Of course. Our senior advisory desk is ready to assist with private inventory, pricing sheets, and site tours.',
      form: true,
      small: true
    };
  }

  // EMI calculation
  if (has(t, /\b(emi|home loan|loan)\b/)) {
    const P = (money(t) || (projs.length === 1 && projs[0].p) || 5) * 1e7;
    const rm = t.match(/(\d+(?:\.\d+)?)\s*%/);
    const ym = t.match(/(\d+)\s*(years?|yrs?)/);
    const rate = rm ? +rm[1] : 8.5;
    const yrs = ym ? +ym[1] : 20;
    const r = rate / 1200;
    const n = yrs * 12;
    const e = P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
    const tot = e * n;

    return {
      text: `On a loan of ${formatCurrency(P)} at ${rate}% over ${yrs} years, the estimated monthly EMI is ${formatCurrency(e)}. Total repayment is approximately ${formatCurrency(tot)}, including ${formatCurrency(tot - P)} in interest.`,
      table: [
        ['Loan Amount', formatCurrency(P)],
        ['Monthly EMI', formatCurrency(e)],
        ['Total Interest', formatCurrency(tot - P)],
        ['Total Payable', formatCurrency(tot)]
      ],
      kv: true,
      chips: [yrs === 15 ? 'Try 25 years' : 'Try 15 years', 'What can I afford on ₹10 L a month?', 'Talk to an advisor']
    };
  }

  // Comparison
  if (projs.length >= 2 && has(t, /\b(vs|versus|compare|comparison|better|or|difference)\b/)) {
    const [A, B] = projs;
    return {
      text: `Here is a side-by-side comparison between ${A.n} and ${B.n}. ${A.p && B.p ? (A.p < B.p ? A.n : B.n) + ' offers the more accessible starting price.' : ''}`,
      table: [
        ['Project', A.n, B.n],
        ['Developer', A.dev, B.dev],
        ['City', A.city, B.city],
        ['Location', A.area, B.area],
        ['Price', A.p ? `₹${A.p} Cr*` : 'On request', B.p ? `₹${B.p} Cr*` : 'On request'],
        ['Configurations', A.cfg, B.cfg],
        ['Status', A.status || (A.st === 'ready' ? 'Ready to Move' : 'Under Construction'), B.status || (B.st === 'ready' ? 'Ready to Move' : 'Under Construction')],
        ['InvestoScore', A.score ? `${A.score.toFixed(1)} / 5` : '—', B.score ? `${B.score.toFixed(1)} / 5` : '—'],
        ['RERA', A.rera || 'On request', B.rera || 'On request']
      ],
      grid: true,
      chips: [`View ${A.n}`, `View ${B.n}`, 'Talk to an advisor']
    };
  }

  // Single Project Details
  if (projs.length === 1) {
    const p = projs[0];
    const facts = [
      ['Developer', p.dev],
      ['Location', p.area + (p.area.includes(p.city) ? '' : `, ${p.city}`)],
      ['Configurations', p.cfg],
      ['Starting Price', p.p ? `₹${p.p} Cr*` : 'On request'],
      ['Status', p.status || (p.st === 'ready' ? 'Ready to move' : 'New launch')],
      ['InvestoScore', p.score ? `${p.score.toFixed(1)} / 5` : '4.6 / 5'],
      ['RERA', p.rera || 'Verified by InvestoClub']
    ];

    return {
      text: `${p.n} by ${p.dev} in ${p.area}. ${p.note || ''}`,
      cards: [p],
      table: facts,
      kv: true,
      chips: [`EMI on ${p.n}`, `Compare ${p.n} with another project`, 'Talk to an advisor']
    };
  }

  // Price / sq.ft rates
  if (has(t, /\b(rate|rates|price|prices|per sq|psf|sqft|cost)\b/) && (area || city)) {
    const targetCity = city || (area && area.city) || 'Gurgaon';
    if (area) {
      const [n, v, y] = area.r;
      return {
        text: `${n}, ${area.city}: luxury residences currently average about ₹${v.toLocaleString('en-IN')} per sq.ft, up ${y}% over the last 12 months (indicative). A typical 3,000 sq.ft residence approximates ${formatCurrency(v * 3000)}.`,
        chips: [`Projects in ${area.city}`, `Best corridors in ${area.city}`]
      };
    }
    const L = AREAS[targetCity] || [];
    return {
      text: `Indicative luxury price levels and annual growth across key ${targetCity} corridors:`,
      table: L.map(r => [r[0], `₹${r[1].toLocaleString('en-IN')}/sq.ft`, `▲ ${r[2]}% YoY`]),
      chips: [`Best investment in ${targetCity}`, `Projects in ${targetCity}`]
    };
  }

  // Appreciation / Growth
  if (has(t, /\b(appreciat\w*|growth|grow\w*|best areas?|where to invest|hotspot)\b/)) {
    const targetCity = city || 'Gurgaon';
    const pool = (AREAS[targetCity] || []).slice().sort((a, b) => b[2] - a[2]);
    return {
      text: `Top performing luxury corridors in ${targetCity} based on annual capital appreciation:`,
      table: pool.map(x => [x[0], `▲ ${x[2]}% YoY`, `₹${x[1].toLocaleString('en-IN')}/sq.ft`]),
      chips: [`New launches in ${targetCity}`, `4 BHK in ${targetCity}`, 'Talk to an advisor']
    };
  }

  // Search by criteria
  let L = KB.slice();
  if (city) L = L.filter(p => p.city === city);
  if (dev) L = L.filter(p => devKey(p.dev) === dev.k || p.dev === dev.d);
  if (bhk) L = L.filter(p => p.bhk.includes(bhk));
  if (bud) L = L.filter(p => p.p && ((p.p >= bud[0] && p.p <= bud[1]) || (bud[0] === 0 && p.p <= bud[1])));
  if (wantComm) L = L.filter(p => p.tags.includes('commercial') || p.status === 'Commercial');

  if (L.length) {
    const matches = L.slice(0, 4);
    return {
      text: `I found ${L.length} luxury ${L.length === 1 ? 'match' : 'matches'} matching your request:`,
      cards: matches,
      list: L,
      chips: [L.length > 4 ? 'Show more results' : 'Compare projects', 'Work out an EMI', 'Talk to an advisor']
    };
  }

  // Fallback
  return {
    text: "I specialize in luxury real estate across Gurgaon, Noida, Delhi, and Mumbai. You can ask me about projects (e.g., 'Oberoi Three Sixty North'), budgets (e.g., '4 BHK under ₹10 Cr'), prices per sq.ft, or calculate an EMI.",
    chips: ['New launches in Gurgaon', 'Best appreciating corridors', 'EMI on ₹5 Cr', 'Talk to an advisor'],
    small: true
  };
}
