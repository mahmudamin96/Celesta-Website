// ─────────────────────────────────────────────────────────────
// Everything Celesta needs to confirm or change lives in this file.
// null = not supplied yet. The site shows a [bracketed] note instead.
// ─────────────────────────────────────────────────────────────
export const site = {
  name: 'Celesta',
  email: 'info@celestaadvisory.com',
  phone: '+880 1612 345678', // SAMPLE, replace before launch
  whatsapp: '+880 1612 345678', // SAMPLE, replace before launch (with country code)
  whatsappText: 'Hello Celesta, I would like to talk about my business.', // message ready to send when the chat opens
  hours: 'Sun–Thu, 10 AM – 6 PM',
  openDays: [0, 1, 2, 3, 4], openFrom: 10, openTo: 18, // same hours for the chat window, Dhaka time (0 = Sunday)
  address: 'House 11B, Road 30, Gulshan Ave, Dhaka, Bangladesh',
  linkedin: 'https://www.linkedin.com/company/ontik-advisory',
  facebook: 'https://www.facebook.com/ontikadvisory',
  privacyDate: '1 January 2027', privacySample: true, // SAMPLE DATE: set the real effective date, then remove privacySample
  introVideo: null, // e.g. a YouTube embed link: 'https://www.youtube-nocookie.com/embed/ID'
  // Paste a form service URL (Formspree, Basin, your own API…) and every form posts to it.
  // While it is null, forms open a ready-written email to `email` instead.
  formEndpoint: null,
};
export const waBase = site.whatsapp ? `https://wa.me/${String(site.whatsapp).replace(/\D/g, '')}` : null;
export const waLink = waBase && `${waBase}?text=${encodeURIComponent(site.whatsappText)}`;
if (import.meta.env?.PROD && import.meta.env.SSR && [site.phone, site.whatsapp].some((n) => /1612\D*345678$/.test(n ?? ''))) console.warn('\n[Celesta] The phone or WhatsApp number is still the sample. Set `phone` and `whatsapp` in src/data/site.js before launch.\n');

export const nav = [
  ['Home', '/'], ['About Us', '/about-us/'], ['Services', '/services/'], ['Case Studies', '/case-studies/'],
  ['Insights', '/insights/'], ['Tools', '/tools/'], ['Events', '/events/'], ['Contact Us', '/contact-us/'],
];

export const segments = [
  { key: 'startups', href: '/services/startups-ventures/', title: 'Startups & Ventures', short: 'Startups', img: 'startup', line: 'Get investor-ready and plan your next stage.' },
  { key: 'smes', href: '/services/small-medium-businesses/', title: 'Small & Medium Businesses', short: 'SME', img: 'sme', line: 'Improve operations, finance, and growth systems.' },
  { key: 'enterprises', href: '/services/enterprises-corporations/', title: 'Enterprises & Corporations', short: 'Enterprises', img: 'enterprise', line: 'Use digital, AI, and data to work smarter.' },
  { key: 'government', href: '/services/government-development-organizations/', title: 'Government & Development', short: 'Government & Development', img: 'government', line: 'Design research and impact programmes with evidence.' },
];

export const services = [
  { title: 'Business Readiness & Fundraising', line: 'Prepare your business model, pitch, and funding path.', img: 'startup', href: segments[0].href, for: ['Startups', 'SMEs'] },
  { title: 'Operations & BPO', line: 'Build smoother processes, finance support, and scalable operations.', img: 'sme', href: segments[1].href, for: ['SMEs', 'Enterprises'] },
  { title: 'Digital, AI & Data', line: 'Use technology and data to improve decisions and efficiency.', img: 'enterprise', href: segments[2].href, for: ['Enterprises', 'Government'] },
  { title: 'Research & Impact', line: 'Understand markets, communities, and programme results with evidence.', img: 'government', href: segments[3].href, for: ['Government'] },
];

