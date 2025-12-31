import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube, Heart } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3 className="footer-logo">SundaraSoul Yoga</h3>
                        <p className="footer-tagline">
                            Find Peace, Presence & Purpose
                        </p>
                        <p className="footer-text">
                            Led by Nancy Tvedt, ERYT 200/500<br />
                            Atlanta, Georgia
                        </p>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-title">Quick Links</h4>
                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About Nancy</Link></li>
                            <li><Link to="/classes">Classes</Link></li>
                            <li><Link to="/retreats">Retreats</Link></li>
                            <li><Link to="/testimonials">Testimonials</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-title">Contact</h4>
                        <ul className="footer-contact">
                            <li>
                                <Mail size={18} className="contact-icon" />
                                <a href="mailto:nancy@sundarasoulyoga.com">nancy@sundarasoulyoga.com</a>
                            </li>
                            <li>
                                <Phone size={18} className="contact-icon" />
                                <a href="tel:+14045551234">(404) 555-1234</a>
                            </li>
                            <li>
                                <MapPin size={18} className="contact-icon" />
                                <span>Atlanta, GA</span>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-title">Stay Connected</h4>
                        <p className="footer-text">Join our newsletter for updates on classes, retreats, and wellness tips.</p>
                        <form className="newsletter-form">
                            <input
                                type="email"
                                placeholder="Your email"
                                className="newsletter-input"
                                aria-label="Email for newsletter"
                            />
                            <button type="submit" className="btn btn-primary newsletter-btn">
                                Subscribe
                            </button>
                        </form>
                        <div className="social-links">
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                                <Instagram size={20} />
                            </a>
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                                <Facebook size={20} />
                            </a>
                            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                                <Youtube size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} SundaraSoul Yoga. All rights reserved.</p>
                    <p className="footer-credit">
                        Crafted with <Heart size={14} fill="var(--terracotta-accent)" color="var(--terracotta-accent)" className="heart-icon" /> in Atlanta
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
