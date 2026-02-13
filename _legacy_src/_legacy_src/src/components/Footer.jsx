import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Mail, Phone, MapPin, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section">
                    <div className="footer-brand">
                        <Shield size={24} className="icon" />
                        <h3>SafeHer Campus</h3>
                    </div>
                    <p>Empowering women through safety, support, and swift action. Together we create a secure campus environment for everyone.</p>
                </div>

                <div className="footer-section">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/report">Report Incident</Link></li>
                        <li><Link to="/dashboard">Check Status</Link></li>
                        <li><Link to="/punishment">Campus Policies</Link></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>Emergency Contacts</h4>
                    <ul className="contact-list">
                        <li><Phone size={16} /> <span>Campus Security: <strong>112</strong></span></li>
                        <li><Phone size={16} /> <span>Women Helpline: <strong>1091</strong></span></li>
                        <li><Mail size={16} /> <span>help@safeher.edu</span></li>
                        <li><MapPin size={16} /> <span>Student Center, Block A</span></li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} SafeHer Campus Initiative. Built with <Heart size={14} fill="red" color="red" /> for safety.</p>
            </div>

            <style>{`
        .footer {
            background-color: #2D004E; /* Darker than primary */
            color: #E6E6FA;
            padding: 4rem 2rem 1rem;
            margin-top: auto;
        }
        .footer-content {
            max-width: 1280px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 3rem;
            margin-bottom: 3rem;
        }
        .footer-section h3 {
            color: white;
            font-size: 1.5rem;
            margin-bottom: 1rem;
        }
        .footer-section h4 {
            color: var(--color-secondary);
            margin-bottom: 1.2rem;
            text-transform: uppercase;
            letter-spacing: 1px;
            font-size: 0.9rem;
        }
        .footer-brand {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 1rem;
        }
        .footer-brand .icon {
            color: var(--color-secondary);
            fill: var(--color-secondary);
        }
        .footer-section ul {
            list-style: none;
            padding: 0;
        }
        .footer-section ul li {
            margin-bottom: 0.8rem;
        }
        .footer-section a {
            color: #E6E6FA;
            text-decoration: none;
            transition: color 0.2s;
        }
        .footer-section a:hover {
            color: var(--color-secondary);
        }
        .contact-list li {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .footer-bottom {
            border-top: 1px solid rgba(255,255,255,0.1);
            padding-top: 1.5rem;
            text-align: center;
            font-size: 0.9rem;
            color: rgba(255,255,255,0.6);
        }
      `}</style>
        </footer>
    );
};

export default Footer;
