import { Waves, Grape, Mountain, MapPin, Calendar, Clock, Check, User, Globe, Users, Leaf, Star, Sparkles } from 'lucide-react';
import './Retreats.css';

const Retreats = () => {
    const retreats = [
        {
            title: 'El Salvador Surf & Yoga Retreat',
            location: 'El Tunco, El Salvador',
            dates: 'March 15-22, 2024',
            duration: '7 Days / 6 Nights',
            price: '$1,850',
            icon: Waves,
            highlights: [
                'Beachfront yoga sessions',
                'Surf lessons for all levels',
                'Authentic Salvadoran cuisine',
                'Volcano hiking excursion',
                'Sunset meditation',
                'All accommodations included',
            ],
            description: 'Combine the power of ocean waves with the flow of yoga in this transformative beachside retreat. Perfect for adventure seekers and soul searchers alike.',
        },
        {
            title: 'Tuscany Wellness Retreat',
            location: 'Tuscany, Italy',
            dates: 'June 10-17, 2024',
            duration: '7 Days / 6 Nights',
            price: '$2,450',
            icon: Grape,
            highlights: [
                'Villa yoga overlooking vineyards',
                'Wine tasting experiences',
                'Farm-to-table organic meals',
                'Florence day trip',
                'Cooking class with local chef',
                'Spa treatments included',
            ],
            description: 'Immerse yourself in Italian culture, cuisine, and countryside while deepening your yoga practice in the heart of Tuscany.',
        },
        {
            title: 'Blue Ridge Mountain Retreat',
            location: 'Asheville, North Carolina',
            dates: 'September 20-22, 2024',
            duration: '3 Days / 2 Nights',
            price: '$650',
            icon: Mountain,
            highlights: [
                'Mountain yoga & meditation',
                'Forest bathing walks',
                'Healthy gourmet meals',
                'Sound healing session',
                'Journaling workshops',
                'Cozy cabin accommodations',
            ],
            description: 'A weekend escape to reconnect with nature and yourself in the serene Blue Ridge Mountains, just a short drive from Atlanta.',
        },
    ];

    return (
        <div className="retreats-page">
            {/* Hero Section */}
            <section className="retreats-hero">
                <div className="container">
                    <h1 className="page-title fade-in-up">Transformative Retreats</h1>
                    <p className="page-subtitle fade-in-up">
                        Journey to breathtaking destinations for deep healing and renewal
                    </p>
                </div>
            </section>

            {/* Intro Section */}
            <section className="section retreats-intro">
                <div className="container">
                    <div className="intro-content">
                        <h2>Escape, Explore, Transform</h2>
                        <p>
                            Our yoga retreats offer more than just a vacation—they're immersive experiences
                            designed to deepen your practice, nourish your soul, and create lasting connections
                            with like-minded individuals.
                        </p>
                        <p>
                            Led by Nancy Tvedt, each retreat combines daily yoga and meditation with unique
                            cultural experiences, adventure activities, and plenty of time for rest and reflection.
                        </p>
                    </div>
                </div>
            </section>

            {/* Retreats Listing */}
            <section className="section retreats-listing">
                <div className="container">
                    <h2 className="section-title">Upcoming Retreats</h2>
                    <div className="retreats-grid">
                        {retreats.map((retreat, index) => {
                            const IconComponent = retreat.icon;
                            return (
                                <div key={index} className="retreat-card">
                                    <div className="retreat-image">
                                        <div className="image-placeholder">
                                            <IconComponent size={120} strokeWidth={1} className="placeholder-icon" />
                                        </div>
                                        <div className="retreat-price-tag">{retreat.price}</div>
                                    </div>
                                    <div className="retreat-content">
                                        <h3 className="retreat-title">{retreat.title}</h3>
                                        <div className="retreat-meta">
                                            <div className="meta-item">
                                                <MapPin size={18} className="meta-icon" />
                                                <span>{retreat.location}</span>
                                            </div>
                                            <div className="meta-item">
                                                <Calendar size={18} className="meta-icon" />
                                                <span>{retreat.dates}</span>
                                            </div>
                                            <div className="meta-item">
                                                <Clock size={18} className="meta-icon" />
                                                <span>{retreat.duration}</span>
                                            </div>
                                        </div>
                                        <p className="retreat-description">{retreat.description}</p>
                                        <div className="retreat-highlights">
                                            <h4>What's Included:</h4>
                                            <ul>
                                                {retreat.highlights.map((highlight, idx) => (
                                                    <li key={idx}>
                                                        <Check size={16} className="highlight-check" />
                                                        {highlight}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <button className="btn btn-primary retreat-btn">
                                            Register Now
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Why Retreat Section */}
            <section className="section why-retreat-section">
                <div className="container">
                    <h2 className="section-title">Why Join a Retreat?</h2>
                    <div className="why-retreat-grid grid grid-3">
                        <div className="why-retreat-card card">
                            <div className="why-retreat-icon">
                                <User size={48} strokeWidth={1.5} />
                            </div>
                            <h3>Deepen Your Practice</h3>
                            <p>
                                Immersive daily sessions allow you to explore advanced techniques and
                                refine your alignment in ways that weekly classes can't.
                            </p>
                        </div>

                        <div className="why-retreat-card card">
                            <div className="why-retreat-icon">
                                <Globe size={48} strokeWidth={1.5} />
                            </div>
                            <h3>Explore New Places</h3>
                            <p>
                                Experience stunning destinations while practicing yoga in inspiring
                                natural settings from beaches to mountains.
                            </p>
                        </div>

                        <div className="why-retreat-card card">
                            <div className="why-retreat-icon">
                                <Users size={48} strokeWidth={1.5} />
                            </div>
                            <h3>Build Community</h3>
                            <p>
                                Connect deeply with fellow yogis and create friendships that extend
                                far beyond the retreat.
                            </p>
                        </div>

                        <div className="why-retreat-card card">
                            <div className="why-retreat-icon">
                                <Leaf size={48} strokeWidth={1.5} />
                            </div>
                            <h3>Disconnect to Reconnect</h3>
                            <p>
                                Step away from daily stress and technology to rediscover your
                                authentic self and inner peace.
                            </p>
                        </div>

                        <div className="why-retreat-card card">
                            <div className="why-retreat-icon">
                                <Star size={48} strokeWidth={1.5} />
                            </div>
                            <h3>Personal Transformation</h3>
                            <p>
                                Return home with renewed energy, clarity, and tools to maintain
                                your wellness journey.
                            </p>
                        </div>

                        <div className="why-retreat-card card">
                            <div className="why-retreat-icon">
                                <Sparkles size={48} strokeWidth={1.5} />
                            </div>
                            <h3>Rest & Rejuvenation</h3>
                            <p>
                                Enjoy nourishing meals, spa treatments, and ample free time to
                                truly relax and restore.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonial Section */}
            <section className="section retreat-testimonial">
                <div className="container">
                    <div className="testimonial-box">
                        <div className="testimonial-quote">
                            <p>
                                "The Tuscany retreat was life-changing. Nancy created such a safe,
                                nurturing space for us to grow. The combination of yoga, amazing food,
                                and the beautiful Italian countryside was pure magic. I came home feeling
                                like a completely new person."
                            </p>
                            <cite>— Sarah M., Atlanta</cite>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section retreat-cta">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready for Your Journey?</h2>
                        <p>
                            Spaces are limited for each retreat. Reserve your spot today and begin
                            your transformation.
                        </p>
                        <div className="cta-buttons">
                            <a href="/contact" className="btn btn-primary">
                                Contact Nancy
                            </a>
                            <a href="/contact" className="btn btn-secondary">
                                Ask Questions
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Retreats;
