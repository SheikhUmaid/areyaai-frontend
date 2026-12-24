import { useState, useEffect } from 'react';
import { authService } from '../services/auth.service';

import { AuthContext } from './auth';

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // On app load, try to restore the logged-in user from the cookie
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const data = await authService.getProfile();
                setUser(data.user);
            } catch {
                // No active session - that's fine
                setUser(null);
            } finally {
                setIsLoading(false);
            }
        };
        checkAuth();
    }, []);

    // POST /api/users/login
    const login = async (credentials) => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await authService.login(credentials);
            setUser(data.user);
            return data.user;
        } catch (err) {
            const message = err.response?.data?.message || err.message;
            setError(message);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    // POST /api/users/register
    const register = async (userData) => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await authService.register(userData);
            return data;
        } catch (err) {
            const message = err.response?.data?.message || err.message;
            setError(message);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    // PUT /api/users/profile
    const updateProfile = async (profileData) => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await authService.updateProfile(profileData);
            setUser(data.user);
            return data;
        } catch (err) {
            const message = err.response?.data?.message || err.message;
            setError(message);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    // DELETE /api/users/profile
    const deleteProfile = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await authService.deleteProfile();
            setUser(null);
            return data;
        } catch (err) {
            const message = err.response?.data?.message || err.message;
            setError(message);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    // A successful reset clears the session cookie on the server.
    const resetPassword = async (id, token, newPassword) => {
        const result = await authService.resetPassword(id, token, newPassword);
        setUser(null);
        return result;
    };

    // POST /api/users/logout
    const logout = async () => {
        setIsLoading(true);
        try {
            await authService.logout();
        } catch (err) {
            console.error("Logout error:", err);
        } finally {
            setUser(null);
            setIsLoading(false);
        }
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, error, login, register, updateProfile, deleteProfile, resetPassword, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
