// src/AuthContext.tsx - FINAL VERSION

import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User, AuthContextType } from './types.d.ts'; // CRITICAL: Correct type imports

const initialAuthContext: AuthContextType = {
    user: null,
    token: null,
    isAuthenticated: false,
    login: () => {},
    logout: () => {},
};

const AuthContext = createContext<AuthContextType>(initialAuthContext);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    // Load state from local storage on initial load for persistence
    const [user, setUser] = useState<User | null>(() => {
        const savedUser = localStorage.getItem('currentUser');
        return savedUser ? JSON.parse(savedUser) : null;
    });
    const [token, setToken] = useState<string | null>(localStorage.getItem('userToken'));

    const login = (jwtToken: string, userData: User) => {
        setToken(jwtToken);
        setUser(userData);
        localStorage.setItem('userToken', jwtToken);
        localStorage.setItem('currentUser', JSON.stringify(userData));
    };

    const logout = () => {
        setToken(null);
        setUser(null);
        localStorage.removeItem('userToken');
        localStorage.removeItem('currentUser');
    };

    const contextValue = {
        user,
        token,
        isAuthenticated: !!user,
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};