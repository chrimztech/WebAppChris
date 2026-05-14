import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authApi } from '@/services/api';
import { User, AuthResponse, LoginRequest, RegisterRequest } from '@/types';
import { toast } from 'sonner';

interface AuthContextType {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    login: (credentials: LoginRequest) => Promise<void>;
    register: (data: RegisterRequest) => Promise<void>;
    logout: () => void;
    updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check for stored token and user on mount
        const storedToken = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');

        if (storedToken && storedUser) {
            setToken(storedToken);
            setUser(JSON.parse(storedUser));
        }
        setIsLoading(false);
    }, []);

    const login = async (credentials: LoginRequest) => {
        try {
            setIsLoading(true);
            const response = await authApi.login(credentials);

            if (response.success && response.data) {
                const { token, userId, email, firstName, lastName, role } = response.data;

                const userData: User = {
                    id: userId,
                    email,
                    firstName,
                    lastName,
                    role: role as User['role'],
                    isActive: true,
                    isVerified: true,
                    createdAt: new Date().toISOString(),
                };

                setToken(token);
                setUser(userData);

                localStorage.setItem('token', token);
                localStorage.setItem('user', JSON.stringify(userData));

                toast.success('Login successful!');
            } else {
                throw new Error(response.message || 'Login failed');
            }
        } catch (error: any) {
            toast.error(error.message || 'Login failed');
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    const register = async (data: RegisterRequest) => {
        try {
            setIsLoading(true);
            const response = await authApi.register(data);

            if (response.success && response.data) {
                const { token, userId, email, firstName, lastName, role } = response.data;

                const userData: User = {
                    id: userId,
                    email,
                    firstName,
                    lastName,
                    role: role as User['role'],
                    isActive: true,
                    isVerified: false,
                    createdAt: new Date().toISOString(),
                };

                setToken(token);
                setUser(userData);

                localStorage.setItem('token', token);
                localStorage.setItem('user', JSON.stringify(userData));

                toast.success('Registration successful!');
            } else {
                throw new Error(response.message || 'Registration failed');
            }
        } catch (error: any) {
            toast.error(error.message || 'Registration failed');
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        toast.success('Logged out successfully');
    };

    const updateUser = (updatedUser: User) => {
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
    };

    const value = {
        user,
        token,
        isLoading,
        isAuthenticated: !!token && !!user,
        login,
        register,
        logout,
        updateUser,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export default AuthContext;
