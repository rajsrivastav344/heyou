const mongoose = require('mongoose');
const dotenv   = require('dotenv');
dotenv.config();

const Project     = require('./models/Project');
const { Service, Testimonial, Journal, Client } = require('./models/index');

const PROJECTS = [
  { title: 'Nexus AI', subtitle: 'Making AI tangible for enterprises navigating transformation', description: 'A complete brand overhaul and digital product system for an enterprise AI consultancy — from positioning to launch.', tags: ['Strategy', 'Brand', 'Website', 'Development'], accentColor: '#0A0A0A', featured: true, order: 1, stats: [{ label: 'Partners since', value: '2024' }, { label: 'Raised post-launch', value: '$40M' }] },
  { title: 'Velo Finance', subtitle: 'Bringing flow and clarity to financial automation', description: 'New brand and category position for a fintech challenger redefining B2B payments.', tags: ['Strategy', 'Brand', 'Website'], accentColor: '#1C3D5A', featured: true, order: 2, stats: [{ label: 'Conversion lift', value: '+27%' }, { label: 'Bounce drop', value: '21%' }] },
  { title: 'Orbit Platform', subtitle: 'Where enterprise strength meets startup agility', description: 'Identity refresh and full web system for a platform connecting Fortune 500s with emerging tech.', tags: ['Strategy', 'Brand', 'Website'], accentColor: '#2D1B69', featured: false, order: 3, stats: [{ label: 'Assets delivered', value: '300+' }, { label: 'Duration', value: '8 months' }] },
  { title: 'Kova Sports', subtitle: 'Bringing the energy of sport into SaaS', description: 'Industry-leading brand for a racquet sports management platform entering a crowded market.', tags: ['Strategy', 'Brand', 'Development'], accentColor: '#1A3A2A', featured: false, order: 4, stats: [{ label: 'iOS rating', value: '4.7★' }, { label: 'Businesses', value: '200k+' }] },
  { title: 'Lumis Data', subtitle: 'Pushing the edge of what a data product could feel like', description: 'A unified product experience spanning four tools — delivered across three years of deep partnership.', tags: ['Strategy', 'Product'], accentColor: '#3D1515', featured: false, order: 5, stats: [{ label: 'Raised', value: '$663M' }, { label: 'Projects', value: '2' }] },
  { title: 'Helix Health', subtitle: 'Clarity as a competitive advantage in a technical industry', description: 'From startup to enterprise partner — a full brand and web system built to scale with the business.', tags: ['Strategy', 'Brand', 'Website', 'Development'], accentColor: '#0E2233', featured: false, order: 6, stats: [{ label: 'Traffic growth', value: '+54%' }, { label: 'Sub-brands', value: '3' }] },
];

const SERVICES = [
  { title: 'Strategy', order: 1, shortDesc: 'Clarity before anything gets built.', longDesc: 'We establish direction through discovery, benchmarking and alignment. We interrogate the brief, identify what\'s actually possible, and set a common thread across the entire partnership.' },
  { title: 'Brand', order: 2, shortDesc: 'Visual and verbal systems that endure.', longDesc: 'We design brand guidelines, component libraries, and assets built for consistency across every touchpoint — identities with real strategic value.' },
  { title: 'Website', order: 3, shortDesc: 'Marketing sites that work hard for you.', longDesc: 'Clear messaging, smooth user journeys, and CMS systems with guardrails baked in. Sites your teams can update without breaking consistency.' },
  { title: 'Product', order: 4, shortDesc: 'Platforms that solve real problems.', longDesc: 'Interaction flows, interfaces, and component libraries — prototyped and tested early, tracked through analytics, built for your team to grow.' },
  { title: 'Development', order: 5, shortDesc: 'Robust code backing our designs.', longDesc: 'Designers and developers working hand-in-hand to build technology that\'s performance-ready, scalable, and built for the long term.' },
];

const TESTIMONIALS = [
  { author: 'Maria Merkulova', role: 'Director of Growth Marketing', company: 'Nexus AI', quote: 'Heyou took us through a complete rebranding from scratch. Their team is perceptive, dependable, and delivers technical excellence. Having a partner that listens and grows with you as the market changes is invaluable.', stats: [{ label: 'Projects launched', value: '3' }, { label: 'Partnership', value: '1+ years' }], order: 1, featured: true },
  { author: 'Kristen Juven', role: 'Head of Brand & Digital Experience', company: 'Velo Finance', quote: 'Heyou is extremely authentic and their subject matter expertise speaks for itself. What stands out is their ability to pivot, effective communication, and respectful nature. The collaboration feels seamless.', stats: [{ label: 'Duration', value: '8 months' }, { label: 'Unique assets', value: '300+' }], order: 2 },
  { author: 'Tom Nolan', role: 'Head of Product', company: 'Lumis Data', quote: 'Had the pleasure of partnering with Heyou across multiple organisations. Every time they bring passion and curiosity that unlocks design solutions that truly deliver.', stats: [{ label: 'Teams collaborated', value: '5' }, { label: 'Partnership', value: '3+ years' }], order: 3 },
  { author: 'Casey Armstrong', role: 'Chief Marketing Officer', company: 'ShipNow', quote: 'The positive feedback from customers on the website was instantaneous. But it was the data on conversion rates that stood out — a 27% lift blended across all traffic sources.', stats: [{ label: 'Raised post-launch', value: '$268M' }, { label: 'Conversion lift', value: '27%' }], order: 4 },
];

const JOURNAL = [
  { title: 'Before the rebrand, there was a refresh', excerpt: 'How iterative refinement set the stage for a full brand overhaul — and why small changes often signal bigger shifts.', categories: ['Strategy', 'Journal'], author: { name: 'Heyou Team' }, readTime: 4, isPublished: true },
  { title: 'Competition vs. collaboration', excerpt: 'The tension between competitive instincts and the power of open collaboration — and how the best agencies navigate both.', categories: ['Culture', 'Journal'], author: { name: 'Heyou Team' }, readTime: 6, isPublished: true },
  { title: 'Feedback that moves forward, not in circles', excerpt: 'How we structure design feedback loops to keep projects moving without losing creative momentum.', categories: ['Design', 'Journal'], author: { name: 'Heyou Team' }, readTime: 5, isPublished: true },
  { title: 'Introducing Heyou: a new chapter', excerpt: 'Thirteen years in, we\'ve evolved. New name, same team, deeper purpose — and everything that means for our clients.', categories: ['Journal'], author: { name: 'Heyou Team' }, readTime: 3, isPublished: true },
];

const CLIENTS = [
  'AWS', 'Deloitte', 'ThoughtSpot', 'Rippling', 'Descartes',
  'Quillbot', 'ShipNow', 'Invoca', 'Teachable', 'Crisp',
  'CloudZero', 'Kinetik', 'Sendland', 'Ziina', 'Progressive',
].map((name, i) => ({ name, order: i }));

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Promise.all([
    Project.deleteMany(), Service.deleteMany(), Testimonial.deleteMany(),
    Journal.deleteMany(), Client.deleteMany(),
  ]);
  await Promise.all([
    Project.insertMany(PROJECTS),
    Service.insertMany(SERVICES),
    Testimonial.insertMany(TESTIMONIALS),
    Journal.insertMany(JOURNAL),
    Client.insertMany(CLIENTS),
  ]);
  console.log('✅ Database seeded successfully');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
