import { Calendar, Clock, Video, Check, User, Droplets, PhoneOff, Heart, Sparkles, HandHeart } from 'lucide-react';
import './Classes.css';

const Classes = () => {
    const studioClasses = [
        {
            name: 'Morning Flow',
            day: 'Monday & Wednesday',
            time: '7:00 AM - 8:00 AM',
            level: 'All Levels',
            description: 'Start your day with energizing vinyasa flow to awaken body and mind.',
        },
        {
            name: 'Gentle Yoga',
            day: 'Tuesday & Thursday',
            time: '10:00 AM - 11:00 AM',
            level: 'Beginner',
            description: 'Slow-paced practice perfect for beginners or those seeking gentle movement.',
        },
        {
            name: 'Power Vinyasa',
            day: 'Wednesday & Friday',
            time: '6:00 PM - 7:15 PM',
            level: 'Intermediate',
            description: 'Dynamic, challenging flow to build strength, flexibility, and endurance.',
        },
        {
            name: 'Restorative Yoga',
            day: 'Saturday',
            time: '4:00 PM - 5:30 PM',
            level: 'All Levels',
            description: 'Deep relaxation and healing through supported poses and breathwork.',
        },
    ];

    const zoomClasses = [
        {
            name: 'Virtual Morning Flow',
            day: 'Tuesday & Thursday',
            time: '6:30 AM - 7:30 AM',
            level: 'All Levels',
            description: 'Join from anywhere for an energizing start to your day.',
        },
        {
            name: 'Lunchtime Stretch',
            day: 'Monday, Wednesday, Friday',
            time: '12:00 PM - 12:30 PM',
            level: 'All Levels',
            description: 'Quick midday reset to release tension and refresh your energy.',
        },
        {
            name: 'Evening Unwind',
            day: 'Sunday',
            time: '7:00 PM - 8:00 PM',
            level: 'All Levels',
            description: 'Gentle practice to release the week and prepare for restful sleep.',
        },
    ];

    const pricingOptions = [
        {
            name: 'Drop-In',
            price: '$25',
            description: 'Single class',
            features: ['No commitment', 'Try before you commit', 'Valid for 30 days'],
        },
        {
            name: '5-Class Pack',
            price: '$110',
            description: '$22 per class',
            features: ['Save $15', 'Valid for 2 months', 'Mix studio & online'],
            popular: false,
        },
        {
            name: '10-Class Pack',
            price: '$200',
            description: '$20 per class',
            features: ['Save $50', 'Valid for 3 months', 'Mix studio & online'],
            popular: true,
        },
        {
            name: 'Unlimited Monthly',
            price: '$150',
            description: 'Unlimited classes',
            features: ['Best value', 'All studio classes', 'All online classes', 'Cancel anytime'],
            popular: false,
        },
    ];

    return (
        <div className="classes-page">
            {/* Hero Section */}
            <section className="classes-hero">
                <div className="container">
                    <h1 className="page-title fade-in-up">Class Schedule</h1>
                    <p className="page-subtitle fade-in-up">
                        Find your perfect practice in Atlanta or join us online
                    </p>
                </div>
            </section>

            {/* In-Studio Classes */}
            <section className="section studio-classes">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">In-Studio Classes</h2>
                        <p className="section-description">
                            Join us at our serene Atlanta studio for intimate, hands-on instruction
                        </p>
                    </div>
                    <div className="classes-grid">
                        {studioClasses.map((classItem, index) => (
                            <div key={index} className="class-card card">
                                <div className="class-header">
                                    <h3>{classItem.name}</h3>
                                    <span className={`level-badge level-${classItem.level.toLowerCase().replace(' ', '-')}`}>
                                        {classItem.level}
                                    </span>
                                </div>
                                <div className="class-details">
                                    <div className="class-info">
                                        <Calendar size={18} className="info-icon" />
                                        <span>{classItem.day}</span>
                                    </div>
                                    <div className="class-info">
                                        <Clock size={18} className="info-icon" />
                                        <span>{classItem.time}</span>
                                    </div>
                                </div>
                                <p className="class-description">{classItem.description}</p>
                                <button className="btn btn-primary class-btn">Book This Class</button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Online Zoom Classes */}
            <section className="section zoom-classes">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Virtual Zoom Classes</h2>
                        <p className="section-description">
                            Practice from anywhere with live online instruction
                        </p>
                    </div>
                    <div className="classes-grid">
                        {zoomClasses.map((classItem, index) => (
                            <div key={index} className="class-card card zoom-card">
                                <div className="zoom-badge">
                                    <Video size={16} />
                                    <span>Live Online</span>
                                </div>
                                <div className="class-header">
                                    <h3>{classItem.name}</h3>
                                    <span className={`level-badge level-${classItem.level.toLowerCase().replace(' ', '-')}`}>
                                        {classItem.level}
                                    </span>
                                </div>
                                <div className="class-details">
                                    <div className="class-info">
                                        <Calendar size={18} className="info-icon" />
                                        <span>{classItem.day}</span>
                                    </div>
                                    <div className="class-info">
                                        <Clock size={18} className="info-icon" />
                                        <span>{classItem.time}</span>
                                    </div>
                                </div>
                                <p className="class-description">{classItem.description}</p>
                                <button className="btn btn-secondary class-btn">Join on Zoom</button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section className="section pricing-section">
                <div className="container">
                    <h2 className="section-title">Pricing Options</h2>
                    <p className="section-description">
                        Flexible pricing to fit your lifestyle and budget
                    </p>
                    <div className="pricing-grid">
                        {pricingOptions.map((option, index) => (
                            <div
                                key={index}
                                className={`pricing-card card ${option.popular ? 'popular' : ''}`}
                            >
                                {option.popular && <div className="popular-badge">Most Popular</div>}
                                <h3 className="pricing-name">{option.name}</h3>
                                <div className="pricing-price">{option.price}</div>
                                <p className="pricing-description">{option.description}</p>
                                <ul className="pricing-features">
                                    {option.features.map((feature, idx) => (
                                        <li key={idx}>
                                            <Check size={18} className="feature-check" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <button className={`btn ${option.popular ? 'btn-primary' : 'btn-secondary'} pricing-btn`}>
                                    Select Plan
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* What to Expect */}
            <section className="section expect-section">
                <div className="container">
                    <h2 className="section-title">What to Expect</h2>
                    <div className="expect-grid grid grid-3">
                        <div className="expect-item">
                            <div className="expect-icon">
                                <HandHeart size={48} strokeWidth={1.5} />
                            </div>
                            <h3>Arrive Early</h3>
                            <p>Come 10-15 minutes before class to settle in and set your intention.</p>
                        </div>
                        <div className="expect-item">
                            <div className="expect-icon">
                                <User size={48} strokeWidth={1.5} />
                            </div>
                            <h3>Bring Your Mat</h3>
                            <p>Mats and props are available, but feel free to bring your own.</p>
                        </div>
                        <div className="expect-item">
                            <div className="expect-icon">
                                <Droplets size={48} strokeWidth={1.5} />
                            </div>
                            <h3>Stay Hydrated</h3>
                            <p>Bring water and wear comfortable, breathable clothing.</p>
                        </div>
                        <div className="expect-item">
                            <div className="expect-icon">
                                <PhoneOff size={48} strokeWidth={1.5} />
                            </div>
                            <h3>Silence Devices</h3>
                            <p>Create a peaceful environment by turning off your phone.</p>
                        </div>
                        <div className="expect-item">
                            <div className="expect-icon">
                                <Heart size={48} strokeWidth={1.5} />
                            </div>
                            <h3>Listen to Your Body</h3>
                            <p>Honor where you are today and modify as needed.</p>
                        </div>
                        <div className="expect-item">
                            <div className="expect-icon">
                                <Sparkles size={48} strokeWidth={1.5} />
                            </div>
                            <h3>Enjoy the Journey</h3>
                            <p>Yoga is a practice, not a performance. Be present and enjoy!</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Classes;
