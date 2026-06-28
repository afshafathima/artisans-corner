import axios from 'axios';

// Base URL – change if your backend runs on a different port/host
const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    withCredentials: true,
});

export const setAuthHeader = (token) => {
    if (token) api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    else delete api.defaults.headers.common['Authorization'];
};

export default api;
