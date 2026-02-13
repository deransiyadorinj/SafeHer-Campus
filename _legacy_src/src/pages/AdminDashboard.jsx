
import React from 'react';
import { BarChart, Users, AlertTriangle, CheckSquare } from 'lucide-react';
import { useIncidents } from '../context/IncidentContext';
import '../index.css';

const AdminDashboard = () => {
    const { incidents, updateIncidentStatus } = useIncidents();

    const stats = {
        pending: incidents.filter(i => i.status === 'Pending').length,
        resolved: incidents.filter(i => i.status === 'Resolved').length,
        total: incidents.length,
        safetyIndex: incidents.length > 0
            ? Math.round((incidents.filter(i => i.status === 'Resolved').length / incidents.length) * 100)
            : 100
    };

    const handleAction = (id, currentStatus) => {
        if (currentStatus === 'Pending') {
            updateIncidentStatus(id, 'In Progress');
        } else if (currentStatus === 'In Progress') {
            updateIncidentStatus(id, 'Resolved');
        } else {
            // cycle back for demo purposes or do nothing
            updateIncidentStatus(id, 'Pending');
        }
    };

    const getStatusBadgeClass = (status) => {
        switch (status) {
            case 'Pending': return 'badge-warning';
            case 'Resolved': return 'badge-success';
            case 'In Progress': return 'badge-info';
            default: return 'badge-secondary';
        }
    };

    const getActionLabel = (status) => {
        switch (status) {
            case 'Pending': return 'Investigate';
            case 'In Progress': return 'Resolve';
            case 'Resolved': return 'Re-open';
            default: return 'Action';
        }
    };

    return (
        <div className="admin-page fade-in">
            <header className="admin-header">
                <h1>Admin Portal</h1>
                <div className="admin-user">
                    <span>Welcome, Admin</span>
                    <div className="avatar">A</div>
                </div>
            </header>

            {/* Stats Overview */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon warning"><AlertTriangle /></div>
                    <div className="stat-info">
                        <h3>{stats.pending}</h3>
                        <p>Pending Cases</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon success"><CheckSquare /></div>
                    <div className="stat-info">
                        <h3>{stats.resolved}</h3>
                        <p>Resolved</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon primary"><Users /></div>
                    <div className="stat-info">
                        <h3>{stats.total}</h3>
                        <p>Total Incidents</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon secondary"><BarChart /></div>
                    <div className="stat-info">
                        <h3>{stats.safetyIndex}%</h3>
                        <p>Resolution Rate</p>
                    </div>
                </div>
            </div>

            {/* Recent Incidents Table */}
            <div className="table-container card">
                <h2>Recent Incidents</h2>
                <table className="incidents-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Type</th>
                            <th>Date</th>
                            <th>Reporter</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {incidents.map(incident => (
                            <tr key={incident.id}>
                                <td>#{incident.id}</td>
                                <td>{incident.type}</td>
                                <td>{new Date(incident.date).toLocaleDateString()}</td>
                                <td>{incident.reporter}</td>
                                <td><span className={`badge ${getStatusBadgeClass(incident.status)}`}>{incident.status}</span></td>
                                <td>
                                    <button
                                        className="btn-sm"
                                        onClick={() => handleAction(incident.id, incident.status)}
                                    >
                                        {getActionLabel(incident.status)}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <style>{`
                .admin-page {
                    padding: 2rem;
                    max-width: 1200px;
                    margin: 0 auto;
                    min-height: 80vh;
                }
                .admin-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 2rem;
                    border-bottom: 1px solid #eee;
                    padding-bottom: 1rem;
                }
                .admin-header h1 { color: var(--color-primary); }
                .admin-user {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    font-weight: 600;
                }
                .avatar {
                    width: 40px;
                    height: 40px;
                    background: var(--color-secondary);
                    color: white;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 1.5rem;
                    margin-bottom: 3rem;
                }
                .stat-card {
                    background: white;
                    padding: 1.5rem;
                    border-radius: var(--radius-md);
                    box-shadow: var(--shadow-sm);
                    display: flex;
                    align-items: center;
                    gap: 1.5rem;
                }
                .stat-icon {
                    width: 50px;
                    height: 50px;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .stat-icon.warning { background: rgba(255, 160, 0, 0.1); color: var(--color-warning); }
                .stat-icon.success { background: rgba(46, 125, 50, 0.1); color: var(--color-success); }
                .stat-icon.primary { background: rgba(75, 0, 130, 0.1); color: var(--color-primary); }
                .stat-icon.secondary { background: rgba(255, 105, 180, 0.1); color: var(--color-secondary); }

                .stat-info h3 { font-size: 1.8rem; margin-bottom: 0; line-height: 1; }
                .stat-info p { margin: 0; color: #666; font-size: 0.9rem; }

                .table-container {
                    overflow-x: auto;
                    background: white;
                    padding: 1.5rem;
                    border-radius: var(--radius-md);
                    box-shadow: var(--shadow-sm);
                }
                .incidents-table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 1rem;
                }
                .incidents-table th {
                    text-align: left;
                    padding: 1rem;
                    background: #f8f9fa;
                    color: #555;
                    font-weight: 600;
                }
                .incidents-table td {
                    padding: 1rem;
                    border-bottom: 1px solid #eee;
                }
                .badge {
                    padding: 4px 8px;
                    border-radius: 12px;
                    font-size: 0.8rem;
                    font-weight: 600;
                }
                .badge-warning { background: rgba(255, 160, 0, 0.15); color: #e65100; }
                .badge-success { background: rgba(46, 125, 50, 0.15); color: #1b5e20; }
                .badge-info { background: rgba(33, 150, 243, 0.15); color: #0d47a1; }
                .badge-secondary { background: #eee; color: #555; }
                
                .btn-sm {
                    padding: 6px 12px;
                    background: #eee;
                    border: none;
                    border-radius: 4px;
                    font-size: 0.85rem;
                    cursor: pointer;
                    transition: background 0.2s;
                }
                .btn-sm:hover { background: #ddd; }
            `}</style>
        </div>
    );
};

export default AdminDashboard;
