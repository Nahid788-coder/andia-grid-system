import { useEffect, useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobOpen, setMobOpen] = useState(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 30);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const links = [
        { to: '/work', label: 'Work' },
        { to: '/about', label: 'About' },
        { to: '/careers', label: 'Careers' },
        { to: '/contact', label: 'Contact' },
    ];

    return (
        <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-inner">
                <Link to="/" className="brand">
                    Lyric<em>°</em>
                    <span className="blink"></span>
                </Link>

                <ul className={`nav-menu ${mobOpen ? 'open' : ''}`}>
                    {links.map((l) => (
                        <li key={l.to}>
                            <NavLink
                                to={l.to}
                                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                                onClick={() => setMobOpen(false)}
                            >
                                {l.label}
                            </NavLink>
                        </li>
                    ))}
                    {user?.role === 'admin' && (
                        <li><NavLink to="/admin" className="nav-link">Admin</NavLink></li>
                    )}
                </ul>

                <div className="nav-actions">
                    {user ? (
                        <button className="btn btn-outline btn-sm" onClick={() => { logout(); navigate('/'); }}>Logout</button>
                    ) : (
                        <Link to="/contact" className="btn btn-primary btn-sm">Start a Project ↗</Link>
                    )}
                    <button className="hamburger" onClick={() => setMobOpen((o) => !o)} aria-label="Menu">
                        <span></span><span></span><span></span>
                    </button>
                </div>
            </div>
        </nav>
    );
}
