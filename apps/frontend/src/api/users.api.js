import api from "./axios";

export const getUsers = async () => {
    try {
        const response = await api.get("/users");
        return response.data;
    } catch (error) {
        console.error("Error fetching users:", error);
        throw error;
    }
};

export const getUserByEmail = async (email) => {
    try {
        const response = await api.get(`/users/${email}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching user with email ${email}:`, error);
        throw error;
    }
};