
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    // Check localStorage for existing session
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('safeher_user');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const login = (role) => {
        const userData = {
            role,
            name: role === 'admin' ? 'Admin User' : 'Jane Doe',
            id: role === 'admin' ? 'ADMIN001' : 'STUDENT123'
        };
        setUser(userData);
        localStorage.setItem('safeher_user', JSON.stringify(userData));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('safeher_user');
    };

    const value = {
        user,
        login,
        logout,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin'
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
