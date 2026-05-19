import { useEffect, useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import api from '../api/axios';

const STATUSES = ['new', 'reviewed', 'in-progress', 'closed'];

export default function Admin() {
    const [tab, setTab] = useState('overview');
    const [stats, setStats] = useState(null);
    const [contacts, setContacts] = useState([]);
    const [work, setWork] = useState([]);
    const [jobs, setJobs] = useState([]);

    const refreshStats = useCallback(async () => {
        try { const { data } = await api.get('/stats'); setStats(data); } catch { /* */ }
    }, []);

    useEffect(() => {
        const ctrl = new AbortController();
        const opts = { signal: ctrl.signal };
        Promise.all([
            api.get('/stats', opts),
            api.get('/contacts', opts),
            api.get('/work', opts),
            api.get('/careers', opts),
        ])
            .then(([s, c, w, j]) => {
                setStats(s.data); setContacts(c.data); setWork(w.data); setJobs(j.data);
            })
            .catch((err) => {
                if (err.code === 'ERR_CANCELED') return;
                toast.error('Failed to load admin data');
            });
        return () => ctrl.abort();
    }, []);

    const updateContact = async (id, status) => {
        try {
            const { data } = await api.put(`/contacts/${id}`, { status });
            setContacts((prev) => prev.map((x) => (x._id === id ? data : x)));
            toast.success('Updated');
            refreshStats();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed');
        }
    };

    const totals = stats?.totals || {};

    return (
        <section className="admin-page">
            <div className="container">
                <div className="label-mono">Console · Operations</div>
                <h1 style={{ fontSize: 80, fontWeight: 500, letterSpacing: '-0.04em', marginTop: 24, marginBottom: 8 }}>
                    Admin<em style={{ fontFamily: 'Instrument Serif, serif', color: 'var(--neon)' }}>°</em>
                </h1>

                <div className="admin-tabs">
                    <button className={`admin-tab ${tab === 'overview' ? 'active' : ''}`} onClick={() => setTab('overview')}>Overview</button>
                    <button className={`admin-tab ${tab === 'contacts' ? 'active' : ''}`} onClick={() => setTab('contacts')}>Contacts ({contacts.length})</button>
                    <button className={`admin-tab ${tab === 'work' ? 'active' : ''}`} onClick={() => setTab('work')}>Work ({work.length})</button>
                    <button className={`admin-tab ${tab === 'jobs' ? 'active' : ''}`} onClick={() => setTab('jobs')}>Jobs ({jobs.length})</button>
                </div>

                {tab === 'overview' && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', borderTop: '1px solid var(--dim)', borderLeft: '1px solid var(--dim)' }}>
                        {[
                            { l: 'Case Studies', v: totals.work ?? 0 },
                            { l: 'Active Jobs', v: totals.activeJobs ?? 0 },
                            { l: 'New Contacts', v: totals.newContacts ?? 0 },
                            { l: 'All Contacts', v: totals.contacts ?? 0 },
                            { l: 'All Jobs', v: totals.jobs ?? 0 },
                        ].map((s, i) => (
                            <div key={i} style={{ padding: 36, borderRight: '1px solid var(--dim)', borderBottom: '1px solid var(--dim)' }}>
                                <div className="label-mono" style={{ marginBottom: 16 }}>{s.l}</div>
                                <div style={{ fontSize: 64, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 0.9, color: i === 2 ? 'var(--neon)' : 'var(--ink)' }}>{s.v}</div>
                            </div>
                        ))}
                    </div>
                )}

                {tab === 'contacts' && (
                    <div style={{ overflowX: 'auto' }}>
                        <table className="admin-table">
                            <thead>
                                <tr><th>Name</th><th>Type</th><th>Budget</th><th>Services</th><th>Status</th></tr>
                            </thead>
                            <tbody>
                                {contacts.length === 0 && <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--ink-3)', fontFamily: 'Instrument Serif, serif', fontStyle: 'italic' }}>No contacts yet</td></tr>}
                                {contacts.map((c) => (
                                    <tr key={c._id}>
                                        <td>
                                            <div style={{ fontWeight: 500 }}>{c.name}</div>
                                            <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>{c.email}</div>
                                        </td>
                                        <td style={{ textTransform: 'capitalize' }}>{c.type}</td>
                                        <td style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, textTransform: 'uppercase' }}>{c.budget || '—'}</td>
                                        <td style={{ fontSize: 12 }}>{c.services?.join(', ') || '—'}</td>
                                        <td>
                                            <select value={c.status} onChange={(e) => updateContact(c._id, e.target.value)} style={{ padding: '6px 10px', fontSize: 12, borderBottom: '1px solid var(--dim)' }}>
                                                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                                            </select>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {tab === 'work' && (
                    <div style={{ overflowX: 'auto' }}>
                        <table className="admin-table">
                            <thead><tr><th></th><th>Title</th><th>Client</th><th>Year</th><th>Category</th><th>Featured</th></tr></thead>
                            <tbody>
                                {work.map((w) => (
                                    <tr key={w._id}>
                                        <td><img src={w.coverImage} alt="" style={{ width: 50, height: 50, objectFit: 'cover' }} /></td>
                                        <td style={{ fontWeight: 500 }}>{w.title}</td>
                                        <td>{w.client}</td>
                                        <td>{w.year}</td>
                                        <td style={{ textTransform: 'capitalize' }}>{w.category}</td>
                                        <td>{w.featured ? <span style={{ color: 'var(--neon)' }}>★</span> : '—'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {tab === 'jobs' && (
                    <div style={{ overflowX: 'auto' }}>
                        <table className="admin-table">
                            <thead><tr><th>Title</th><th>Team</th><th>Type</th><th>Location</th><th>Active</th></tr></thead>
                            <tbody>
                                {jobs.map((j) => (
                                    <tr key={j._id}>
                                        <td style={{ fontWeight: 500 }}>{j.title}</td>
                                        <td style={{ textTransform: 'capitalize' }}>{j.team}</td>
                                        <td style={{ textTransform: 'capitalize' }}>{j.type}</td>
                                        <td>{j.location}{j.remote ? ' · Remote' : ''}</td>
                                        <td>{j.active ? <span style={{ color: 'var(--green)' }}>● Active</span> : '—'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </section>
    );
}
