
import React from 'react';
import { Clock, CheckCircle, AlertCircle, FileText } from 'lucide-react';
import { useIncidents } from '../context/IncidentContext';
import '../index.css';

const UserDashboard = () => {
    const { incidents } = useIncidents();

    // In a real app, we would filter by user ID. 
    // For this demo, we'll show all incidents or just the latest ones.
    const myReports = incidents;

    const getStatusColor = (status) => {
        switch (status) {
            case 'Resolved': return 'var(--color-success)';
            case 'Investigating': return 'var(--color-warning)';
            case 'Pending': return 'var(--color-warning)';
            default: return '#666';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Resolved': return <CheckCircle size={16} />;
            case 'Investigating': return <Clock size={16} />;
            case 'Pending': return <Clock size={16} />;
            default: return <AlertCircle size={16} />;
        }
    };

    return (
        <div className="dashboard-page fade-in">
            <header className="dashboard-header">
                <h1>My Dashboard</h1>
                <p>Track the status of your submitted reports securely.</p>
            </header>

            <div className="reports-list">
                {myReports.length === 0 ? (
                    <p>No reports submitted yet.</p>
                ) : (
                    myReports.map(report => (
                        <div key={report.id} className="report-card">
                            <div className="report-header-row">
                                <span className="report-id">#{report.id}</span>
                                <span className="report-date">{new Date(report.date).toLocaleDateString()}</span>
                            </div>
                            <div className="report-body">
                                <h3>{report.type}</h3>
                                <p>{report.description}</p>
                            </div>
                            <div className="report-footer">
                                <div className="status-badge" style={{ borderColor: getStatusColor(report.status), color: getStatusColor(report.status) }}>
                                    {getStatusIcon(report.status)}
                                    <span>{report.status}</span>
                                </div>
                                <button className="btn-text">View Details</button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div className="support-card">
                <h3><FileText size={20} /> Need more help?</h3>
                <p>If you are in immediate danger, call <strong>112</strong> or press the SOS button.</p>
            </div>

            <style>{`
                .dashboard-page {
                    max-width: 800px;
                    margin: 0 auto;
                    padding: 2rem;
                    min-height: 60vh;
                }
                .dashboard-header {
                    margin-bottom: 2rem;
                }
                .dashboard-header h1 {
                    color: var(--color-primary);
                }
                .reports-list {
                    display: grid;
                    gap: 1.5rem;
                }
                .report-card {
                    background: white;
                    border-radius: var(--radius-md);
                    padding: 1.5rem;
                    box-shadow: var(--shadow-sm);
                    border-left: 4px solid var(--color-primary);
                    animation: slideUp 0.3s ease-out;
                }
                .report-header-row {
                    display: flex;
                    justify-content: space-between;
                    color: #888;
                    font-size: 0.9rem;
                    margin-bottom: 0.5rem;
                }
                .report-body h3 {
                    margin-bottom: 0.5rem;
                    color: var(--color-text);
                }
                .report-body p {
                    color: #555;
                    margin-bottom: 1rem;
                }
                .report-footer {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    border-top: 1px solid #eee;
                    padding-top: 1rem;
                }
                .status-badge {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    padding: 4px 12px;
                    border-radius: 20px;
                    font-size: 0.85rem;
                    font-weight: 600;
                    border: 1px solid currentColor;
                    background: rgba(255, 255, 255, 0.5);
                }
                .btn-text {
                    background: none;
                    color: var(--color-primary);
                    font-weight: 600;
                    text-decoration: underline;
                    font-size: 0.9rem;
                }
                .support-card {
                    margin-top: 3rem;
                    background: #E6E6FA;
                    padding: 1.5rem;
                    border-radius: var(--radius-md);
                    text-align: center;
                }
                .support-card h3 {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                    color: var(--color-primary);
                    margin-bottom: 0.5rem;
                }
                @keyframes slideUp {
                    from { transform: translateY(20px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
            `}</style>
        </div>
    );
};

export default UserDashboard;
