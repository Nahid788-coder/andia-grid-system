import { useEffect, useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import PageLoader from './components/PageLoader.jsx';
import Cursor from './components/Cursor.jsx';

import Home from './pages/Home.jsx';
import Work from './pages/Work.jsx';
import WorkDetail from './pages/WorkDetail.jsx';
import About from './pages/About.jsx';
import Careers from './pages/Careers.jsx';
import Contact from './pages/Contact.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Admin from './pages/Admin.jsx';

import { useAuth } from './context/AuthContext.jsx';

function ProtectedRoute({ children, adminOnly }) {
    const { user } = useAuth();
    if (!user) return <Navigate to="/login" replace />;
    if (adminOnly && user.role !== 'admin') return <Navigate to="/" replace />;
    return children;
}

function ScrollToTop() {
    const { pathname } = useLocation();
    useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
    return null;
}

function PageTransition() {
    const { pathname } = useLocation();
    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={pathname}
                className="page-transition"
                initial={{ scaleY: 1 }}
                animate={{ scaleY: 0 }}
                exit={{ scaleY: 1 }}
                transition={{ duration: 0.6, ease: [0.85, 0, 0.15, 1] }}
                style={{ originY: 1, pointerEvents: 'none' }}
            />
        </AnimatePresence>
    );
}

export default function App() {
    const [loaded, setLoaded] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const t = setTimeout(() => setLoaded(true), 1100);
        return () => clearTimeout(t);
    }, []);

    return (
        <>
            <PageLoader gone={loaded} />
            <Cursor />
            <ScrollToTop />
            <ScrollProgress />
            <Navbar />
            <PageTransition />
            <main>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <Routes location={location}>
                            <Route path="/" element={<Home />} />
                            <Route path="/work" element={<Work />} />
                            <Route path="/work/:slug" element={<WorkDetail />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/careers" element={<Careers />} />
                            <Route path="/contact" element={<Contact />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/admin" element={<ProtectedRoute adminOnly><Admin /></ProtectedRoute>} />
                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </motion.div>
                </AnimatePresence>
            </main>
            <Footer />
        </>
    );
}
