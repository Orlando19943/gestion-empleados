import api from "./axios";
import { setAccessToken, getAccessToken } from "../services/auth.service";

export const login = async (email, password) => {
    try {
        const response = await api.post("/auth/login", { email, password });
        setAccessToken(response.data.accessToken);
        return response.data;
    } catch (error) {
        console.error("Error during login:", error);
        throw error;
    }
};

export const refreshToken = async () => {
    try {
        const token = getAccessToken();
        if (token){
            console.log("Token existente:", token);
            return true;
        }
        const response = await api.post("/auth/refresh");
        setAccessToken(response.data.data.accessToken);
        console.log("Token actualizado:", response.data.data);
        return true;
    } catch (error) {
        console.error("Error during refresh token:", error);
        return false;
    }
};

export const logout = async () => {
    try {
        await api.post("/auth/logout");
        setAccessToken(null);
        console.log("Sesión cerrada correctamente");
    } catch (error) {
        console.error("Error during logout:", error);
        throw error;
    }
};