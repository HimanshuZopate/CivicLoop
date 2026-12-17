import { apiRequest } from "./api";

export const register = (userData) => {
    return apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify(userData)
    });
};

export const login = (credentials) => {
    return apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify(credentials)
    });
};

export const logout = () => {
    return apiRequest("/auth/logout", {
        method: "POST"
    });
};

export const getCurrentUser = () => {
    return apiRequest("/auth/me");
};
