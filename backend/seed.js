import dns from 'dns';
dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import CaseStudy from './models/CaseStudy.js';
import JobOpening from './models/JobOpening.js';
import User from './models/User.js';

dotenv.config();

const work = [
    {
        title: 'Bloom & Grit',
        client: 'Bloom Co.',
        tagline: 'A botanical brand with teeth.',
        description: 'We rebranded a third-generation flower business into a contemporary cult favorite. From identity and packaging to retail interiors and a flagship e-commerce experience — every touchpoint reimagined with botanical maximalism and crisp typography.',
        year: 2025,
        services: ['Branding', 'Packaging', 'E-commerce', 'Retail Design'],
        category: 'branding',
        coverImage: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=1600&q=85&auto=format&fit=crop',
        accentColor: '#FAFF00',
        images: [
            'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=1600&q=85&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=1600&q=85&auto=format&fit=crop',
        ],
        deliverables: ['Visual identity', 'Packaging system', 'E-com site', 'Retail interior', 'Brand book (180p)'],
        outcome: '3.4× conversion. 11k Instagram followers in 60 days.',
        awards: ['ADC Bronze 2025', 'Brand New Honor 2025'],
        featured: true, order: 1,
    },
    {
        title: 'Frequency',
        client: 'Frequency FM',
        tagline: 'A radio station for the algorithm age.',
        description: 'A web-first radio station with on-demand replay, custom waveform UI, and an editorial layer. Built for music heads who want context, not playlists. Backend powered by Node + custom audio streaming.',
        year: 2024,
        services: ['Strategy', 'Brand', 'Product Design', 'Engineering'],
        category: 'product',
        coverImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1600&q=85&auto=format&fit=crop',
        accentColor: '#FF2D5F',
        images: [
            'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1600&q=85&auto=format&fit=crop',
        ],
        deliverables: ['Brand identity', 'Product design', 'iOS + Web app', 'Editorial CMS'],
        outcome: '85k MAU. Featured on Sidebar, Page Awards.',
        awards: ['Awwwards SOTD', 'CSS Design Awards SOTD'],
        featured: true, order: 2,
    },
    {
        title: 'Forty-Eight Hours',
        client: 'Forty Eight',
        tagline: 'A campaign about doing less, better.',
        description: 'A 48-hour pop-up campaign for a slow-coffee brand. We designed everything: a vinyl-stickered van, AR menu, hand-screened merch, and a launch film. The line went around the block — twice.',
        year: 2024,
        services: ['Campaign', 'Film', 'Set Design', 'AR'],
        category: 'campaign',
        coverImage: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=85&auto=format&fit=crop',
        accentColor: '#00E5A0',
        deliverables: ['Campaign concept', 'Production design', 'Launch film (90s)', 'AR menu app', 'Press kit'],
        outcome: '4.2M impressions in 48 hours. 600+ in-store visits.',
        featured: true, order: 3,
    },
    {
        title: 'Hyperloop Type',
        client: 'Hyperloop Foundry',
        tagline: 'A typeface for things that move fast.',
        description: 'We commissioned, designed, and launched a contemporary sans-serif type family for a typography foundry. Six weights, three optical sizes, and a sound-reactive specimen site. Unicode 14 compliant.',
        year: 2025,
        services: ['Type Design', 'Web', 'Specimen Site'],
        category: 'web',
        coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=1600&q=85&auto=format&fit=crop',
        accentColor: '#FAFF00',
        deliverables: ['Type family (6 weights)', 'Specimen microsite', 'Marketing campaign'],
        awards: ['TDC Award 2025'],
        order: 4,
    },
    {
        title: 'Patina',
        client: 'Patina Hospitality',
        tagline: 'Hotel branding with character to spare.',
        description: 'Identity and digital experience for a boutique hotel collection across three Indian cities. Heritage typography, modern restraint, and a custom-built reservation interface.',
        year: 2024,
        services: ['Branding', 'Digital Product', 'Print'],
        category: 'branding',
        coverImage: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1600&q=85&auto=format&fit=crop',
        accentColor: '#FF8C42',
        order: 5,
    },
    {
        title: 'Loop Sneakers',
        client: 'Loop Footwear',
        tagline: 'A sneaker drop, a film, a cult.',
        description: 'Brand strategy, product photography, a 60-second hero film, and a sold-out drop in 7 minutes. Loop went from concept to cult in nine months.',
        year: 2025,
        services: ['Strategy', 'Brand', 'Film', 'E-commerce'],
        category: 'film',
        coverImage: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1600&q=85&auto=format&fit=crop',
        accentColor: '#FF2D5F',
        outcome: 'Sold out in 7 minutes. 22k waitlist.',
        order: 6,
    },
    {
        title: 'Studio Reel',
        client: 'Internal',
        tagline: 'Our 2025 motion identity, in 90 seconds.',
        description: 'An animated identity reel using bold typography, kinetic colour, and original sound design. Six months of late nights, one minute thirty seconds of joy.',
        year: 2025,
        services: ['Motion', 'Sound Design', 'Direction'],
        category: 'motion',
        coverImage: 'https://images.unsplash.com/photo-1492366254240-43affaefc3e3?w=1600&q=85&auto=format&fit=crop',
        accentColor: '#00E5A0',
        order: 7,
    },
    {
        title: 'Tundra Foods',
        client: 'Tundra',
        tagline: 'Frozen food, but make it desirable.',
        description: 'We took on the un-takeable: making frozen meals look as good as fresh. Identity, packaging, photography, and a delivery-tracking PWA.',
        year: 2024,
        services: ['Branding', 'Packaging', 'Photography', 'Web'],
        category: 'branding',
        coverImage: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=1600&q=85&auto=format&fit=crop',
        accentColor: '#7DFF00',
        order: 8,
    },
];

