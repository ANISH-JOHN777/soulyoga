import { useState } from 'react';
import { Star } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
    const [activeCategory, setActiveCategory] = useState('all');

    const testimonials = [
        {
            name: 'Jennifer L.',
            location: 'Atlanta, GA',
            category: 'studio',
            text: 'Nancy is an incredible teacher. Her classes are the perfect blend of challenge and relaxation. I always leave feeling centered and energized.',
            rating: 5,
        },
        {
            name: 'Michael R.',
            location: 'Decatur, GA',
            category: 'studio',
            text: 'I was completely new to yoga and Nancy made me feel so welcome. She takes time to explain everything and offers modifications for all levels.',
            rating: 5,
        },
        {
            name: 'Sarah M.',
            location: 'Atlanta, GA',
            category: 'retreat',
            text: 'The Tuscany retreat was life-changing. Nancy created such a safe, nurturing space for us to grow. The combination of yoga, amazing food, and the beautiful Italian countryside was pure magic.',
            rating: 5,
        },
        {
            name: 'David K.',
            location: 'Marietta, GA',
            category: 'online',
            text: 'The Zoom classes are fantastic! I travel a lot for work, and being able to practice with Nancy from anywhere keeps me grounded and consistent.',
            rating: 5,
        },
        {
            name: 'Lisa P.',
            location: 'Buckhead, GA',
            category: 'studio',
            text: 'Nancy\'s restorative classes have helped me manage my chronic pain better than anything else I\'ve tried. She\'s knowledgeable, compassionate, and truly cares about her students.',
            rating: 5,
        },
        {
            name: 'Amanda T.',
            location: 'San Francisco, CA',
            category: 'retreat',
            text: 'The El Salvador retreat exceeded all expectations. Surfing in the morning, yoga in the afternoon, and the most amazing sunsets. Nancy curated every detail perfectly.',
            rating: 5,
        },
        {
            name: 'Robert H.',
            location: 'Atlanta, GA',
            category: 'online',
            text: 'As a beginner, I was nervous about joining online classes, but Nancy makes everyone feel included. Her cues are clear and her energy is contagious.',
            rating: 5,
        },
        {
            name: 'Emily W.',
            location: 'Roswell, GA',
            category: 'studio',
            text: 'I\'ve been practicing with Nancy for 3 years now. She\'s helped me grow not just in my physical practice, but in my mindfulness and overall well-being.',
            rating: 5,
        },
        {
            name: 'Carlos M.',
            location: 'Atlanta, GA',
            category: 'retreat',
            text: 'The Blue Ridge Mountain retreat was the perfect weekend escape. Nancy created a beautiful balance of yoga, nature, and community. I left feeling completely renewed.',
            rating: 5,
        },
    ];

    const filteredTestimonials = activeCategory === 'all'
        ? testimonials
        : testimonials.filter(t => t.category === activeCategory);

    return (
        <div className="testimonials-page">
            {/* Hero Section */}
            <section className="testimonials-hero">
                <div className="container">
                    <h1 className="page-title fade-in-up">Student Testimonials</h1>
                    <p className="page-subtitle fade-in-up">
                        Hear from our community of yogis
                    </p>
                </div>
            </section>

            {/* Filter Section */}
            <section className="section filter-section">
                <div className="container">
                    <div className="filter-buttons">
                        <button
                            className={`filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
                            onClick={() => setActiveCategory('all')}
                        >
                            All Reviews
                        </button>
                        <button
                            className={`filter-btn ${activeCategory === 'studio' ? 'active' : ''}`}
                            onClick={() => setActiveCategory('studio')}
                        >
                            Studio Classes
                        </button>
                        <button
                            className={`filter-btn ${activeCategory === 'online' ? 'active' : ''}`}
                            onClick={() => setActiveCategory('online')}
                        >
                            Online Classes
                        </button>
                        <button
                            className={`filter-btn ${activeCategory === 'retreat' ? 'active' : ''}`}
                            onClick={() => setActiveCategory('retreat')}
                        >
                            Retreats
                        </button>
                    </div>
                </div>
            </section>

            {/* Testimonials Grid */}
            <section className="section testimonials-grid-section">
                <div className="container">
                    <div className="testimonials-grid">
                        {filteredTestimonials.map((testimonial, index) => (
                            <div key={index} className="testimonial-card card">
                                <div className="testimonial-rating">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} size={20} fill="var(--sandalwood)" color="var(--sandalwood)" className="star" />
                                    ))}
                                </div>
                                <p className="testimonial-text">"{testimonial.text}"</p>
                                <div className="testimonial-author">
                                    <div className="author-avatar">
                                        {testimonial.name.charAt(0)}
                                    </div>
                                    <div className="author-info">
                                        <h4>{testimonial.name}</h4>
                                        <p>{testimonial.location}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="section stats-section">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-item">
                            <div className="stat-number">500+</div>
                            <div className="stat-label">Happy Students</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">15+</div>
                            <div className="stat-label">Years Teaching</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">25+</div>
                            <div className="stat-label">Retreats Led</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">1000+</div>
                            <div className="stat-label">Classes Taught</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section testimonials-cta">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Start Your Journey?</h2>
                        <p>
                            Join our community and experience the transformation for yourself.
                        </p>
                        <div className="cta-buttons">
                            <a href="/classes" className="btn btn-primary">
                                Book a Class
                            </a>
                            <a href="/contact" className="btn btn-secondary">
                                Contact Nancy
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Testimonials;