export const logos = [['l1', 'Inovace Technologies'], ['l2', 'Homerun'], ['l5', 'Paperless'], ['l6', 'FitMate'], ['l-lazychat', 'LazyChat'], ['l-ontik', 'Ontik Technology'], ['l-friendpay', 'FriendPay'], ['l3', 'Bangla Shikhi'], ['l4', 'Checkbox']];

export const steps = [
  ['Book a Consultation', 'Choose a 30-minute slot inside the website.'],
  ['Discuss Fit', 'Share your goals, challenge, and timeline.'],
  ['Build the Plan', 'Agree on scope, priorities, and next steps.'],
  ['Execute & Improve', 'Work with Celesta and track progress.'],
];

export const process4 = [
  ['Discovery Call', 'We discuss your goals, challenge and timeline.'],
  ['Assessment & Requirement Mapping', 'We review how things work today and what you need.'],
  ['Scope Definition & Planning', 'We agree the plan, priorities, team and schedule.'],
  ['Execution & Ongoing Support', 'We do the work with your team and track progress.'],
];

export const faqs = [
  ['Who can work with Celesta?', 'Startups, SMEs, enterprises, and government or development organisations.'],
  ['What happens in the first consultation?', 'We discuss your goals, current challenge, and whether Celesta is the right fit.'],
  ['I have a general question. Where should I go?', 'Use Contact Us for general questions. Use Work With Celesta for project or partnership interest.'],
  ['Can I book online?', 'Yes. Choose a 30-minute consultation slot directly inside the website.'],
];

// Outside advisors, as listed on celestaadvisory.com/about-us
// Optional for each: img (photo name in public/img), pos (which part of the photo to centre), link (LinkedIn page) and a fuller role. Cards show initials until img is set.
export const advisors = [
  { name: 'Mahmuda Islam', role: 'Advisor', img: 'mahmuda', pos: '60% 0', link: 'https://www.linkedin.com/in/mahmuda-islam-b5164b161/' },
  { name: 'Farjad Ahmed', role: 'Advisor', img: 'farjad', pos: '72% 0', link: 'https://www.linkedin.com/in/a-farjad-ahmed-63807b34/' },
  { name: 'Tahmeed Abdullah', role: 'Advisor', img: 'tahmeed', pos: '47% 0', link: 'https://www.linkedin.com/in/muhammad-tahmeed-abdullah/' },
  { name: 'Anis Rahman', role: 'Advisor', img: 'anis', pos: '55% 0', link: 'https://www.linkedin.com/in/anisrahman/' },
  { name: 'Md. Mubir Mahmud Chowdhury', role: 'Advisor', img: 'mubir', pos: '47% 0', link: 'https://www.linkedin.com/in/mubir/' },
];

