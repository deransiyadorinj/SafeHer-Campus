
import React from 'react';
import { Link } from 'react-router-dom';
import { Home, AlertCircle } from 'lucide-react';
import '../index.css';

const NotFound = () => {
    return (
        <div className="not-found-page fade-in">
            <div className="not-found-content">
                <AlertCircle size={64} className="icon-error" />
                <h1>404</h1>
                <h2>Page Not Found</h2>
                <p>The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
                <Link to="/" className="btn btn-primary">
                    <Home size={18} /> Go to Home
                </Link>
            </div>
            <style>{`
                .not-found-page {
                    min-height: 70vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    text-align: center;
                    padding: 2rem;
                }
                .not-found-content {
                    max-width: 500px;
                }
                .icon-error {
                    color: #ddd;
                    margin-bottom: 1rem;
                }
                h1 {
                    font-size: 6rem;
                    line-height: 1;
                    color: var(--color-primary);
                    margin-bottom: 0.5rem;
                }
                h2 {
                    margin-bottom: 1rem;
                    color: var(--color-text);
                }
                p {
                    color: #666;
                    margin-bottom: 2rem;
                }
            `}</style>
        </div>
    );
};

export default NotFound;
