//AuthContext.tsx

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

type User = {
    id: number;
    email: string;
};

type AuthContextValue = {
    user: User | null;
    isAuthenticated: boolean;
    login: (user: User) => void;
    logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const raw = localStorage.getItem('auth:user');
        if (raw) setUser(JSON.parse(raw));
    }, []);

    const login = (u: User) => {
        setUser(u);
        localStorage.setItem('auth:user', JSON.stringify(u));
    };
    const logout = () => {
        setUser(null);
        localStorage.removeItem('auth:user');
    };

    const value = useMemo<AuthContextValue>(
        () => ({ user, isAuthenticated: !!user, login, logout }),
        [user]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
};