import api from "./api.js";

// Get all registered users (Admin)
export const getAllUsers = async () => {
    const response = await api.get("/auth/admin/users");
    return response.data;
};