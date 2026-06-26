import api from "./axios";
import { setAccessToken, getAccessToken, setUserId } from "../services/auth.service";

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
        console.log("Respuesta del refresh token:", response.data);
        setAccessToken(response.data.data.accessToken);
        setUserId(response.data.data.userId);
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