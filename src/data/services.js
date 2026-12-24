import { process4 } from './site.js';
export const servicePages = {
  'startups-ventures': {
    seg: 'startups', title: 'Startups & Ventures', img: 'startup', h: 'Get investor-ready and plan your next stage', sub: 'We help founders design their business, prepare for investors, and establish financial systems that support sustainable growth.',
    a: ['Book a Consultation', '/book-a-consultation/'], b: ['Try the Runway Calculator', '/tools/runway/'],
    offersH: 'What we do for founders', offersSub: 'Take one service or work with us from first idea to funding round.', layout: 'rows',
    offers: [['Business model and launch', 'Idea validation, value proposition, go-to-market strategy, MVP scoping and financial planning.'], ['Investor materials', 'Market research, financial model, business plan, teaser and pitch deck that stand up to scrutiny.'], ['Fundraising guidance', 'Support with decisions, investor conversations and readiness for the next round.'], ['Ongoing finance support', 'Budgeting, cash flow management and performance reporting.']],
    tool: 'runway', toolH: 'How long will your cash last?', toolSub: 'Enter three numbers to see your runway and how much you may need to raise.', storiesH: 'Founders we have worked with', cta: 'Planning a round? Start with a 30-minute call.',
  },
  'small-medium-businesses': {
    seg: 'smes', title: 'Small & Medium Businesses', img: 'sme', h: 'Improve operations, finance and growth systems', sub: 'For growing businesses that need clear processes, better financial visibility and room to expand.',
    a: ['Book a Consultation', '/book-a-consultation/'], b: ['Compare BPO Costs', '/tools/bpo-cost/'],
    offersH: 'What we do for growing businesses', layout: 'cards',
    offers: [['Business process outsourcing', 'Hand over routine work and keep control of quality.', ['Bookkeeping and reporting', 'Budget and cash flow tracking'], 'sme'], ['Operational process design', 'Replace unclear routines with structured workflows.', ['Process maps', 'Defined responsibilities'], 'office'], ['Market expansion research', 'Test a new market or product before you invest.', ['Market and competitor study', 'Entry plan'], 'table'], ['Fundraising support', 'Get financially ready for loans or investment.', ['Financial model', 'Investor or lender documents'], 'startup']],
    tool: 'bpo-cost', toolH: 'Hire a team or outsource?', toolSub: 'Compare the monthly cost of an in-house team with BPO support.', stepsH: 'From first call to daily results', steps: process4, cta: 'Ready to fix what slows you down?',
  },
  'enterprises-corporations': {
    seg: 'enterprises', title: 'Enterprises & Corporations', img: 'enterprise', h: 'Use digital, AI and data to work smarter', sub: 'For larger companies planning change across systems, teams and processes.',
    a: ['Work With Celesta', '/work-with-celesta/'], b: ['Estimate Your ROI', '/tools/ai-roi/'],
    offersH: 'What we do for enterprises', layout: 'tiles',
    offers: [['Digital transformation', 'Strategies that modernise systems, improve customer experience and raise efficiency.'], ['AI and data solutions', 'Structured, connected data that supports faster and better-informed decisions.'], ['Operational efficiency analysis', 'A clear view of where time and money are lost, with a plan to recover them.'], ['Business process outsourcing', 'Structured support for repeat work, so your people can focus on higher-value tasks.']],
    tool: 'ai-roi', toolH: 'What could automation save?', toolSub: 'Estimate the yearly saving and see how soon the project pays for itself.', stepsH: 'How strategy turns into execution', steps: process4, cta: 'Planning a change programme?',
  },
  'government-development-organizations': {
    seg: 'government', title: 'Government & Development', img: 'government', h: 'Design programmes with evidence', sub: 'Research and advisory for public institutions and development organisations that need better programmes, systems and decisions.',
    a: ['Work With Celesta', '/work-with-celesta/'], b: ['Estimate Research Scope', '/tools/research-scope/'],
    offersH: 'What we do for public work', layout: 'rows',
    offers: [['Policy research', 'Evidence that helps teams choose, design and improve policy.', ['Research report and policy brief']], ['Impact assessment', 'A clear view of what a programme changed, and for whom.', ['Baseline, endline and impact report']], ['Social research', 'Surveys and interviews that show what communities need.', ['Survey tools, clean data and findings']], ['Digital transformation', 'Better systems for service delivery, data and reporting.', ['Digital roadmap and rollout support']]],
    tool: 'research-scope', toolH: 'How big should the study be?', toolSub: 'Estimate the sample, time and team your research may need before you write the terms of reference.', stepsH: 'How we protect quality',
    steps: [['Design', 'We agree the questions, method and sample with you first.'], ['Fieldwork', 'Trained teams collect data with daily checks.'], ['Analysis', 'We clean the data and test the findings before we report them.'], ['Review', 'You see a draft, ask questions and comment before the final report.']], cta: 'Planning a study or programme?',
  },
};
