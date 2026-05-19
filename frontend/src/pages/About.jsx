import { motion } from 'framer-motion';

const TEAM = [
    { name: 'Andia Marquez', role: 'Founder · Creative Director', img: 5 },
    { name: 'Kabir Rahman', role: 'Engineering Lead', img: 13 },
    { name: 'Tanvi Joshi', role: 'Strategy Director', img: 26 },
    { name: 'Daniel Park', role: 'Brand Director', img: 32 },
    { name: 'Maya Singh', role: 'Motion Lead', img: 41 },
    { name: 'Arjun Patel', role: 'Production Lead', img: 53 },
];

const CLIENTS = ['Bloom Co.', 'Frequency FM', 'Loop Footwear', 'Patina Hospitality', 'Forty Eight', 'Tundra Foods', 'Hyperloop Foundry', 'Spectacle', 'Aether', 'Quartz Lab'];

export default function About() {
    return (
        <>
            <header className="page-title-bar">
                <div className="container">
                    <div className="label-mono">About</div>
                    <h1 style={{ marginTop: 24 }}>Strange<br /><em>affection</em>,<br />since 2017.</h1>
                    <p>A creative studio in Mumbai and Bengaluru. We make things with care that borders on excessive.</p>
                </div>
            </header>

            <section className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 80, alignItems: 'start' }}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.7 }}
                        >
                            <div className="label-mono">SECTION 01 · Manifesto</div>
                            <h2 className="section-title" style={{ marginTop: 24 }}>Make<br /><em>weird</em><br />things.</h2>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                        >
                            <p style={{ fontFamily: 'Instrument Serif, serif', fontStyle: 'italic', fontSize: 28, lineHeight: 1.35, color: 'var(--ink)', marginBottom: 30 }}>
                                We don't believe in trends. We believe in convictions, in slow craft, in the strange thing that happens when smart people care more than they should.
                            </p>
                            <p style={{ fontSize: 17, color: 'var(--ink-2)', lineHeight: 1.7, marginBottom: 20 }}>
                                Lyric Studio was started by Andia Marquez in 2017 as a side project, became a studio in 2019, and now employs twenty-three people across two cities. We work with brands and product companies on engagements that almost always exceed the original scope — because the work asks for it.
                            </p>
                            <p style={{ fontSize: 17, color: 'var(--ink-2)', lineHeight: 1.7 }}>
                                We've won awards (twelve Awwwards SOTDs, four ADCs, two TDCs, one Cannes Bronze) but the awards are a side effect. The thing we actually try to do is make work that other designers will look at in five years and wish they'd made.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="section" style={{ borderTop: '1px solid var(--dim)' }}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.7 }}
                        style={{ marginBottom: 70 }}
                    >
                        <div className="label-mono">SECTION 02 · People</div>
                        <h2 className="section-title" style={{ marginTop: 24 }}>Twenty-three<br /><em>obsessives</em>.</h2>
                    </motion.div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 50 }}>
                        {TEAM.map((m, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.1 }}
                                transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
                            >
                                <div style={{ width: '100%', aspectRatio: '4/5', background: 'var(--bg-2)', overflow: 'hidden', marginBottom: 18 }}>
                                    <img src={`https://i.pravatar.cc/600?img=${m.img}`} alt={m.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(0.4)' }} />
                                </div>
                                <h4 style={{ fontSize: 26, fontWeight: 500, marginBottom: 4 }}>{m.name}</h4>
                                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', color: 'var(--ink-3)' }}>{m.role}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Clients */}
            <section className="section" style={{ borderTop: '1px solid var(--dim)' }}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.7 }}
                        style={{ marginBottom: 70 }}
                    >
                        <div className="label-mono">SECTION 03 · Clients</div>
                        <h2 className="section-title" style={{ marginTop: 24 }}>People we've<br />worked <em>with</em>.</h2>
                    </motion.div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', borderTop: '1px solid var(--dim)' }}>
                        {CLIENTS.map((c, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true, amount: 0.1 }}
                                transition={{ duration: 0.4, delay: (i % 5) * 0.05 }}
                                style={{
                                    padding: '40px 28px',
                                    borderBottom: '1px solid var(--dim)',
                                    borderRight: '1px solid var(--dim)',
                                    fontSize: 24,
                                    fontWeight: 500,
                                    letterSpacing: '-0.02em',
                                }}
                            >
                                {c}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
