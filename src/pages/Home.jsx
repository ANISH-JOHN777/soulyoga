import { Link } from 'react-router-dom';
import { Heart, Award, Leaf, Users, Home as HomeIcon, Video, Plane, ArrowDown } from 'lucide-react';
import './Home.css';

const Home = () => {
    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-overlay"></div>
                <div className="container hero-content">
                    <div className="hero-text fade-in-up">
                        <h1 className="hero-title">
                            Find Peace, Presence & Purpose
                        </h1>
                        <p className="hero-subtitle">
                            with Nancy Tvedt
                        </p>
                        <p className="hero-description">
                            Experience transformative yoga practices, soul-nourishing retreats,
                            and a journey toward inner harmony in the heart of Atlanta.
                        </p>
                        <div className="hero-cta">
                            <Link to="/classes" className="btn btn-primary">
                                Book a Class
                            </Link>
                            <Link to="/retreats" className="btn btn-secondary">
                                Upcoming Retreats
                            </Link>
                            <Link to="/contact" className="btn btn-tertiary">
                                Contact Nancy
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="hero-scroll-indicator">
                    <span>Scroll to explore</span>
                    <div className="scroll-arrow">
                        <ArrowDown size={24} />
                    </div>
                </div>
            </section>

            {/* Welcome Section */}
            <section className="section welcome-section">
                <div className="container">
                    <div className="welcome-grid">
                        <div className="welcome-image">
                            <div className="image-placeholder">
                                <Leaf size={120} strokeWidth={1} className="placeholder-icon" />
                            </div>
                        </div>
                        <div className="welcome-content">
                            <h2 className="section-title">Welcome to Your Journey</h2>
                            <p>
                                At SundaraSoul Yoga, we believe that yoga is more than just physical practice—it's
                                a path to discovering your authentic self, finding balance, and cultivating inner peace.
                            </p>
                            <p>
                                Led by Nancy Tvedt, a certified Yoga Alliance ERYT 200/500 instructor, our classes
                                blend traditional wisdom with modern mindfulness to create a transformative experience
                                for practitioners of all levels.
                            </p>
                            <Link to="/about" className="btn btn-secondary">
                                Meet Nancy
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Offerings Section */}
            <section className="section offerings-section">
                <div className="container">
                    <h2 className="section-title">What We Offer</h2>
                    <div className="offerings-grid grid grid-3">
                        <div className="offering-card card">
                            <div className="offering-icon">
                                <HomeIcon size={48} strokeWidth={1.5} />
                            </div>
                            <h3>In-Studio Classes</h3>
                            <p>
                                Join us in our serene Atlanta studio for intimate, hands-on yoga sessions
                                designed to deepen your practice and connect with community.
                            </p>
                            <Link to="/classes" className="offering-link">
                                View Schedule →
                            </Link>
                        </div>

                        <div className="offering-card card">
                            <div className="offering-icon">
                                <Video size={48} strokeWidth={1.5} />
                            </div>
                            <h3>Virtual Zoom Classes</h3>
                            <p>
                                Practice from anywhere with our live online classes. Experience the same
                                quality instruction from the comfort of your own space.
                            </p>
                            <Link to="/classes" className="offering-link">
                                Join Online →
                            </Link>
                        </div>

                        <div className="offering-card card">
                            <div className="offering-icon">
                                <Plane size={48} strokeWidth={1.5} />
                            </div>
                            <h3>Transformative Retreats</h3>
                            <p>
                                Escape to breathtaking destinations like El Salvador and Italy for immersive
                                yoga retreats that rejuvenate body, mind, and spirit.
                            </p>
                            <Link to="/retreats" className="offering-link">
                                Explore Retreats →
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="section why-section">
                <div className="container">
                    <h2 className="section-title">Why Practice with Nancy?</h2>
                    <div className="why-grid grid grid-2">
                        <div className="why-item">
                            <div className="why-number">01</div>
                            <Award size={32} className="why-icon-inline" />
                            <h3>Expert Guidance</h3>
                            <p>
                                With ERYT 200/500 certification and years of experience, Nancy brings deep
                                knowledge and compassionate teaching to every session.
                            </p>
                        </div>

                        <div className="why-item">
                            <div className="why-number">02</div>
                            <Heart size={32} className="why-icon-inline" />
                            <h3>Personalized Approach</h3>
                            <p>
                                Every body is different. Nancy tailors practices to meet you where you are,
                                ensuring safe and effective progression.
                            </p>
                        </div>

                        <div className="why-item">
                            <div className="why-number">03</div>
                            <Leaf size={32} className="why-icon-inline" />
                            <h3>Holistic Wellness</h3>
                            <p>
                                Beyond asanas, we integrate breathwork, meditation, and mindfulness for
                                complete mind-body transformation.
                            </p>
                        </div>

                        <div className="why-item">
                            <div className="why-number">04</div>
                            <Users size={32} className="why-icon-inline" />
                            <h3>Community Connection</h3>
                            <p>
                                Join a supportive sangha of like-minded individuals on their wellness journey,
                                both locally and globally.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Begin Your Journey?</h2>
                        <p>
                            Whether you're new to yoga or deepening your practice, there's a place for you
                            at SundaraSoul Yoga.
                        </p>
                        <div className="cta-buttons">
                            <Link to="/classes" className="btn btn-primary">
                                Book Your First Class
                            </Link>
                            <Link to="/contact" className="btn btn-secondary">
                                Get in Touch
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
