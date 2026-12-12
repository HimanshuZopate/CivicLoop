
const API_BASE_URL = "http://localhost:5000/api";

export const checkBackendHealth = async () => {
    const response = await fetch(`${API_BASE_URL}/health`);

    if (!response.ok) {
        throw new Error("Backend API request failed");
    }

    return response.json();
};
