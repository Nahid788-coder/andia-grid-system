import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useMutation } from '../hooks/useFetch';
import PhoneInput from '../components/PhoneInput.jsx';

const SERVICE_OPTIONS = ['Branding', 'Web', 'Product', 'Campaign', 'Motion', 'Film', 'Strategy'];

export default function Contact() {
    const { mutate, loading } = useMutation('/contacts');
    const [form, setForm] = useState({
        name: '', email: '', phone: '', company: '',
        type: 'project', budget: '', services: [], message: '',
    });

    const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

    const toggleService = (s) => {
        setForm((f) => ({
            ...f,
            services: f.services.includes(s) ? f.services.filter((x) => x !== s) : [...f.services, s],
        }));
    };

    const submit = async (e) => {
        e.preventDefault();
        try {
            await mutate(form);
            toast.success('Message sent. We respond within 48h.');
            setForm({ name: '', email: '', phone: '', company: '', type: 'project', budget: '', services: [], message: '' });
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed');
        }
    };

    return (
        <>
            <header className="page-title-bar">
                <div className="container">
                    <div className="label-mono">Contact · Always Open</div>
                    <h1 style={{ marginTop: 24 }}>Let's <em>talk</em>.</h1>
                    <p>Drop a note. Tell us what's cooking. We respond personally within 48 hours.</p>
                </div>
            </header>

            <section className="section">
                <div className="container">
                    <div className="contact-grid">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.7 }}
                        >
                            <div className="label-mono" style={{ marginBottom: 30 }}>Reach us</div>

                            <div className="contact-card">
                                <h5>For projects</h5>
                                <a href="mailto:hello@lyricstudio.co" className="v">hello@lyricstudio.co</a>
                            </div>
                            <div className="contact-card">
                                <h5>For careers</h5>
                                <a href="mailto:careers@lyricstudio.co" className="v">careers@lyricstudio.co</a>
                            </div>
                            <div className="contact-card">
                                <h5>For press</h5>
                                <a href="mailto:press@lyricstudio.co" className="v">press@lyricstudio.co</a>
                            </div>
                            <div className="contact-card">
                                <h5>Mumbai</h5>
                                <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--ink-2)' }}>4F, Apollo Mills · Lower Parel · 400013</p>
                            </div>
                        </motion.div>

                        <motion.form
                            onSubmit={submit}
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.7 }}
                            style={{ paddingTop: 12 }}
                        >
                            <div className="row-2">
                                <div className="field">
                                    <label>Name *</label>
                                    <input name="name" value={form.name} onChange={onChange} required />
                                </div>
                                <div className="field">
                                    <label>Company</label>
                                    <input name="company" value={form.company} onChange={onChange} />
                                </div>
                            </div>
                            <div className="row-2">
                                <div className="field">
                                    <label>Email *</label>
                                    <input name="email" type="email" value={form.email} onChange={onChange} required />
                                </div>
                                <div className="field">
                                    <label>Phone</label>
                                    <PhoneInput name="phone" value={form.phone} onChange={onChange} />
                                </div>
                            </div>

                            <div className="field">
                                <label>What is this about?</label>
                                <select name="type" value={form.type} onChange={onChange}>
                                    <option value="project">A project</option>
                                    <option value="collaboration">A collaboration</option>
                                    <option value="press">Press / interview</option>
                                    <option value="careers">Career opportunity</option>
                                    <option value="general">Just saying hi</option>
                                </select>
                            </div>

                            {form.type === 'project' && (
                                <>
                                    <div className="field">
                                        <label>Services needed (multi-select)</label>
                                        <div className="service-tags">
                                            {SERVICE_OPTIONS.map((s) => (
                                                <button
                                                    key={s}
                                                    type="button"
                                                    className={`service-tag ${form.services.includes(s) ? 'selected' : ''}`}
                                                    onClick={() => toggleService(s)}
                                                >
                                                    {s}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="field">
                                        <label>Approximate budget</label>
                                        <select name="budget" value={form.budget} onChange={onChange}>
                                            <option value="">— Select —</option>
                                            <option value="under-5L">Under ₹5 L</option>
                                            <option value="5-15L">₹5 – 15 L</option>
                                            <option value="15-50L">₹15 – 50 L</option>
                                            <option value="50L-1Cr">₹50 L – 1 Cr</option>
                                            <option value="1Cr+">₹1 Cr+</option>
                                            <option value="undisclosed">Prefer to discuss</option>
                                        </select>
                                    </div>
                                </>
                            )}

                            <div className="field">
                                <label>Tell us more *</label>
                                <textarea
                                    name="message"
                                    value={form.message}
                                    onChange={onChange}
                                    placeholder="What's the project? What's the ambition? What does success look like?"
                                    required
                                    style={{ minHeight: 180 }}
                                />
                            </div>

                            <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
                                {loading ? 'Sending...' : 'Send Message ↗'}
                            </button>
                        </motion.form>
                    </div>
                </div>
            </section>
        </>
    );
}
