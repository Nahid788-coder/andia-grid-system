import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useFetch } from '../hooks/useFetch';

const fade = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } };

const MARQUEE_ITEMS = [
    'Brand systems', 'Digital products', 'Films', 'Strange affection',
    'Kinetic identity', 'Slow craft', 'Awwwards · ×12',
];

const PRACTICE_CARDS = [
    { n: '01', t: 'Strategy first', d: 'We start with the question, not the deliverable. The brief is just a starting point.' },
    { n: '02', t: 'Long arcs', d: 'Most engagements run 6+ months. We invest in the relationship, not the transaction.' },
    { n: '03', t: 'Senior-led', d: 'Partners on the floor. No junior account manager between you and the work.' },
    { n: '04', t: 'Awards-grade', d: 'Twelve Awwwards SOTDs. Not a goal — a side effect of caring this much.' },
];

export default function Home() {
    const { data: work } = useFetch('/work?featured=true');
    const featured = (work || []).slice(0, 4);

    return (
        <>
            {/* ============== HERO ============== */}
            <section className="hero">
                <div className="container">
                    <div className="hero-meta">
                        <span className="hero-meta-status">Open for new projects · Q1 2026</span>
                        <span>Mumbai · Bengaluru · Remote</span>
                    </div>

                    <motion.h1 className="hero-title" initial="hidden" animate="show" variants={stagger}>
                        <motion.span variants={fade} className="row">A creative</motion.span>
                        <motion.span variants={fade} className="row">studio with <em>strange</em></motion.span>
                        <motion.span variants={fade} className="row">
                            <span className="underline">affection</span>
                            <span style={{ color: 'var(--coral)', fontFamily: 'Instrument Serif, serif', fontStyle: 'italic' }}>.</span>
                        </motion.span>
                    </motion.h1>

                    <motion.div
                        className="hero-collage"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.1, delay: 0.4 }}
                    >
                        <img className="img-1" src="https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=900&q=85&auto=format&fit=crop" alt="" />
                        <img className="img-2" src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&q=85&auto=format&fit=crop" alt="" />
                        <div className="badge-circle">★<br />Awwwards<br />SOTD ×12</div>
                    </motion.div>

                    <motion.div
                        className="hero-bottom"
                        initial="hidden"
                        animate="show"
                        variants={stagger}
                    >
                        <motion.p variants={fade} className="hero-statement">
                            We build brands, digital products, and films with the kind of obsessive care most would consider unwise. The work speaks. The clients return. The awards arrive on their own schedule.
                        </motion.p>
                        <motion.div variants={fade} className="hero-actions">
                            <Link to="/work" className="btn btn-outline">Selected Work ↓</Link>
                            <Link to="/contact" className="btn btn-primary">Start a Project ↗</Link>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* ============== CORAL MARQUEE ============== */}
            <div className="marquee">
                <div className="marquee-track">
                    {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((m, i) => (
                        <span key={i} className="marquee-item">
                            <em>{m}</em>
                            <span className="dot">●</span>
                        </span>
                    ))}
                </div>
            </div>

            {/* ============== FEATURED WORK ============== */}
            <section className="section">
                <div className="container">
                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={stagger}
                        style={{ marginBottom: 70, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 30, flexWrap: 'wrap' }}
                    >
                        <div>
                            <motion.div variants={fade} className="label-mono">Section 01 · Selected Work</motion.div>
                            <motion.h2 variants={fade} className="section-title" style={{ marginTop: 24 }}>
                                Recent<br /><em>obsessions.</em>
                            </motion.h2>
                        </div>
                        <motion.div variants={fade}>
                            <Link to="/work" className="btn btn-outline">All Work ↗</Link>
                        </motion.div>
                    </motion.div>

                    <div className="work-grid">
                        {featured.map((w, i) => (
                            <motion.div
                                key={w._id}
                                initial={{ opacity: 0, y: 60 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.1 }}
                                transition={{ duration: 0.8, delay: (i % 2) * 0.15, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <Link to={`/work/${w.slug}`} className="work-card" style={{ '--accent': w.accentColor }}>
                                    <div className="work-card-img">
                                        <img src={w.coverImage} alt={w.title} loading="lazy" />
                                    </div>
                                    <div className="work-card-meta">
                                        <span>{w.client}</span>
                                        <span>{w.year} · {w.category}</span>
                                    </div>
                                    <h3>{w.title}</h3>
                                    <div className="work-card-tagline">"{w.tagline}"</div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============== IMAGE BAND — Quote ============== */}
            <section className="image-band">
                <img src="https://images.unsplash.com/photo-1492366254240-43affaefc3e3?w=2400&q=85&auto=format&fit=crop" alt="" />
                <div className="container image-band-content">
                    <motion.p
                        className="image-band-quote"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.9 }}
                    >
                        "We don't follow trends. We make the things <em>others</em> will follow next year."
                    </motion.p>
                    <motion.div
                        className="image-band-attr"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        — Andia Marquez, Founder
                    </motion.div>
                </div>
            </section>

            {/* ============== CORAL BIG STATEMENT ============== */}
            <section className="section-coral">
                <div className="container">
                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={stagger}
                    >
                        <motion.div variants={fade} className="label-mono">Section 02 · Manifesto</motion.div>
                        <motion.h2 variants={fade} className="big-statement" style={{ marginTop: 24 }}>
                            Make it <em>weird</em>.<br />Make it <em>last</em>.
                        </motion.h2>
                        <motion.p
                            variants={fade}
                            style={{ fontFamily: 'Instrument Serif, serif', fontStyle: 'italic', fontSize: 26, lineHeight: 1.4, maxWidth: 720, marginTop: 40, color: 'rgba(255,252,247,0.92)' }}
                        >
                            Most agencies optimise for safe. We optimise for strange. The brief is just a starting point — the work asks for more, and we listen.
                        </motion.p>
                        <motion.div variants={fade} style={{ marginTop: 50, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                            <Link to="/work" className="btn btn-primary btn-lg">See the work ↗</Link>
                            <Link to="/about" className="btn btn-outline btn-lg">Our story →</Link>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* ============== PRACTICE CARDS ============== */}
            <section className="section section-cream">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 80, alignItems: 'flex-start', marginBottom: 70 }}>
                        <motion.div
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.3 }}
                            variants={stagger}
                        >
                            <motion.div variants={fade} className="label-mono">Section 03 · How we work</motion.div>
                            <motion.h2 variants={fade} className="section-title" style={{ marginTop: 24 }}>
                                Slow<br /><em>craft.</em>
                            </motion.h2>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.7 }}
                        >
                            <p style={{ fontFamily: 'Instrument Serif, serif', fontStyle: 'italic', fontSize: 28, lineHeight: 1.3, color: 'var(--ink)' }}>
                                We don't follow trends. We don't follow rules. We make things that feel inevitable in retrospect — and surprising on first encounter.
                            </p>
                        </motion.div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
                        {PRACTICE_CARDS.map((s, i) => (
                            <motion.div
                                key={i}
                                className="practice-card"
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.6, delay: i * 0.1 }}
                            >
                                <div className="practice-card-num">{s.n}</div>
                                <h4>{s.t}</h4>
                                <p>{s.d}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============== STATS — coral on hover ============== */}
            <section className="section">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6 }}
                        style={{ marginBottom: 50 }}
                    >
                        <div className="label-mono">Section 04 · By the numbers</div>
                        <h2 className="section-title" style={{ marginTop: 24 }}>Nine years.<br /><em>Counting.</em></h2>
                    </motion.div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', borderTop: '1.5px solid var(--border)', borderLeft: '1.5px solid var(--border)' }}>
                        {[
                            { n: '180', l: 'Projects shipped', sym: '+' },
                            { n: '12', l: 'Awwwards SOTD', em: true },
                            { n: '94%', l: 'Client retention' },
                            { n: '9', l: 'Years in game', sym: 'y' },
                        ].map((s, i) => (
                            <motion.div
                                key={i}
                                className="stat-block"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                            >
                                <div className="label-mono">N° 0{i + 1}</div>
                                <div className="stat-num">
                                    {s.em ? <em>{s.n}</em> : s.n}{s.sym || ''}
                                </div>
                                <div className="stat-label">{s.l}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============== SAGE INTERLUDE ============== */}
            <section className="section-sage">
                <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 80, alignItems: 'center' }}>
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="label-mono">Section 05 · The team</div>
                        <h2 className="section-title" style={{ marginTop: 24, color: 'var(--paper)' }}>
                            Twenty-three<br /><em>obsessives.</em>
                        </h2>
                        <p style={{ fontFamily: 'Instrument Serif, serif', fontStyle: 'italic', fontSize: 22, lineHeight: 1.5, color: 'rgba(255,252,247,0.92)', marginTop: 30, marginBottom: 40 }}>
                            Designers, engineers, strategists, motion artists, and a producer who keeps us all sane. We hire slowly and protect time for craft.
                        </p>
                        <Link to="/about" className="btn btn-primary">Meet the team →</Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8 }}
                        style={{ position: 'relative', height: 460 }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=85&auto=format&fit=crop"
                            alt=""
                            style={{ position: 'absolute', top: 0, right: '5%', width: '70%', aspectRatio: '4/5', objectFit: 'cover', borderRadius: 8, boxShadow: 'var(--shadow-lg)', border: '5px solid var(--paper)', transform: 'rotate(-4deg)' }}
                        />
                        <img
                            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=85&auto=format&fit=crop"
                            alt=""
                            style={{ position: 'absolute', bottom: 0, left: 0, width: '55%', aspectRatio: '1', objectFit: 'cover', borderRadius: 8, boxShadow: 'var(--shadow-lg)', border: '5px solid var(--paper)', transform: 'rotate(6deg)' }}
                        />
                    </motion.div>
                </div>
            </section>

            {/* ============== FINAL CTA ============== */}
            <section className="section" style={{ textAlign: 'center', padding: '180px 0' }}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="label-mono" style={{ justifyContent: 'center', marginBottom: 40 }}>Section 06 · Inquiries</div>
                        <h2 className="section-title" style={{ marginBottom: 50 }}>
                            Got something<br />good <em>cooking</em>?
                        </h2>
                        <Link to="/contact" className="btn btn-primary btn-lg">Start a Project ↗</Link>
                    </motion.div>
                </div>
            </section>
        </>
    );
}
