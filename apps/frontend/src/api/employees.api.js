import api from "./axios";

export const getEmployees = async (page = 1, limit = 10, filter = {}) => {
    try {
        const response = await api.get("/employees", {
            params: { page, limit, ...filter },
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching employees:", error);
        throw error;
    }
};