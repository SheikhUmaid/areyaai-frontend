import axios from 'axios';

// Get base URL from environment variables, fallback to localhost:3000
const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
    baseURL,
    withCredentials: true, // Important for sending/receiving cookies (JWT, sessions)
    headers: {
        'ngrok-skip-browser-warning': 'true' // This stops ngrok from blocking API calls with HTML warning pages
    }
});

// Optionally add interceptors here for handling global errors, etc.
api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error("API Error:", error.response?.data || error.message);
        return Promise.reject(error);
    }
);

export default api;