export const team = [
  { slug: 'radin-ahmed', name: 'Radin Ahmed', role: 'Chief Executive Officer', img: 'radin', linkedin: 'https://www.linkedin.com/in/radin-ahmed/',
    intro: 'Radin leads Celesta, a Dhaka-based advisory firm that helps startups, SMEs, enterprises and public institutions with strategy, finance, operations and digital change.',
    bio: ['As Chief Executive Officer, Radin leads a team that brings together research, strategy and execution. Celesta works alongside founders and leadership teams, asks the right questions and helps turn a vision into a structured path forward.', 'The firm’s fundraising work covers market research, financial models, business plans and investor pitch decks. FitMate, Tipsoi and LazyChat have all raised investment with Celesta’s support.'] },
  { slug: 'tanvir-mahmud', name: 'Tanvir Mahmud', role: 'Chief Operating Officer', img: 'tanvir', linkedin: 'https://www.linkedin.com/in/tanvir-mahmud-5285031a9/',
    sampleBio: true, bio: ['As Chief Operating Officer, Tanvir looks after how Celesta’s projects run, from planning and team workload to delivery and follow-up.', 'Clients can talk to Tanvir about project timelines, how our teams work together and ways to improve day-to-day operations.'] },
  { slug: 'aysha-sobhan', name: 'Aysha Sobhan', role: 'Business Consultant', img: 'aysha', linkedin: 'https://www.linkedin.com/in/aysha-sobhan-97813b1a7/',
    sampleBio: true, bio: ['As a Business Consultant, Aysha works with clients to understand their goals and turn them into practical plans. Aysha also writes for Celesta Insights, including our startup fundraising checklist.', 'Clients can talk to Aysha about preparing for investors, business planning and the documents a fundraising round needs.'] },
  { slug: 'rabiul-islam', name: 'Rabiul Islam', role: 'Business Consultant', img: 'rabiul', linkedin: 'https://www.linkedin.com/in/rabiulislam-buet/',
    sampleBio: true, bio: ['As a Business Consultant, Rabiul works with clients to find what is slowing a business down and agree on clear next steps.', 'Clients can talk to Rabiul about business planning, process improvement and getting ready for growth.'] },
  { slug: 'anika-tasnim', name: 'Anika Tasnim', role: 'Business Analyst', img: 'anika', linkedin: 'https://www.linkedin.com/in/anika-tasnim-194906207/',
    sampleBio: true, bio: ['As a Business Analyst, Anika supports client projects with research and analysis, so that recommendations rest on evidence.', 'Clients can talk to Anika about market research, data analysis and what the numbers mean for their next decision.'] },
];

