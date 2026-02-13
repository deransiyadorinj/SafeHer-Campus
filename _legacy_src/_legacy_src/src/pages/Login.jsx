
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, User, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../index.css';

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (role) => {
        login(role);
        if (role === 'admin') {
            navigate('/admin');
        } else {
            navigate('/dashboard');
        }
    };

    return (
        <div className="login-page fade-in">
            <div className="login-container">
                <div className="login-header">
                    <Shield size={48} className="login-logo" />
                    <h1>Welcome Back</h1>
                    <p>Select your role to continue</p>
                </div>

                <div className="login-options">
                    <button
                        className="login-card"
                        onClick={() => handleLogin('student')}
                    >
                        <div className="icon-wrapper student-icon">
                            <User size={32} />
                        </div>
                        <h3>Student / Staff</h3>
                        <p>Report incidents and track status</p>
                    </button>

                    <button
                        className="login-card"
                        onClick={() => handleLogin('admin')}
                    >
                        <div className="icon-wrapper admin-icon">
                            <Lock size={32} />
                        </div>
                        <h3>Administrator</h3>
                        <p>Manage reports and platform safety</p>
                    </button>
                </div>

                <div className="login-footer">
                    <p>By logging in, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.</p>
                </div>
            </div>

            <style>{`
                .login-page {
                    min-height: 80vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 2rem;
                }
                .login-container {
                    background: white;
                    padding: 3rem;
                    border-radius: var(--radius-lg);
                    box-shadow: var(--shadow-lg);
                    max-width: 800px;
                    width: 100%;
                    text-align: center;
                }
                .login-logo {
                    color: var(--color-primary);
                    margin-bottom: 1rem;
                }
                .login-header h1 {
                    color: var(--color-primary);
                    margin-bottom: 0.5rem;
                }
                .login-header p {
                    color: #666;
                    margin-bottom: 3rem;
                }
                .login-options {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 2rem;
                    margin-bottom: 3rem;
                }
                .login-card {
                    background: #f8f9fa;
                    border: 2px solid transparent;
                    border-radius: var(--radius-md);
                    padding: 2rem;
                    cursor: pointer;
                    transition: all 0.2s;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    text-align: center;
                }
                .login-card:hover {
                    background: white;
                    border-color: var(--color-primary);
                    transform: translateY(-5px);
                    box-shadow: var(--shadow-md);
                }
                .icon-wrapper {
                    width: 70px;
                    height: 70px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-bottom: 1.5rem;
                }
                .student-icon {
                    background: rgba(255, 105, 180, 0.1);
                    color: var(--color-secondary);
                }
                .admin-icon {
                    background: rgba(75, 0, 130, 0.1);
                    color: var(--color-primary);
                }
                .login-card h3 {
                    margin-bottom: 0.5rem;
                    color: var(--color-text);
                }
                .login-card p {
                    font-size: 0.9rem;
                    color: #888;
                }
                .login-footer {
                    font-size: 0.85rem;
                    color: #999;
                }
                .login-footer a {
                    color: var(--color-primary);
                    text-decoration: underline;
                }
                
                @media (max-width: 600px) {
                    .login-container { padding: 2rem; }
                    .login-options { grid-template-columns: 1fr; }
                }
            `}</style>
        </div>
    );
};

export default Login;
