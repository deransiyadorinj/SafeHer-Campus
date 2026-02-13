import { Link, useLocation } from 'react-router-dom';
import { Shield, Menu, X, Bell, Phone } from 'lucide-react';
import { useState } from 'react';
import '../index.css';

import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Shield, Menu, X, Bell, Phone, User, LogOut, LogIn } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import '../index.css';

const Navbar = () => {
    const { user, logout, isAuthenticated, isAdmin } = useAuth();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const handleLogout = () => {
        logout();
        navigate('/');
        setIsOpen(false);
    };

    const navLinks = [
        { path: '/', label: 'Home', show: true },
        { path: '/report', label: 'Report Incident', show: true },
        { path: '/dashboard', label: 'My Dashboard', show: isAuthenticated && !isAdmin },
        { path: '/admin', label: 'Admin Portal', show: isAdmin },
        { path: '/punishment', label: 'Policies', show: true },
    ];

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-brand">
                    <Shield size={32} className="brand-icon" />
                    <span className="brand-text">SafeHer Campus</span>
                </Link>

                {/* Desktop Menu */}
                <div className="desktop-menu">
                    {navLinks.filter(link => link.show).map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                        >
                            {link.label}
                        </Link>
                    ))}

                    {isAuthenticated ? (
                        <div className="auth-menu">
                            <span className="user-greeting">Hi, {user.name.split(' ')[0]}</span>
                            <button onClick={handleLogout} className="btn-icon" title="Logout">
                                <LogOut size={20} />
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="btn btn-sm btn-outline">
                            <LogIn size={16} /> Login
                        </Link>
                    )}

                    <button className="btn btn-secondary pulse-animation">
                        <Phone size={18} /> Emergency
                    </button>
                    <button className="btn btn-primary">
                        <Bell size={18} /> SOS
                    </button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="mobile-toggle"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
                {isAuthenticated && (
                    <div className="mobile-user-info">
                        <User size={16} /> {user.name} ({user.role})
                    </div>
                )}

                {navLinks.filter(link => link.show).map((link) => (
                    <Link
                        key={link.path}
                        to={link.path}
                        className={`mobile-nav-link ${isActive(link.path) ? 'active' : ''}`}
                        onClick={() => setIsOpen(false)}
                    >
                        {link.label}
                    </Link>
                ))}

                {isAuthenticated ? (
                    <button onClick={handleLogout} className="mobile-nav-link text-left">
                        <LogOut size={16} /> Logout
                    </button>
                ) : (
                    <Link to="/login" className="mobile-nav-link" onClick={() => setIsOpen(false)}>
                        <LogIn size={16} /> Login
                    </Link>
                )}

                <div className="mobile-actions">
                    <button className="btn btn-secondary btn-full">
                        <Phone size={18} /> Emergency
                    </button>
                    <button className="btn btn-primary btn-full">
                        <Bell size={18} /> SOS
                    </button>
                </div>
            </div>

            <style>{`
                .navbar {
                    background: var(--color-primary);
                    color: white;
                    padding: 0.8rem 0;
                    box-shadow: var(--shadow-md);
                    position: sticky;
                    top: 0;
                    z-index: 1000;
                }
                .navbar-container {
                    max-width: 1280px;
                    margin: 0 auto;
                    padding: 0 20px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                .navbar-brand {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    text-decoration: none;
                    color: white;
                }
                .brand-text {
                    font-size: 1.5rem;
                    font-weight: 800;
                    letter-spacing: -0.5px;
                }
                .brand-icon {
                    color: var(--color-secondary);
                    fill: var(--color-secondary);
                }
                .desktop-menu {
                    display: flex;
                    gap: 24px;
                    align-items: center;
                }
                .nav-link {
                    color: rgba(255, 255, 255, 0.85);
                    text-decoration: none;
                    font-weight: 500;
                    transition: all 0.2s;
                    position: relative;
                }
                .nav-link:hover, .nav-link.active {
                    color: white;
                }
                .nav-link.active::after {
                    content: '';
                    position: absolute;
                    bottom: -4px;
                    left: 0;
                    width: 100%;
                    height: 2px;
                    background-color: var(--color-secondary);
                    border-radius: 2px;
                }
                .auth-menu {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    border-left: 1px solid rgba(255,255,255,0.2);
                    padding-left: 15px;
                }
                .user-greeting {
                    font-size: 0.9rem;
                    font-weight: 600;
                    color: var(--color-secondary);
                }
                .btn-icon {
                    background: none;
                    border: none;
                    color: rgba(255,255,255,0.8);
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    transition: color 0.2s;
                }
                .btn-icon:hover { color: white; }
                
                .btn-outline {
                    border: 1px solid rgba(255,255,255,0.5);
                    padding: 6px 12px;
                    border-radius: var(--radius-md);
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 0.9rem;
                    color: white;
                    text-decoration: none;
                    transition: all 0.2s;
                }
                .btn-outline:hover {
                    border-color: white;
                    background: rgba(255,255,255,0.1);
                }

                .mobile-toggle {
                    display: none;
                    background: none;
                    border: none;
                    color: white;
                    cursor: pointer;
                }
                .mobile-menu {
                    display: none;
                    background: #3a0066;
                    padding: 1rem;
                }
                .mobile-menu.open {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }
                .mobile-user-info {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    color: var(--color-secondary);
                    font-weight: 600;
                    padding-bottom: 0.5rem;
                    border-bottom: 1px solid rgba(255,255,255,0.1);
                }
                .mobile-nav-link {
                    color: white;
                    text-decoration: none;
                    padding: 10px;
                    border-radius: var(--radius-md);
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    background: none;
                    border: none;
                    width: 100%;
                    font-size: 1rem;
                    cursor: pointer;
                }
                .mobile-nav-link.active {
                    background: rgba(255, 255, 255, 0.1);
                    color: var(--color-secondary);
                }
                .text-left { text-align: left; }
                
                .btn-full {
                    width: 100%;
                    margin-top: 0.5rem;
                }
                .pulse-animation {
                    animation: pulse-soft 2s infinite;
                }
                
                @keyframes pulse-soft {
                    0% { box-shadow: 0 0 0 0 rgba(255, 105, 180, 0.4); }
                    70% { box-shadow: 0 0 0 10px rgba(255, 105, 180, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(255, 105, 180, 0); }
                }

                @media (max-width: 968px) {
                    .desktop-menu { display: none; }
                    .mobile-toggle { display: block; }
                    .mobile-menu { display: none; }
                    .mobile-menu.open { display: flex; border-top: 1px solid rgba(255,255,255,0.1); }
                }
            `}</style>
        </nav>
    );
};

export default Navbar;