const D = ['Market research report', 'Financial model', 'Investor journey map', 'Business plan', 'Investment teaser', 'Investor pitch deck'];
export const cases = [
  { slug: 'fitmate', segment: 'startups', client: 'FitMate', img: 'fitmate', title: 'FitMate’s Second Wind: Reinventing the Narrative to Raise Bigger', sub: 'How a gym-access startup changed its business model and still raised institutional funding.',
    problem: 'A new business model needed a new investor story.', work: 'Research, financial model, plan and pitch deck.', result: 'Secured $2M in institutional investment.',
    figure: '$2M', figureNote: 'secured in institutional investment', service: 'Fundraising support', duration: '3 months, then a second engagement', deliverables: D,
    long: ['FitMate brings gyms together under one subscription. Celesta first prepared its investor materials for early-stage funding. Six months later the founders redefined the business model, so the original story no longer fitted.', 'Our team ran new workshops, repeated the market analysis for the new customer segments and rebuilt the financial model, investor journey, business plan, teaser and pitch deck from scratch.', 'FitMate raised institutional funding, giving it the runway to expand operations and improve the platform.'] },
  { slug: 'tipsoi', segment: 'startups', client: 'Tipsoi', img: 'tipsoi', title: 'Tipsoi’s Strategic Leap: From Vision to $100K Backing', sub: 'How a biometric workforce startup prepared for international investment.',
    problem: 'Strong product, but no clear route to early-stage funding.', work: 'Strategy sessions, research, financial model and pitch deck.', result: 'Joined Accelerating Asia 2025 and secured $100K.',
    figure: '$100K', figureNote: 'secured as part of the Accelerating Asia 2025 Cohort', service: 'Fundraising support', duration: '3.5 months', deliverables: ['Strategic support', ...D],
    long: ['Tipsoi offers AI-powered attendance and productivity tracking for large organisations. The product and technology were strong, but the founders needed support to navigate early-stage funding and position the company for international investors.', 'Celesta ran strategy sessions and workshops with the founding team. Together they refined the business model, the go-to-market approach and the way the product makes money. Those decisions shaped the research, the financial model and every investor document.', 'Tipsoi was accepted into the Accelerating Asia 2025 Cohort and secured $100,000 in investment. The team also gained access to mentorship and a base for further fundraising.'],
    quote: ['Their strategic guidance and investor-ready support helped us get selected for Accelerating Asia Cohort 11.', 'Kazi Fahmid Hasan', 'Asst. Manager, Business Development, Inovace Technologies'] },
  { slug: 'lazychat', segment: 'startups', client: 'LazyChat', img: 'lazychat', title: 'From Concept to Capital: LazyChat’s Investor-Ready Transformation', sub: 'How an AI customer support startup met the expectations of US angel investors.',
    problem: 'Documents fell short of what US angel investors expect.', work: 'Fundraising support from strategy through to materials.', result: 'Secured $50K in angel investment from the US.',
    figure: '$50K', figureNote: 'secured from a US-based angel investor', service: 'Fundraising support and advisory', duration: '3 months, then ongoing advice', deliverables: D,
    long: ['LazyChat provides AI-powered customer support for social commerce businesses. It wanted to raise early capital from US angel investors, but its documents and financial model did not meet international standards.', 'Celesta defined the fundraising story, sized the market, built a three-scenario financial model and advised on US incorporation and investment instruments. We then created the plan, teaser and pitch deck.', 'LazyChat secured $50,000 from a US-based angel investor and completed its US incorporation. Celesta continues to tailor its investor materials as it works towards a seed round.'] },
];
// Client quotes for the Home page. Only entries with ready: true appear, so add the approved words and name first.
// Add photo: 'image-name' for a portrait and rating: 5 for stars, but only when the client really gave them.
export const quotes = [
  { ready: true, name: 'Kazi Fahmid Hasan', role: 'Asst. Manager, Business Development', org: 'Inovace Technologies', logo: 'l1', text: 'Their strategic guidance and investor-ready support helped us get selected for Accelerating Asia Cohort 11. They weren’t just advisors, they were true partners who understood what startups need to succeed.', result: '$100K secured', note: 'Tipsoi joined the Accelerating Asia 2025 Cohort after 3.5 months of work with Celesta.', href: '/case-studies/tipsoi/' },
  { ready: false, name: '[Client name]', role: '[Role]', org: 'FitMate', logo: 'l6', text: '[Approved quote from FitMate goes here. Two or three sentences work best.]', result: '$2M secured', note: 'FitMate raised institutional investment with an investor story rebuilt by Celesta.', href: '/case-studies/fitmate/' },
  { ready: false, name: '[Client name]', role: '[Role]', org: 'LazyChat', logo: 'l-lazychat', text: '[Approved quote from LazyChat goes here. Two or three sentences work best.]', result: '$50K secured', note: 'LazyChat raised angel investment from the US and still works with Celesta.', href: '/case-studies/lazychat/' },
];
export const caseFilters = [['all', 'All'], ['startups', 'Startups'], ['smes', 'SMEs'], ['enterprises', 'Enterprises'], ['government', 'Government & Development']];