const jobs = [
    { title: 'Senior Brand Designer', team: 'design', type: 'full-time', location: 'Mumbai', remote: true, description: 'You own brand systems end-to-end — from territory and naming through identity, voice, and rollout. You have 5+ years building memorable brands and a portfolio that proves it.', responsibilities: ['Lead 2-3 brand engagements at any time', 'Mentor mid-level designers', 'Drive identity systems and visual languages', 'Present to client leadership'], requirements: ['5+ years brand design', 'Portfolio of identity systems', 'Strong typographic eye', 'Comfortable presenting'], salary: '₹15–25 L', active: true },
    { title: 'Lead Engineer (Web)', team: 'engineering', type: 'full-time', location: 'Bengaluru', remote: true, description: 'You build the web experiences that win awards. React, Next.js, Three.js, and a love for performance. You\'ve shipped Awwwards-tier sites — or you want to.', responsibilities: ['Lead 2 product engagements', 'Architect frontend stacks', 'Pair with designers daily', 'Mentor junior engineers'], requirements: ['5+ years frontend', 'React + Next.js fluent', 'WebGL/Three.js experience a plus', 'Performance-obsessed'], salary: '₹20–35 L', active: true },
    { title: 'Strategy Director', team: 'strategy', type: 'full-time', location: 'Mumbai', remote: false, description: 'You sit between client business problems and creative work. You write briefs that creatives love. You\'ve led 6+ figure engagements and you can run a workshop in your sleep.', responsibilities: ['Lead client strategy engagements', 'Write briefs', 'Run workshops', 'Mentor strategists'], requirements: ['7+ years strategy', 'Workshop facilitation', 'Brand or product strategy lens'], salary: '₹30–45 L', active: true },
    { title: 'Motion Designer', team: 'design', type: 'full-time', location: 'Remote', remote: true, description: 'You move pixels with intent. Strong Cinema 4D, After Effects, and a feel for kinetic typography. Bonus: sound design instincts.', responsibilities: ['Lead motion deliverables', 'Set up motion systems', 'Direct sound design partners'], requirements: ['4+ years motion', 'C4D + AE', 'Reel showing range'], salary: '₹12–22 L', active: true },
    { title: 'Production Lead', team: 'production', type: 'full-time', location: 'Mumbai', remote: false, description: 'You make complex shoots look easy. Photography, film, set, talent — you\'ve produced it all. Cool head, sharp budgets.', responsibilities: ['Produce 4-6 shoots/year', 'Build vendor relationships', 'Manage budgets'], requirements: ['5+ years production', 'Talent relations', 'Budget discipline'], salary: '₹14–22 L', active: true },
    { title: 'Design Internship — Summer 2026', team: 'design', type: 'internship', location: 'Mumbai', remote: false, description: 'Twelve weeks. Real projects. Real responsibility. Stipend, mentorship, and a permanent offer for the right candidate.', responsibilities: ['Contribute to live projects', 'Run small experiments', 'Present a final piece'], requirements: ['Design degree (any year)', 'Curiosity', 'Strong sketchbook'], salary: '₹40k/month stipend', active: true },
];

async function run() {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected. Seeding Lyric Studio...');

    await CaseStudy.deleteMany({});
    for (const w of work) await CaseStudy.create(w);
    console.log(`✓ Inserted ${work.length} case studies`);

    await JobOpening.deleteMany({});
    for (const j of jobs) await JobOpening.create(j);
    console.log(`✓ Inserted ${jobs.length} job openings`);

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@lyricstudio.co';
    const existing = await User.findOne({ email: adminEmail });
    if (!existing) {
        await User.create({
            name: 'Admin',
            email: adminEmail,
            password: process.env.ADMIN_PASSWORD || 'admin123',
            role: 'admin',
        });
        console.log(`✓ Admin created: ${adminEmail}`);
    }

    console.log('\nDone! Admin login →', adminEmail, '/', process.env.ADMIN_PASSWORD || 'admin123');
    process.exit(0);
}

run().catch((e) => { console.error(e); process.exit(1); });
