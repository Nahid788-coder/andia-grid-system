import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-mega">
                    <h2 className="footer-headline">
                        Make<br />
                        something<br />
                        <em>strange.</em>
                    </h2>
                    <div className="footer-cta">
                        <Link to="/contact" className="btn btn-primary btn-lg">Start a Project ↗</Link>
                        <Link to="/careers" className="btn btn-outline btn-lg">View Careers</Link>
                    </div>
                </div>

                <div className="footer-cols">
                    <div className="footer-col">
                        <h5>Studio</h5>
                        <Link to="/work">Work</Link>
                        <Link to="/about">About</Link>
                        <Link to="/careers">Careers</Link>
                        <Link to="/contact">Contact</Link>
                    </div>
                    <div className="footer-col">
                        <h5>Mumbai</h5>
                        <p>4F, Apollo Mills<br />Lower Parel — 400013</p>
                        <p>+91 22 6789 0911</p>
                    </div>
                    <div className="footer-col">
                        <h5>Bengaluru</h5>
                        <p>2F, Indiranagar<br />Bengaluru — 560038</p>
                        <p>+91 80 4567 8911</p>
                    </div>
                    <div className="footer-col">
                        <h5>Connect</h5>
                        <a href="#">Instagram</a>
                        <a href="#">Behance</a>
                        <a href="#">LinkedIn</a>
                        <a href="#">Newsletter</a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <span>© 2026 Lyric Studio</span>
                    <span>Made with strange affection</span>
                    <span>v3.2.0</span>
                </div>
            </div>
        </footer>
    );
}