export const articles = [
  { slug: 'pitch-deck-design-investors-read', title: 'How to Design a Pitch Deck Investors Will Read', topic: 'Fundraising', read: 5, date: '2025-02-24', img: 'pitch', author: null,
    lede: 'What to include, what to leave out and how to tell a clear story in a few slides.',
    intro: 'Your pitch deck is the first impression most investors get. Many fall flat because the message is unclear or the design does not hold attention, not because the idea is weak.',
    body: [
      { h: 'Start with a story that sticks', p: ['Open with the problem and why it matters. Investors back a problem worth solving, so explain the pain point before you explain the product.'] },
      { h: 'Use a structure investors expect', p: ['A familiar order helps investors find what they need. Each slide has one job, and together they lead to a meeting.'], slides: ['Cover', 'Problem', 'Solution', 'Market', 'Product', 'Business model', 'Go-to-market', 'Traction', 'Team', 'Financials', 'The ask'] },
      { h: 'Design for skimming, not reading', p: ['You have seconds to make an impression on each slide.'], l: ['Keep to one core idea per slide', 'Use large type, bold headlines and clear visuals', 'Show growth with a graph, not a spreadsheet', 'Use two or three brand colours with strong contrast'] },
      { h: 'Show momentum, and why now', p: ['Traction shows that the idea works and the team can deliver. Before revenue, show prototype tests, user interviews or waitlist numbers.', 'Then explain why now is the right time. A change in the market, a new regulation or a new technology can make your solution timely.'] },
      { h: 'Make the ask clear', p: ['Finish with the amount you are raising and what you will do with it.'], l: ['The amount you are raising', 'How you will use the funds', 'The milestones you aim to reach'] },
    ] },
  { slug: 'startup-fundraising-checklist', title: 'The Startup Fundraising Checklist: What Investors Expect', topic: 'Fundraising', read: 5, date: '2025-02-08', img: 'table', author: 'aysha-sobhan',
    lede: 'Five documents to prepare before you approach investors, and the red flags they notice first.',
    intro: 'Investors assess the business behind the product. They want to know whether the market is growing, whether the team can deliver and whether the financial assumptions hold up.',
    body: [
      { h: 'Financial model', p: ['A solid model tells the story of your business in numbers. It should cover:'], l: ['Revenue forecasts based on clear assumptions', 'Customer acquisition cost, burn rate and runway', 'Profit and loss, balance sheet and cash flow', 'Hiring and resource plans'] },
      { h: 'Investment strategy and roadmap', p: ['Explain why you are raising now, who you are raising from and how the money creates value.'], l: ['Funding vehicle, such as equity, SAFE or convertible note', 'Cap table and dilution scenarios', 'Use of funds tied to milestones', 'Exit strategy and expected return'] },
      { h: 'Business plan', p: ['The pitch deck highlights. The business plan proves. Include your market analysis, competitors, go-to-market plan, pricing and operational milestones.'] },
      { h: 'Investment teaser', p: ['A one-page summary can decide whether an investor takes the meeting. Keep it to the company, the problem and solution, key traction, the amount you are raising and the next step.'] },
      { h: 'Pitch deck', p: ['The deck should flow and show that you are in control of the story. Everything in it should agree with your model and plan.'] },
      { h: 'Red flags investors notice', p: ['Avoid these problems, however strong your pitch seems.'], l: ['Vague descriptions of how funds will be used', 'Optimistic projections with no basis', 'No clear valuation or return logic', 'Market risks or competitors left out'] },
    ] },
];

// Set `file` to a path in /public (for example '/files/report.pdf') to turn "Request" into "Download".
// SAMPLE RESOURCES: no files exist yet, so each button opens the contact form. Add a file path to turn it into a download.
export const resources = [
  { sample: true, type: 'Report', title: 'Bangladesh Startup Funding: What Founders Should Know', topic: 'Fundraising', ext: 'PDF', file: null, featured: true, text: 'An overview of recent startup investment in Bangladesh and what it means for founders planning a round. Written for founders, finance leads and early-stage investors.' },
  { sample: true, type: 'Report', title: 'Digital Readiness in Growing Businesses', topic: 'Digital & AI', ext: 'PDF', file: null },
  { sample: true, type: 'Guide', title: 'Prepare for Your First Investor Meeting', topic: 'Fundraising', ext: 'PDF', file: null },
  { sample: true, type: 'Template', title: 'Three-Year Financial Model', topic: 'Finance', ext: 'XLSX', file: null },
  { sample: true, type: 'Template', title: 'Business Process Map', topic: 'Operations', ext: 'XLSX', file: null },
];
if (import.meta.env?.PROD && import.meta.env.SSR && (site.privacySample || team.some((t) => t.sampleBio) || resources.some((r) => r.sample))) console.warn('\n[Celesta] Sample team biographies, resources or privacy policy date are still in use. Update them in src/data/site.js before launch.\n');

