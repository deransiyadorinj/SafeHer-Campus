
import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { Camera, MapPin, AlertTriangle, Send, Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useIncidents } from '../context/IncidentContext';
import 'leaflet/dist/leaflet.css';
import '../index.css';

// Fix for leaflet marker icons
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const LocationMarker = ({ setPosition, position }) => {
    useMapEvents({
        click(e) {
            setPosition(e.latlng);
        },
    });

    return position === null ? null : (
        <Marker position={position}></Marker>
    );
};

const ReportIncident = () => {
    const { addIncident } = useIncidents();
    const navigate = useNavigate();

    const [isAnonymous, setIsAnonymous] = useState(false);
    const [position, setPosition] = useState(null);
    const [files, setFiles] = useState([]);

    const [formData, setFormData] = useState({
        type: '',
        date: '',
        description: '',
        name: '',
        contact: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newIncident = {
            ...formData,
            location: position || { lat: 0, lng: 0 },
            isAnonymous,
            reporter: isAnonymous ? 'Anonymous' : formData.name,
            files: files.length // Just storing count for demo
        };

        addIncident(newIncident);
        alert("Report submitted successfully!");
        navigate('/dashboard');
    };

    const handleFileChange = (e) => {
        if (e.target.files) {
            setFiles(Array.from(e.target.files));
        }
    };

    return (
        <div className="report-page fade-in">
            <div className="report-container">
                <header className="report-header">
                    <h2><AlertTriangle className="icon-warning" /> Report an Incident</h2>
                    <p>Your safety is our priority. Please provide as much detail as possible.</p>
                </header>

                <form onSubmit={handleSubmit} className="report-form">

                    {/* Anonymity Toggle */}
                    <div className="form-group toggle-group">
                        <label className="toggle-label">
                            {isAnonymous ? <EyeOff size={20} /> : <Eye size={20} />}
                            <span>{isAnonymous ? "Reporting Anonymously" : "Standard Reporting"}</span>
                        </label>
                        <button
                            type="button"
                            className={`toggle-btn ${isAnonymous ? 'active' : ''}`}
                            onClick={() => setIsAnonymous(!isAnonymous)}
                        >
                            <div className="toggle-circle"></div>
                        </button>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Incident Type</label>
                            <select
                                name="type"
                                value={formData.type}
                                onChange={handleInputChange}
                                required
                                className="form-input"
                            >
                                <option value="">Select Type...</option>
                                <option value="Harassment">Harassment</option>
                                <option value="Bullying">Bullying/Ragging</option>
                                <option value="Stalking">Stalking</option>
                                <option value="Assault">Physical Assault</option>
                                <option value="Infrastructure">Unsafe Infrastructure</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Date & Time</label>
                            <input
                                type="datetime-local"
                                name="date"
                                value={formData.date}
                                onChange={handleInputChange}
                                required
                                className="form-input"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            rows="5"
                            placeholder="Please describe what happened..."
                            required
                            className="form-input"
                        ></textarea>
                    </div>

                    {/* Location Picker */}
                    <div className="form-group">
                        <label><MapPin size={16} /> Location (Click on map to pin)</label>
                        <div className="map-container">
                            <MapContainer center={[51.505, -0.09]} zoom={13} scrollWheelZoom={false} style={{ height: '300px', width: '100%', borderRadius: '8px' }}>
                                <TileLayer
                                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                />
                                <LocationMarker position={position} setPosition={setPosition} />
                            </MapContainer>
                        </div>
                        {position && <p className="location-text">Selected: {position.lat.toFixed(4)}, {position.lng.toFixed(4)}</p>}
                    </div>

                    {/* File Upload */}
                    <div className="form-group">
                        <label><Camera size={16} /> Evidence (Images/Audio/Video)</label>
                        <div className="file-upload-wrapper">
                            <input
                                type="file"
                                multiple
                                accept="image/*,audio/*,video/*"
                                onChange={handleFileChange}
                                className="file-input"
                            />
                            <div className="file-upload-dashed">
                                Click or Drag files here
                            </div>
                            {files.length > 0 && <p className="file-count">{files.length} files selected</p>}
                        </div>
                    </div>

                    {!isAnonymous && (
                        <div className="form-row">
                            <div className="form-group">
                                <label>Your Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="form-input"
                                    placeholder="Jane Doe"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Contact Number</label>
                                <input
                                    type="tel"
                                    name="contact"
                                    value={formData.contact}
                                    onChange={handleInputChange}
                                    className="form-input"
                                    placeholder="+1234567890"
                                    required
                                />
                            </div>
                        </div>
                    )}

                    <div className="form-actions">
                        <button type="submit" className="btn btn-primary btn-lg btn-block">
                            <Send size={18} /> Submit Report
                        </button>
                    </div>
                </form>
            </div>

            <style>{`
                .report-page {
                    padding: 2rem 0;
                    display: flex;
                    justify-content: center;
                }
                .report-container {
                    background: white;
                    padding: 2.5rem;
                    border-radius: var(--radius-lg);
                    box-shadow: var(--shadow-lg);
                    width: 100%;
                    max-width: 800px;
                }
                .report-header {
                    text-align: center;
                    margin-bottom: 2rem;
                    border-bottom: 2px solid #f0f0f0;
                    padding-bottom: 1rem;
                }
                .report-header h2 {
                    color: var(--color-primary);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                    margin-bottom: 0.5rem;
                }
                .icon-warning {
                    color: var(--color-warning);
                }
                .form-group {
                    margin-bottom: 1.5rem;
                }
                .form-group label {
                    display: block;
                    margin-bottom: 0.5rem;
                    font-weight: 600;
                    color: #444;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .form-input {
                    width: 100%;
                    padding: 12px;
                    border: 1px solid #ddd;
                    border-radius: var(--radius-md);
                    font-size: 1rem;
                    transition: border-color 0.2s;
                }
                .form-input:focus {
                    outline: none;
                    border-color: var(--color-primary);
                    box-shadow: 0 0 0 2px rgba(75, 0, 130, 0.1);
                }
                .form-row {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 1.5rem;
                }
                
                /* Toggle Switch */
                .toggle-group {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    background: #f8f9fa;
                    padding: 1rem;
                    border-radius: var(--radius-md);
                    border: 1px solid #e9ecef;
                }
                .toggle-label {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    cursor: pointer;
                }
                .toggle-btn {
                    width: 50px;
                    height: 26px;
                    background: #ccc;
                    border-radius: 13px;
                    position: relative;
                    transition: background 0.3s;
                    border: none;
                }
                .toggle-btn.active {
                    background: var(--color-primary);
                }
                .toggle-circle {
                    width: 22px;
                    height: 22px;
                    background: white;
                    border-radius: 50%;
                    position: absolute;
                    top: 2px;
                    left: 2px;
                    transition: transform 0.3s;
                }
                .toggle-btn.active .toggle-circle {
                    transform: translateX(24px);
                }

                /* File Upload */
                .file-upload-wrapper {
                    position: relative;
                    overflow: hidden;
                    display: inline-block;
                    width: 100%;
                }
                .file-input {
                    position: absolute;
                    left: 0;
                    top: 0;
                    opacity: 0;
                    width: 100%;
                    height: 100%;
                    cursor: pointer;
                }
                .file-upload-dashed {
                    border: 2px dashed #ccc;
                    padding: 2rem;
                    text-align: center;
                    border-radius: var(--radius-md);
                    color: #777;
                    transition: border-color 0.2s;
                }
                .file-upload-wrapper:hover .file-upload-dashed {
                    border-color: var(--color-primary);
                    background: rgba(75, 0, 130, 0.02);
                }

                .btn-block {
                    width: 100%;
                    margin-top: 1rem;
                }
                
                @media (max-width: 600px) {
                    .form-row {
                        grid-template-columns: 1fr;
                        gap: 0;
                    }
                }
            `}</style>
        </div>
    );
};

export default ReportIncident;
