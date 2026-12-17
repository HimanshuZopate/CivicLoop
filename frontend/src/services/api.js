const API_BASE_URL = "http://localhost:5000/api";

export const apiRequest = async (endpoint, options = {}) => {
    const { headers, ...restOptions } = options;

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            ...headers
        },
        ...restOptions
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.message || "Backend API request failed");
    }

    return data;
};

export const checkBackendHealth = () => {
    return apiRequest("/health");
};
