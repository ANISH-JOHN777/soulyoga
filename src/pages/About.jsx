import { GraduationCap, Flower2, Brain, Sparkles, Heart, Star, Leaf, BookOpen, Users, Zap } from 'lucide-react';
import './About.css';

const About = () => {
    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="about-hero">
                <div className="container">
                    <h1 className="page-title fade-in-up">Meet Nancy Tvedt</h1>
                    <p className="page-subtitle fade-in-up">
                        ERYT 200/500 | Yoga Alliance Certified | Atlanta, GA
                    </p>
                </div>
            </section>

            {/* Nancy's Story */}
            <section className="section nancy-story">
                <div className="container">
                    <div className="story-grid">
                        <div className="story-image">
                            <div className="image-placeholder">
                                <Leaf size={120} strokeWidth={1} className="placeholder-icon" />
                            </div>
                            <div className="image-accent"></div>
                        </div>
                        <div className="story-content">
                            <h2>Nancy's Journey</h2>
                            <p>
                                Nancy Tvedt's journey into yoga began over 15 years ago as a personal quest for
                                balance and healing. What started as a physical practice quickly evolved into a
                                profound spiritual awakening that transformed every aspect of her life.
                            </p>
                            <p>
                                After experiencing the life-changing benefits of yoga firsthand, Nancy felt called
                                to share this ancient wisdom with others. She completed her 200-hour teacher training
                                in 2010, followed by an advanced 500-hour certification, earning her Experienced
                                Registered Yoga Teacher (ERYT) credentials from Yoga Alliance.
                            </p>
                            <p>
                                Today, Nancy brings her wealth of knowledge, compassionate teaching style, and
                                genuine passion for wellness to every class and retreat. Her approach honors
                                traditional yoga philosophy while making the practice accessible and relevant
                                for modern life.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Certifications */}
            <section className="section certifications-section">
                <div className="container">
                    <h2 className="section-title">Certifications & Training</h2>
                    <div className="certifications-grid grid grid-2">
                        <div className="cert-card card">
                            <div className="cert-icon">
                                <GraduationCap size={48} strokeWidth={1.5} />
                            </div>
                            <h3>ERYT 200</h3>
                            <p>Experienced Registered Yoga Teacher - 200 Hour</p>
                            <span className="cert-org">Yoga Alliance</span>
                        </div>

                        <div className="cert-card card">
                            <div className="cert-icon">
                                <GraduationCap size={48} strokeWidth={1.5} />
                            </div>
                            <h3>ERYT 500</h3>
                            <p>Experienced Registered Yoga Teacher - 500 Hour</p>
                            <span className="cert-org">Yoga Alliance</span>
                        </div>

                        <div className="cert-card card">
                            <div className="cert-icon">
                                <Leaf size={48} strokeWidth={1.5} />
                            </div>
                            <h3>Vinyasa Flow</h3>
                            <p>Advanced Training in Dynamic Sequencing</p>
                            <span className="cert-org">Specialized Certification</span>
                        </div>

                        <div className="cert-card card">
                            <div className="cert-icon">
                                <Flower2 size={48} strokeWidth={1.5} />
                            </div>
                            <h3>Restorative Yoga</h3>
                            <p>Deep Relaxation & Healing Practices</p>
                            <span className="cert-org">Specialized Certification</span>
                        </div>

                        <div className="cert-card card">
                            <div className="cert-icon">
                                <Brain size={48} strokeWidth={1.5} />
                            </div>
                            <h3>Mindfulness Meditation</h3>
                            <p>Certified Meditation Instructor</p>
                            <span className="cert-org">Mindfulness Training</span>
                        </div>

                        <div className="cert-card card">
                            <div className="cert-icon">
                                <Sparkles size={48} strokeWidth={1.5} />
                            </div>
                            <h3>Yoga Therapy</h3>
                            <p>Therapeutic Applications of Yoga</p>
                            <span className="cert-org">Continuing Education</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Yoga with Nancy */}
            <section className="section why-nancy-section">
                <div className="container">
                    <h2 className="section-title">Why Yoga with Nancy?</h2>
                    <div className="why-nancy-content">
                        <div className="why-nancy-grid grid grid-3">
                            <div className="why-card">
                                <div className="why-icon">
                                    <Heart size={48} strokeWidth={1.5} />
                                </div>
                                <h3>Heart-Centered Teaching</h3>
                                <p>
                                    Nancy creates a warm, welcoming environment where students feel safe to
                                    explore, grow, and be authentically themselves.
                                </p>
                            </div>

                            <div className="why-card">
                                <div className="why-icon">
                                    <Star size={48} strokeWidth={1.5} />
                                </div>
                                <h3>Personalized Attention</h3>
                                <p>
                                    With small class sizes and individualized modifications, Nancy ensures
                                    each student receives the guidance they need.
                                </p>
                            </div>

                            <div className="why-card">
                                <div className="why-icon">
                                    <Leaf size={48} strokeWidth={1.5} />
                                </div>
                                <h3>Holistic Approach</h3>
                                <p>
                                    Beyond physical postures, Nancy integrates breathwork, meditation, and
                                    philosophy for complete transformation.
                                </p>
                            </div>

                            <div className="why-card">
                                <div className="why-icon">
                                    <BookOpen size={48} strokeWidth={1.5} />
                                </div>
                                <h3>Continuous Learning</h3>
                                <p>
                                    Nancy regularly attends workshops and trainings to bring the latest
                                    insights and techniques to her students.
                                </p>
                            </div>

                            <div className="why-card">
                                <div className="why-icon">
                                    <Users size={48} strokeWidth={1.5} />
                                </div>
                                <h3>Community Focus</h3>
                                <p>
                                    Building meaningful connections and fostering a supportive sangha is
                                    at the heart of Nancy's teaching.
                                </p>
                            </div>

                            <div className="why-card">
                                <div className="why-icon">
                                    <Zap size={48} strokeWidth={1.5} />
                                </div>
                                <h3>Transformative Experience</h3>
                                <p>
                                    Students consistently report profound shifts in their physical health,
                                    mental clarity, and spiritual awareness.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Teaching Philosophy */}
            <section className="section philosophy-section">
                <div className="container">
                    <div className="philosophy-content">
                        <h2 className="section-title">Teaching Philosophy</h2>
                        <div className="philosophy-quote">
                            <blockquote>
                                "Yoga is not about touching your toes. It's about what you learn on the way down."
                            </blockquote>
                            <cite>— Nancy Tvedt</cite>
                        </div>
                        <div className="philosophy-text">
                            <p>
                                Nancy believes that yoga is a journey of self-discovery, not a destination.
                                Her classes emphasize mindful movement, breath awareness, and the cultivation
                                of inner peace over achieving perfect poses.
                            </p>
                            <p>
                                She creates an inclusive space where students of all ages, abilities, and
                                backgrounds can explore the transformative power of yoga. Whether you're
                                seeking physical strength, stress relief, or spiritual growth, Nancy meets
                                you exactly where you are.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section about-cta">
                <div className="container">
                    <div className="cta-box">
                        <h2>Ready to Practice with Nancy?</h2>
                        <p>
                            Join us for a class or retreat and experience the SundaraSoul difference.
                        </p>
                        <div className="cta-buttons">
                            <a href="/classes" className="btn btn-primary">
                                View Class Schedule
                            </a>
                            <a href="/contact" className="btn btn-secondary">
                                Get in Touch
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
