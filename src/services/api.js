import axios from 'axios';

// Get base URL from environment variables, fallback to localhost:3000
const baseURL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? 'https://areyaai-backend.onrender.com/api' : 'http://localhost:5000/api');

const api = axios.create({
    baseURL,
    withCredentials: true, // Important for sending/receiving cookies (JWT, sessions)
    headers: {
        'ngrok-skip-browser-warning': 'true' // This stops ngrok from blocking API calls with HTML warning pages
    }
});

export default api;
