import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Instagram, Facebook, Youtube } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission
        alert('Thank you for your message! Nancy will get back to you soon.');
        setFormData({
            name: '',
            email: '',
            phone: '',
            subject: '',
            message: '',
        });
    };

    return (
        <div className="contact-page">
            {/* Hero Section */}
            <section className="contact-hero">
                <div className="container">
                    <h1 className="page-title fade-in-up">Get in Touch</h1>
                    <p className="page-subtitle fade-in-up">
                        Have questions? We'd love to hear from you.
                    </p>
                </div>
            </section>

            {/* Contact Content */}
            <section className="section contact-content">
                <div className="container">
                    <div className="contact-grid">
                        {/* Contact Form */}
                        <div className="contact-form-section">
                            <h2>Send a Message</h2>
                            <p className="form-intro">
                                Fill out the form below and Nancy will get back to you within 24 hours.
                            </p>
                            <form onSubmit={handleSubmit} className="contact-form">
                                <div className="form-group">
                                    <label htmlFor="name">Full Name *</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Your name"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">Email Address *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="your.email@example.com"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="phone">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="(404) 555-1234"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="subject">Subject *</label>
                                    <select
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select a subject</option>
                                        <option value="class">Class Information</option>
                                        <option value="retreat">Retreat Inquiry</option>
                                        <option value="private">Private Session</option>
                                        <option value="general">General Question</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message">Message *</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        placeholder="Tell us how we can help you..."
                                    ></textarea>
                                </div>

                                <button type="submit" className="btn btn-primary submit-btn">
                                    Send Message
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div className="contact-info-section">
                            <h2>Contact Information</h2>

                            <div className="info-card card">
                                <div className="info-icon">
                                    <Mail size={32} strokeWidth={1.5} />
                                </div>
                                <h3>Email</h3>
                                <p>
                                    <a href="mailto:nancy@sundarasoulyoga.com">
                                        nancy@sundarasoulyoga.com
                                    </a>
                                </p>
                            </div>

                            <div className="info-card card">
                                <div className="info-icon">
                                    <Phone size={32} strokeWidth={1.5} />
                                </div>
                                <h3>Phone</h3>
                                <p>
                                    <a href="tel:+14045551234">(404) 555-1234</a>
                                </p>
                            </div>

                            <div className="info-card card">
                                <div className="info-icon">
                                    <MapPin size={32} strokeWidth={1.5} />
                                </div>
                                <h3>Location</h3>
                                <p>
                                    Atlanta, Georgia<br />
                                    <em>Studio address provided upon registration</em>
                                </p>
                            </div>

                            <div className="info-card card">
                                <div className="info-icon">
                                    <Clock size={32} strokeWidth={1.5} />
                                </div>
                                <h3>Office Hours</h3>
                                <p>
                                    Monday - Friday: 9:00 AM - 6:00 PM<br />
                                    Saturday: 10:00 AM - 4:00 PM<br />
                                    Sunday: Closed
                                </p>
                            </div>

                            <div className="social-section">
                                <h3>Follow Us</h3>
                                <div className="social-links">
                                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">
                                        <Instagram size={20} />
                                        Instagram
                                    </a>
                                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link">
                                        <Facebook size={20} />
                                        Facebook
                                    </a>
                                    <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-link">
                                        <Youtube size={20} />
                                        YouTube
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="section newsletter-section">
                <div className="container">
                    <div className="newsletter-content">
                        <h2>Stay Connected</h2>
                        <p>
                            Subscribe to our newsletter for class updates, retreat announcements,
                            and wellness tips delivered to your inbox.
                        </p>
                        <form className="newsletter-form">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                required
                                aria-label="Email for newsletter"
                            />
                            <button type="submit" className="btn btn-primary">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
