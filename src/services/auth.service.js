import api from './api';

export const authService = {
    // Register a new user
    register: async (userData) => {
        const response = await api.post('/users/register', userData);
        return response.data;
    },

    // Login user
    login: async (credentials) => {
        const response = await api.post('/users/login', credentials);
        return response.data;
    },

    // Fetch user profile
    getProfile: async () => {
        const response = await api.get('/users/profile');
        return response.data;
    },

    // Update user profile
    updateProfile: async (profileData) => {
        const response = await api.put('/users/profile', profileData);
        return response.data;
    },

    // Delete user profile
    deleteProfile: async () => {
        const response = await api.delete('/users/profile');
        return response.data;
    },

    // Logout - clears cookie and nulls access token on server
    logout: async () => {
        const response = await api.post('/users/logout');
        return response.data;
    },

    // Request a password reset link
    generateResetLink: async (email) => {
        const response = await api.post('/users/generateResetLink', { email });
        return response.data;
    },

    // Reset password using token and id
    resetPassword: async (id, token, newPassword) => {
        const response = await api.post('/users/resetPassword', { newPassword }, { params: { id, token } });
        return response.data;
    },
};
