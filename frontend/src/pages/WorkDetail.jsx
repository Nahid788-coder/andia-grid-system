import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useFetch } from '../hooks/useFetch';

export default function WorkDetail() {
    const { slug } = useParams();
    const { data: w, loading } = useFetch(`/work/${slug}`);

    if (loading) {
        return (
            <section className="pd-hero">
                <div className="container">
                    <div className="skel" style={{ height: 14, width: 240, marginBottom: 30 }}></div>
                    <div className="skel" style={{ height: 90, width: '70%', marginBottom: 30 }}></div>
                    <div className="skel" style={{ height: '60vh' }}></div>
                </div>
            </section>
        );
    }
    if (!w) return (
        <div style={{ padding: 130, textAlign: 'center' }}>
            <h2 style={{ fontSize: 64, fontWeight: 500, marginBottom: 30 }}>Not found.</h2>
            <Link to="/work" className="btn btn-outline">Back to All Work →</Link>
        </div>
    );

    return (
        <article className="pd-hero">
            <div className="container">
                <div className="pd-meta-bar">
                    <span>{w.client} · {w.year}</span>
                    <span>{w.category}</span>
                </div>

                <motion.h1
                    className="pd-title"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    {w.title}
                </motion.h1>

                <motion.p
                    className="pd-tagline"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                >
                    "{w.tagline}"
                </motion.p>

                <motion.div
                    className="pd-image-full"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    <img src={w.coverImage} alt={w.title} />
                </motion.div>

                <div className="pd-info-grid">
                    <div className="pd-info">
                        <h4>Project Data</h4>
                        <div className="pd-data">
                            <div className="pd-data-row"><span className="k">Client</span><span>{w.client}</span></div>
                            <div className="pd-data-row"><span className="k">Year</span><span>{w.year}</span></div>
                            <div className="pd-data-row"><span className="k">Category</span><span style={{ textTransform: 'capitalize' }}>{w.category}</span></div>
                            {w.services?.length > 0 && (
                                <div className="pd-data-row" style={{ alignItems: 'flex-start' }}>
                                    <span className="k">Services</span>
                                    <span>{w.services.join(', ')}</span>
                                </div>
                            )}
                            {w.deliverables?.length > 0 && (
                                <div className="pd-data-row" style={{ alignItems: 'flex-start' }}>
                                    <span className="k">Deliverables</span>
                                    <span>{w.deliverables.join(', ')}</span>
                                </div>
                            )}
                        </div>

                        {w.awards?.length > 0 && (
                            <div style={{ marginTop: 50 }}>
                                <h4>Awards</h4>
                                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                                    {w.awards.map((a, i) => (
                                        <li key={i} style={{ display: 'flex', gap: 14, fontSize: 14, paddingBottom: 12, borderBottom: '1px solid var(--bg-3)' }}>
                                            <span style={{ color: 'var(--neon)' }}>★</span> {a}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    <div className="pd-info">
                        <h4>About the project</h4>
                        <div className="pd-description">
                            <p>{w.description}</p>
                        </div>

                        {w.outcome && (
                            <div className="pd-outcome-card">
                                <div className="k">Outcome</div>
                                <div className="v">{w.outcome}</div>
                            </div>
                        )}
                    </div>
                </div>

                {w.images?.length > 1 && (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 30, padding: '60px 0' }}>
                        {w.images.slice(1).map((img, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.7 }}
                                style={{ width: '100%', aspectRatio: '16/9', overflow: 'hidden', background: 'var(--bg-2)' }}
                            >
                                <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </motion.div>
                        ))}
                    </div>
                )}

                <div style={{ padding: '80px 0', borderTop: '1px solid var(--dim)', textAlign: 'center' }}>
                    <Link to="/contact" className="btn btn-primary btn-lg">Make something together ↗</Link>
                </div>
            </div>
        </article>
    );
}
