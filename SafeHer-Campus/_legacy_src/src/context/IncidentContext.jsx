
import React, { createContext, useContext, useState, useEffect } from 'react';

const IncidentContext = createContext();

export const useIncidents = () => useContext(IncidentContext);

export const IncidentProvider = ({ children }) => {
    // Initialize with some dummy data for demonstration
    const [incidents, setIncidents] = useState([
        {
            id: 1024,
            type: 'Harassment',
            description: 'Verbal harassment near library.',
            date: '2023-10-24T10:00',
            status: 'Pending',
            reporter: 'Anonymous',
            location: { lat: 51.505, lng: -0.09 },
            isAnonymous: true
        },
        {
            id: 1023,
            type: 'Bullying',
            description: 'Group of students teasing juniors.',
            date: '2023-10-23T14:30',
            status: 'Resolved',
            reporter: 'Jane Doe',
            location: { lat: 51.51, lng: -0.1 },
            isAnonymous: false
        },
        {
            id: 1022,
            type: 'Infrastructure',
            description: 'Street light broken behind Block C.',
            date: '2023-10-22T09:15',
            status: 'In Progress',
            reporter: 'Sarah S.',
            location: { lat: 51.515, lng: -0.09 },
            isAnonymous: false
        }
    ]);

    const addIncident = (newIncident) => {
        const incidentWithId = {
            ...newIncident,
            id: Math.floor(Math.random() * 10000) + 1000, // Simple random ID
            status: 'Pending',
            date: new Date().toISOString()
        };
        setIncidents([incidentWithId, ...incidents]);
    };

    const updateIncidentStatus = (id, newStatus) => {
        setIncidents(incidents.map(inc =>
            inc.id === id ? { ...inc, status: newStatus } : inc
        ));
    };

    const value = {
        incidents,
        addIncident,
        updateIncidentStatus
    };

    return (
        <IncidentContext.Provider value={value}>
            {children}
        </IncidentContext.Provider>
    );
};
