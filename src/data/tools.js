// Calculator definitions, shared by the page markup and the browser script.
export const tk = (n) => '৳' + Math.round(n).toLocaleString('en-US');
const Z = { 90: 1.645, 95: 1.96, 99: 2.576 };

export const tools = [
  {
    slug: 'runway', who: 'For startups', title: 'Runway & Fundraising Need', page: 'Runway and fundraising need calculator',
    line: 'See how long your cash will last and how much you may need to raise.',
    fields: [
      { id: 'cash', label: 'Cash available', pre: '৳', value: 6000000 }, { id: 'spend', label: 'Monthly spending', pre: '৳', value: 650000 },
      { id: 'rev', label: 'Monthly revenue', pre: '৳', value: 150000 }, { id: 'target', label: 'Target runway', post: 'months', value: 18, max: 120 },
    ],
    how: 'Net spending is monthly spending minus monthly revenue. Runway is your cash divided by net spending. The amount to raise covers the gap between your runway and your target.',
    next: 'Many rounds take months to close, so start preparing well before cash runs low. An advisor can help you test the assumptions behind these numbers.',
    compute({ cash, spend, rev, target }) {
      const net = spend - rev;
      if (net <= 0) return { a: ['Your cash lasts', 'No limit', 'Revenue covers your spending'], b: ['You may need to raise', tk(0), 'at this pace'], chart: { title: 'Cash remaining each month', bars: Array.from({ length: 12 }, (_, i) => [i + 1, cash - net * i, false]) } };
      const m = cash / net, n = Math.min(24, Math.max(1, Math.ceil(m)));
      return {
        a: ['Your cash lasts', m >= 10 || Number.isInteger(m) ? `${Math.floor(m)} months` : `${(Math.floor(m * 10) / 10)} months`, `at ${tk(net)} net spending a month`],
        b: ['You may need to raise', tk(Math.max(0, net * target - cash)), `to reach ${target} months`],
        chart: { title: 'Cash remaining each month', bars: Array.from({ length: n }, (_, i) => [i + 1, Math.max(0, cash - net * i), m - i > 3 ? false : true]) },
      };
    },
  },
  {
    slug: 'bpo-cost', who: 'For SMEs', title: 'BPO & Operations Cost', page: 'BPO and operations cost calculator',
    line: 'Compare an in-house team with outsourced support.',
    fields: [
      { id: 'people', label: 'People needed in-house', value: 6, max: 10000 }, { id: 'salary', label: 'Average monthly salary', pre: '৳', value: 50000 },
      { id: 'over', label: 'Benefits, tools and office cost', post: '%', value: 40, max: 500 }, { id: 'quote', label: 'Monthly BPO quote', pre: '৳', value: 290000 },
    ],
    how: 'In-house cost is the number of people multiplied by salary, plus the extra percentage for benefits, tools and office space. The saving is that cost minus your BPO quote.',
    next: 'Cost is only one part of the decision. Look at quality checks, response times and who owns the process before you choose.',
    compute({ people, salary, over, quote }) {
      const own = people * salary * (1 + over / 100), d = own - quote;
      return {
        a: [d >= 0 ? 'You could save' : 'Outsourcing costs more by', tk(Math.abs(d)), 'every month'], b: [d >= 0 ? 'Saving in a year' : 'Extra cost in a year', tk(Math.abs(d) * 12), 'if costs stay the same'],
        chart: { title: 'Monthly cost', rows: [['In-house team', own, tk(own)], ['Outsourced support', quote, tk(quote)]] },
      };
    },
  },
  {
    slug: 'ai-roi', who: 'For enterprises', title: 'AI & Efficiency ROI', page: 'AI and efficiency ROI calculator',
    line: 'Estimate yearly savings and see when a project pays for itself.',
    fields: [
      { id: 'cost', label: 'Project cost', pre: '৳', value: 3000000 }, { id: 'hours', label: 'Staff hours saved each month', value: 1100, max: 1000000 },
      { id: 'rate', label: 'Cost of one staff hour', pre: '৳', value: 500 }, { id: 'run', label: 'Monthly running cost', pre: '৳', value: 50000 },
    ],
    how: 'Monthly saving is hours saved multiplied by hourly cost, minus the running cost. The project pays for itself when the total saving passes the project cost.',
    next: 'Start with one process where the hours are easy to measure. A small, proven result makes the next investment easier to approve.',
    compute({ cost, hours, rate, run }) {
      const s = hours * rate - run, pay = s > 0 ? Math.max(1, Math.ceil(cost / s)) : Infinity, n = Math.min(24, Math.max(12, pay === Infinity ? 12 : pay));
      return {
        a: ['Pays for itself', pay === Infinity ? 'Not yet' : pay === 1 ? 'Month 1' : `Month ${pay}`, s > 0 ? `saving ${tk(s)} a month` : 'running cost is higher than the saving'],
        b: ['Net result after one year', (s * 12 - cost < 0 ? '−' : '') + tk(Math.abs(s * 12 - cost)), 'after project cost'],
        chart: { title: 'Total saving by month', bars: Array.from({ length: n }, (_, i) => [i + 1, Math.max(0, s * (i + 1)), i + 1 < pay]) },
      };
    },
  },
  {
    slug: 'research-scope', who: 'For government and development', title: 'Research Scope Estimator', page: 'Research scope estimator',
    line: 'Estimate the sample, duration and team for a study.',
    fields: [
      { id: 'pop', label: 'Population size', value: 100000 }, { id: 'err', label: 'Margin of error', post: '%', value: 5, min: 1, max: 20 },
      { id: 'conf', label: 'Confidence level', options: [[90, '90%'], [95, '95%'], [99, '99%']], value: 95 }, { id: 'team', label: 'Field team size', post: 'people', value: 6, min: 1, max: 1000 },
      { id: 'perday', label: 'Interviews per person, per day', value: 5, min: 1, max: 100 },
    ],
    how: 'The sample uses the standard formula for a simple random sample, adjusted for population size. Fieldwork days are the sample divided by the interviews your team can complete each day.',
    next: 'Studies that compare regions or groups need a larger sample. Add time for design, training, analysis and review around the fieldwork.',
    compute({ pop, err, conf, team, perday }) {
      const calc = (e) => { const n0 = (Z[conf] ** 2 * .25) / (e / 100) ** 2; return Math.ceil(n0 / (1 + (n0 - 1) / Math.max(1, pop))); };
      const n = calc(err), days = Math.ceil(n / (team * perday));
      return {
        a: ['Sample size', n.toLocaleString('en-US'), 'completed interviews'], b: ['Fieldwork', `${days} ${days === 1 ? 'day' : 'days'}`, `with ${team} ${team === 1 ? 'person' : 'people'} in the field`],
        chart: { title: 'Sample needed at each margin of error', bars: [2, 3, 4, 5, 6, 7, 8, 10].map((e) => [e + '%', calc(e), e !== err]) },
      };
    },
  },
];
export const defaults = (t) => Object.fromEntries(t.fields.map((f) => [f.id, f.value]));
