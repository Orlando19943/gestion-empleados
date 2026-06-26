import api from "./axios";

export const getDepartments = async () => {
    try {
        const response = await api.get("/departments");
        return response.data;
    } catch (error) {
        console.error("Error fetching departments:", error);
        throw error;
    }
};
    