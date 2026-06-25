import axios from "axios";
import { getAccessToken, setAccessToken } from "../services/auth.service";
const apiUrl = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: apiUrl,
  withCredentials: true,
});

api.interceptors.request.use(
    (config) => {
        const token = getAccessToken();

        if (token) {
            config.headers["Authorization"] = `Bearer ${token}`;
        }

        return config;
    }
);

api.interceptors.response.use(
    (response) => {return response;},
    async (error) => {
        const originalRequest = error.config;
        if (
            !originalRequest._retry &&
            error.response.status === 401 &&
            !originalRequest.url.includes("/auth/refresh")
        ) {
            originalRequest._retry = true;
            console.log("Token expired, refreshing token...");

            const newToken = await api.post("/auth/refresh").then((response) => {
                const newAccessToken = response.data.data.accessToken;
                setAccessToken(newAccessToken);
                return newAccessToken;
            }).catch((refreshError) => {
                console.error("Error refreshing token:", refreshError);
                return null;
            });
            console.log("New token:", newToken);
            if (!newToken) {
                return Promise.reject(error);
            } 
            originalRequest.headers.Authorization =
        `Bearer ${newToken}`;

        return api(originalRequest);
        }
        return Promise.reject(error);
    }
);

export default api;