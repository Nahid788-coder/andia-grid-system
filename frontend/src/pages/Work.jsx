import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useFetch } from '../hooks/useFetch';

const CATS = [
    { id: 'all', label: 'All' },
    { id: 'branding', label: 'Branding' },
    { id: 'web', label: 'Web' },
    { id: 'product', label: 'Product' },
    { id: 'campaign', label: 'Campaign' },
    { id: 'motion', label: 'Motion' },
    { id: 'film', label: 'Film' },
];

export default function Work() {
    const [params, setParams] = useSearchParams();
    const cat = params.get('category') || 'all';
    const url = cat === 'all' ? '/work' : `/work?category=${cat}`;
    const { data: work, loading } = useFetch(url);

    return (
        <>
            <header className="page-title-bar">
                <div className="container">
                    <div className="label-mono">All Work · Index</div>
                    <h1 style={{ marginTop: 24 }}>Selected<br /><em>obsessions.</em></h1>
                    <p>Nine years of work. From a typeface to a 90-second hero film.</p>
                </div>
            </header>

            <section className="section">
                <div className="container">
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 80, paddingBottom: 24, borderBottom: '1px solid var(--dim)' }}>
                        {CATS.map((c) => (
                            <button
                                key={c.id}
                                onClick={() => {
                                    if (c.id === 'all') params.delete('category');
                                    else params.set('category', c.id);
                                    setParams(params);
                                }}
                                style={{
                                    padding: '10px 22px',
                                    fontFamily: 'JetBrains Mono, monospace',
                                    fontSize: 11,
                                    letterSpacing: 1.5,
                                    textTransform: 'uppercase',
                                    color: cat === c.id ? 'var(--bg)' : 'var(--ink-2)',
                                    background: cat === c.id ? 'var(--neon)' : 'transparent',
                                    border: `1px solid ${cat === c.id ? 'var(--neon)' : 'var(--dim)'}`,
                                    borderRadius: 999,
                                }}
                            >
                                {c.label}
                            </button>
                        ))}
                    </div>

                    {loading ? (
                        <div className="work-grid">
                            {Array.from({ length: 4 }).map((_, i) => (
                                <div key={i}>
                                    <div className="skel" style={{ aspectRatio: '4/5', marginBottom: 24 }}></div>
                                </div>
                            ))}
                        </div>
                    ) : work?.length === 0 ? (
                        <p style={{ textAlign: 'center', color: 'var(--ink-3)', padding: 80, fontFamily: 'Instrument Serif, serif', fontStyle: 'italic', fontSize: 22 }}>Nothing here yet.</p>
                    ) : (
                        <div className="work-grid">
                            {work?.map((w, i) => (
                                <motion.div
                                    key={w._id}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.1 }}
                                    transition={{ duration: 0.7, delay: (i % 2) * 0.15 }}
                                >
                                    <Link to={`/work/${w.slug}`} className="work-card" style={{ '--accent': w.accentColor }}>
                                        <div className="work-card-img">
                                            <img src={w.coverImage} alt={w.title} loading="lazy" />
                                        </div>
                                        <div className="work-card-meta">
                                            <span>N° {String(i + 1).padStart(2, '0')} · {w.client}</span>
                                            <span>{w.year} · {w.category}</span>
                                        </div>
                                        <h3>{w.title}</h3>
                                        <div className="work-card-tagline">{w.tagline}</div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