// SAMPLE EVENTS: topics fit Celesta's services, but the dates, times and places are not confirmed.
// Replace them with real events and set sample to false (or remove the line) before launch.
export const events = [
  { slug: 'webinar', sample: true, type: 'Webinar', title: 'Build a Pitch Deck Investors Will Read', date: '20 January 2027', time: '4:00 PM – 5:00 PM', place: 'Online', img: 'pitch',
    sub: 'Learn how to turn your idea, numbers and traction into a clear story for investors.',
    about: 'Most investors decide quickly whether a deck deserves a closer look. This session walks through the structure they expect, the mistakes that lose their attention and the numbers to have ready before you send anything.',
    learn: ['Put your slides in an order investors can follow', 'Show traction, even before you have revenue', 'Make a clear ask and explain how you will use the funds'],
    agenda: [['4:00 PM', 'Welcome', 'Celesta advisory team'], ['4:05 PM', 'What investors look for in each slide', 'Fundraising session'], ['4:40 PM', 'Questions and discussion', 'Open to all guests']] },
  { slug: 'roundtable', sample: true, type: 'Roundtable', title: 'Lower Operating Costs Without Slowing Growth', date: '2 February 2027', time: '3:00 PM – 5:00 PM', place: 'Gulshan, Dhaka', img: 'government',
    sub: 'Compare practical ways to control costs with other business owners and finance leads.',
    about: 'As a business grows, manual work and unclear processes start to cost more than they should. In this small group discussion, guests share what is working, what is not and where outsourcing or better systems can help.',
    learn: ['Find the processes that cost you the most time', 'Decide what to keep in-house and what to outsource', 'Choose a few measures that show whether changes work'],
    agenda: [['3:00 PM', 'Welcome and introductions', 'Celesta advisory team'], ['3:20 PM', 'Where operating costs hide', 'Group discussion'], ['4:10 PM', 'In-house, outsourced or automated', 'Group discussion'], ['4:45 PM', 'Next steps and networking', 'All guests']] },
  { slug: 'summit', sample: true, type: 'Summit', title: 'Celesta Growth Summit 2027', date: '8 April 2027', time: '10:00 AM – 4:00 PM', place: 'Dhaka', img: 'office',
    sub: 'A day for founders, business leaders and public institutions to plan their next stage of growth.',
    about: 'The summit brings together the four groups Celesta works with: startups, growing businesses, enterprises and public institutions. Sessions cover funding, operations, digital change and research, with time to meet other guests between them.',
    learn: ['Understand what funders and partners look for', 'See where digital and AI projects can save time', 'Use research to support bigger decisions'],
    agenda: [['10:00 AM', 'Registration and welcome', 'Celesta advisory team'], ['10:30 AM', 'Getting ready for investment', 'Startups and growing businesses'], ['12:00 PM', 'Practical digital and AI projects', 'Enterprises'], ['1:00 PM', 'Lunch and networking', 'All guests'], ['2:00 PM', 'Research that supports better decisions', 'Government and development'], ['3:15 PM', 'Questions and discussion', 'Open to all guests']] },
];
if (import.meta.env?.PROD && import.meta.env.SSR && events.some((e) => e.sample)) console.warn('\n[Celesta] The Events pages still show sample events. Update `events` in src/data/site.js before launch.\n');

// Source: LightCastle Partners, Bangladesh Startup Investments Reports (2025 review and first half of 2025)
export const market = {
  source: 'https://lightcastlepartners.com/insights/2026/01/startup-investments-report-2025-yir/',
  rows: [
    { label: '2024', funding: 42, deals: 41, avg: 1.0, top: 'Not listed in source' },
    { label: '2025', funding: 124, deals: 12, avg: 10.3, top: 'SILQ Group, $110M' },
    { label: '2025 without SILQ', funding: 14, deals: 11, avg: 1.3, top: 'Not listed in source' },
  ],
  rounds: [['Merger and acquisition', 110, '$110M'], ['Series B and later', 4.5, '$4.5M'], ['Seed', 4.2, '$4.2M'], ['Pre-seed', 0.06, '$0.06M']],
};
