import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Heart, Zap, Lock, Users, ArrowRight } from 'lucide-react';
import '../index.css';

const Home = () => {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content fade-in">
                    <div className="hero-badge">
                        <Shield size={16} /> Campus Safety Initiative
                    </div>
                    <h1>Empowering Women,<br />Securing Our Future</h1>
                    <p className="hero-subtitle">
                        A dedicated platform to ensure safety, provide immediate support, and foster a respectful campus environment for everyone.
                    </p>
                    <div className="hero-actions">
                        <Link to="/report" className="btn btn-danger btn-lg">
                            Get Help Now <ArrowRight size={20} />
                        </Link>
                        <Link to="/dashboard" className="btn btn-secondary btn-lg">
                            Track Status <Lock size={20} />
                        </Link>
                    </div>
                </div>
                <div className="hero-visual fade-in">
                    <div className="floating-card card-1">
                        <Heart size={24} color="var(--color-secondary)" fill="var(--color-secondary)" />
                        <span>Emotional Support</span>
                    </div>
                    <div className="floating-card card-2">
                        <Zap size={24} color="#FFD700" fill="#FFD700" />
                        <span>Rapid Action</span>
                    </div>
                    <div className="floating-card card-3">
                        <Lock size={24} color="var(--color-primary)" />
                        <span>100% Secure</span>
                    </div>
                    <div className="hero-circle"></div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="features-section">
                <h2 className="section-title">How SafeHer Protects You</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="icon-wrapper">
                            <Lock size={32} color="var(--color-primary)" />
                        </div>
                        <h3>Anonymous Reporting</h3>
                        <p>Report incidents without revealing your identity. Your safety and privacy are our top priority.</p>
                    </div>
                    <div className="feature-card">
                        <div className="icon-wrapper">
                            <Zap size={32} color="var(--color-secondary)" />
                        </div>
                        <h3>Swift Action</h3>
                        <p>Our rapid response team and AI-driven prioritization ensure that urgent cases are handled immediately.</p>
                    </div>
                    <div className="feature-card">
                        <div className="icon-wrapper">
                            <Users size={32} color="var(--color-primary)" />
                        </div>
                        <h3>Community Support</h3>
                        <p>Connect with support groups and counselors who understand and are here to help you heal.</p>
                    </div>
                </div>
            </section>

            {/* Statistics / Trust Section */}
            <section className="stats-section">
                <div className="stat-item">
                    <span className="stat-number">24/7</span>
                    <span className="stat-label">Support Available</span>
                </div>
                <div className="stat-item">
                    <span className="stat-number">100%</span>
                    <span className="stat-label">Confidentiality</span>
                </div>
                <div className="stat-item">
                    <span className="stat-number">500+</span>
                    <span className="stat-label">Safety Volunteers</span>
                </div>
            </section>

            <style>{`
                .home-page {
                    display: flex;
                    flex-direction: column;
                    gap: 4rem;
                }

                /* Hero Styles */
                .hero-section {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    align-items: center;
                    gap: 2rem;
                    padding: 3rem 0;
                    min-height: 80vh;
                }
                .hero-content {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }
                .hero-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    background: rgba(106, 13, 173, 0.1);
                    color: var(--color-primary);
                    padding: 8px 16px;
                    border-radius: 20px;
                    font-weight: 600;
                    font-size: 0.9rem;
                    width: fit-content;
                }
                h1 {
                    font-size: 3.5rem;
                    line-height: 1.1;
                    font-weight: 800;
                    background: var(--gradient-main);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
                .hero-subtitle {
                    font-size: 1.2rem;
                    color: #555;
                    max-width: 500px;
                }
                .hero-actions {
                    display: flex;
                    gap: 1rem;
                    margin-top: 1rem;
                }
                .btn-lg {
                    padding: 14px 28px;
                    font-size: 1.1rem;
                }

                /* Hero Visual Animation */
                .hero-visual {
                    position: relative;
                    height: 400px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }
                .hero-circle {
                    width: 350px;
                    height: 350px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, rgba(75, 0, 130, 0.1), rgba(255, 105, 180, 0.1));
                    position: absolute;
                    z-index: 0;
                }
                .floating-card {
                    position: absolute;
                    background: white;
                    padding: 15px 25px;
                    border-radius: 12px;
                    box-shadow: var(--shadow-lg);
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    font-weight: 600;
                    z-index: 1;
                    animation: float 6s ease-in-out infinite;
                }
                .card-1 { top: 10%; right: 10%; animation-delay: 0s; }
                .card-2 { bottom: 20%; left: 10%; animation-delay: 2s; }
                .card-3 { top: 40%; right: 5%; animation-delay: 4s; }

                @keyframes float {
                    0% { transform: translateY(0); }
                    50% { transform: translateY(-20px); }
                    100% { transform: translateY(0); }
                }

                /* Features Section */
                .section-title {
                    text-align: center;
                    font-size: 2.5rem;
                    margin-bottom: 3rem;
                    color: var(--color-primary);
                }
                .features-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 2rem;
                    padding: 0 1rem;
                }
                .feature-card {
                    background: white;
                    padding: 2rem;
                    border-radius: var(--radius-lg);
                    box-shadow: var(--shadow-md);
                    transition: transform 0.3s;
                    border: 1px solid rgba(0,0,0,0.05);
                }
                .feature-card:hover {
                    transform: translateY(-5px);
                    box-shadow: var(--shadow-lg);
                    border-color: var(--color-secondary);
                }
                .icon-wrapper {
                    width: 60px;
                    height: 60px;
                    background: rgba(75, 0, 130, 0.05);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-bottom: 1.5rem;
                }
                .feature-card h3 {
                    font-size: 1.5rem;
                    margin-bottom: 1rem;
                    color: var(--color-text);
                }
                .feature-card p {
                    color: #666;
                }

                /* Stats Section */
                .stats-section {
                    background: var(--color-primary);
                    color: white;
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 2rem;
                    padding: 4rem;
                    border-radius: var(--radius-lg);
                    text-align: center;
                }
                .stat-number {
                    display: block;
                    font-size: 3rem;
                    font-weight: 800;
                    margin-bottom: 0.5rem;
                    color: var(--color-secondary);
                }
                .stat-label {
                    font-size: 1.2rem;
                    opacity: 0.9;
                }

                @media (max-width: 968px) {
                    .hero-section {
                        grid-template-columns: 1fr;
                        text-align: center;
                        min-height: auto;
                    }
                    .hero-content {
                        align-items: center;
                    }
                    .hero-visual {
                        margin-top: 3rem;
                        display: none; /* Hide visual on mobile for cleaner look or adjust height */
                    }
                    h1 { font-size: 2.5rem; }
                    .stats-section {
                        grid-template-columns: 1fr;
                        padding: 2rem;
                    }
                }
            `}</style>
        </div>
    );
};

export default Home;
