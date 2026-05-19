import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';

export default function Careers() {
    const { data: jobs, loading } = useFetch('/careers');

    return (
        <>
            <header className="page-title-bar">
                <div className="container">
                    <div className="label-mono">Careers · Open Roles</div>
                    <h1 style={{ marginTop: 24 }}>Join the<br /><em>obsessives</em>.</h1>
                    <p>We hire slowly, pay above market, and protect time for craft. If that sounds good — read on.</p>
                </div>
            </header>

            <section className="section">
                <div className="container">
                    <div style={{ marginBottom: 60 }}>
                        <p style={{ fontFamily: 'Instrument Serif, serif', fontStyle: 'italic', fontSize: 26, lineHeight: 1.4, maxWidth: 720 }}>
                            Most agencies say they're "looking for talent." We're looking for partnership — long arcs, real ownership, and the kind of obsessive care that makes good work great.
                        </p>
                    </div>

                    {loading ? (
                        <p style={{ color: 'var(--ink-3)', padding: 40, fontFamily: 'Instrument Serif, serif', fontStyle: 'italic' }}>Loading...</p>
                    ) : jobs?.length === 0 ? (
                        <div style={{ padding: 80, textAlign: 'center' }}>
                            <p style={{ fontFamily: 'Instrument Serif, serif', fontStyle: 'italic', fontSize: 26, color: 'var(--ink-3)', marginBottom: 20 }}>
                                No open roles right now.
                            </p>
                            <p style={{ color: 'var(--ink-3)', marginBottom: 26 }}>But we're always open to remarkable people.</p>
                            <Link to="/contact" className="btn btn-outline">Send us a note ↗</Link>
                        </div>
                    ) : (
                        <div className="job-list">
                            {jobs?.map((j, i) => (
                                <motion.a
                                    key={j._id}
                                    href="#"
                                    className="job-row"
                                    onClick={(e) => e.preventDefault()}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.1 }}
                                    transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
                                >
                                    <div className="job-title">{j.title}</div>
                                    <div className="job-meta" style={{ textTransform: 'uppercase' }}>{j.team}</div>
                                    <div className="job-meta">{j.location}{j.remote ? ' · Remote OK' : ''}</div>
                                    <div className="job-meta" style={{ textTransform: 'uppercase' }}>{j.type}</div>
                                    <div className="job-arrow">↗</div>
                                </motion.a>
                            ))}
                        </div>
                    )}

                    <div style={{ marginTop: 100, padding: 60, border: '1px solid var(--dim)', textAlign: 'center' }}>
                        <h3 style={{ fontSize: 36, fontWeight: 500, marginBottom: 16 }}>Don't see your role?</h3>
                        <p style={{ fontFamily: 'Instrument Serif, serif', fontStyle: 'italic', fontSize: 20, color: 'var(--ink-2)', marginBottom: 30, maxWidth: 540, marginLeft: 'auto', marginRight: 'auto' }}>
                            Send a note. The best hires we've made arrived without a posting.
                        </p>
                        <Link to="/contact" className="btn btn-primary">Pitch us anyway ↗</Link>
                    </div>
                </div>
            </section>
        </>
    );
}
