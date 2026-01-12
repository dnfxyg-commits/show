import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';
import { authAPI, authStorage } from '../services/auth';

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (token: string, user: User) => void;
    logout: () => void;
    checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    const login = (token: string, user: User) => {
        authStorage.setToken(token);
        authStorage.setUser(user);
        setUser(user);
        setIsAuthenticated(true);
    };

    const logout = async () => {
        const token = authStorage.getToken();
        if (token) {
            await authAPI.logout(token);
        }
        authStorage.removeToken();
        authStorage.removeUser();
        setUser(null);
        setIsAuthenticated(false);
        // Optional: Redirect to login page or home
        // window.location.hash = 'login'; 
    };

    const checkAuth = async () => {
        setIsLoading(true);
        const token = authStorage.getToken();
        if (token) {
            const response = await authAPI.verify(token);
            if (response.success && response.data?.valid) {
                // Update user info if needed, or use stored info
                // For now, trust the stored info or api response
                const storedUser = authStorage.getUser();
                if (storedUser) {
                    setUser(storedUser);
                    setIsAuthenticated(true);
                } else if (response.data.user) {
                    setUser(response.data.user);
                    authStorage.setUser(response.data.user);
                    setIsAuthenticated(true);
                }
            } else {
                // Invalid token
                logout();
            }
        } else {
            // No token
            setIsAuthenticated(false);
            setUser(null);
        }
        setIsLoading(false);
    };

    useEffect(() => {
        checkAuth();
    }, []);

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, logout, checkAuth }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
