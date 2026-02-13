import React from 'react';
import { Gavel, AlertOctagon, Scale, ShieldAlert } from 'lucide-react';
import '../index.css';

const PunishmentAction = () => {
    return (
        <div className="punishment-page fade-in">
            <header className="page-header">
                <h1><Gavel size={40} /> Zero Tolerance Policy</h1>
                <p>SafeHer Campus maintains a strict zero-tolerance policy against any form of harassment, abuse, or discrimination.</p>
            </header>

            <div className="policy-grid">
                <div className="policy-card">
                    <div className="icon-box"><AlertOctagon size={32} /></div>
                    <h3>Immediate Suspension</h3>
                    <p>Accused individuals found prima facie guilty will face immediate suspension pending a full inquiry.</p>
                </div>
                <div className="policy-card">
                    <div className="icon-box"><Scale size={32} /></div>
                    <h3>Legal Prosecution</h3>
                    <p>Cases involving criminal offenses will be immediately reported to local law enforcement for legal prosecution.</p>
                </div>
                <div className="policy-card">
                    <div className="icon-box"><ShieldAlert size={32} /></div>
                    <h3>Permanent Expulsion</h3>
                    <p>Proven offenders will face permanent expulsion from the institution and blacklisting from affiliate networks.</p>
                </div>
            </div>

            <section className="legal-section">
                <h2>Legal Framework & UGC Guidelines</h2>
                <div className="legal-content">
                    <ul>
                        <li><strong>UGC Regulations 2015:</strong> "Prevention, prohibtion and redressal of sexual harassment of women employees and students in higher educational institutions."</li>
                        <li><strong>IPC Section 354A:</strong> Sexual harassment is a punishable offense with imprisonment up to 3 years.</li>
                        <li><strong>IPC Section 509:</strong> Word, gesture or act intended to insult the modesty of a woman.</li>
                        <li><strong>Internal Complaints Committee (ICC):</strong> Mandated body to address complaints within 90 days.</li>
                    </ul>
                </div>
            </section>

            <section className="action-log-section">
                <h2><Gavel size={24} /> Recent Disciplinary Actions</h2>
                <p className="disclaimer">*Names redacted for privacy. Actions taken to ensure safety.*</p>
                <div className="action-log">
                    <div className="log-item">
                        <span className="log-date">Oct 15, 2023</span>
                        <div className="log-details">
                            <strong>Case #1019 - Verbal Abuse</strong>
                            <p>Perpetrator suspended for 1 month + Mandatory Counseling.</p>
                        </div>
                    </div>
                    <div className="log-item">
                        <span className="log-date">Oct 02, 2023</span>
                        <div className="log-details">
                            <strong>Case #1012 - Stalking</strong>
                            <p>Perpetrator expelled and handed over to authorities.</p>
                        </div>
                    </div>
                </div>
            </section>

            <style>{`
                .punishment-page {
                    max-width: 1000px;
                    margin: 0 auto;
                    padding: 2rem;
                }
                .page-header {
                    text-align: center;
                    margin-bottom: 4rem;
                    background: linear-gradient(135deg, #2c003e 0%, #000000 100%);
                    color: white;
                    padding: 3rem;
                    border-radius: var(--radius-lg);
                    box-shadow: var(--shadow-lg);
                }
                .page-header h1 {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 15px;
                    color: #ff4d4d;
                    margin-bottom: 1rem;
                }
                .page-header p {
                    font-size: 1.2rem;
                    opacity: 0.9;
                    max-width: 600px;
                    margin: 0 auto;
                }

                .policy-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: 2rem;
                    margin-bottom: 4rem;
                }
                .policy-card {
                    background: white;
                    padding: 2rem;
                    border-radius: var(--radius-md);
                    box-shadow: var(--shadow-sm);
                    border-top: 5px solid var(--color-primary);
                    text-align: center;
                    transition: transform 0.2s;
                }
                .policy-card:hover {
                    transform: translateY(-5px);
                }
                .icon-box {
                    width: 60px;
                    height: 60px;
                    background: #f8f9fa;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 1.5rem;
                    color: var(--color-primary);
                }
                .policy-card h3 { margin-bottom: 1rem; color: var(--color-text); }
                .policy-card p { color: #555; font-size: 0.95rem; }

                .legal-section {
                    background: #fff;
                    padding: 2.5rem;
                    border-radius: var(--radius-lg);
                    box-shadow: var(--shadow-md);
                    margin-bottom: 3rem;
                    border-left: 6px solid #4B0082;
                }
                .legal-section h2 { color: var(--color-primary); margin-bottom: 1.5rem; }
                .legal-content ul { padding-left: 1.5rem; }
                .legal-content li { margin-bottom: 0.8rem; color: #444; }

                .action-log-section {
                    margin-top: 3rem;
                }
                .action-log-section h2 {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    color: #d32f2f;
                    margin-bottom: 0.5rem;
                }
                .disclaimer {
                    font-size: 0.85rem;
                    color: #888;
                    margin-bottom: 1.5rem;
                    font-style: italic;
                }
                .action-log {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }
                .log-item {
                    display: flex;
                    gap: 1.5rem;
                    background: white;
                    padding: 1rem;
                    border-radius: var(--radius-md);
                    border: 1px solid #eee;
                    align-items: flex-start;
                }
                .log-date {
                    font-weight: 700;
                    color: #888;
                    font-size: 0.9rem;
                    min-width: 100px;
                }
                .log-details strong { display: block; margin-bottom: 0.2rem; color: #333; }
                .log-details p { margin: 0; color: #d32f2f; font-weight: 500; }
                
                @media (max-width: 768px) {
                    .page-header { padding: 2rem 1rem; }
                    .log-item { flex-direction: column; gap: 0.5rem; }
                }
            `}</style>
        </div>
    );
};

export default PunishmentAction;
