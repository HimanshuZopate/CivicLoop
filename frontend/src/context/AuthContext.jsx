
import {
    useEffect,
    useState
} from "react";

import {
    login as loginAPI,
    logout as logoutAPI,
    getCurrentUser
} from "../services/authService";

import { AuthContext } from "./authContextInstance";

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const response = await getCurrentUser();
                setUser(response.user);
            } catch {
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, []);

    const login = async (credentials) => {
        const response = await loginAPI(credentials);
        setUser(response.user);
        return response;
    };

    const logout = async () => {
        await logoutAPI();
        setUser(null);
    };

    const value = {
        user,
        loading,
        login,
        logout,
        isAuthenticated: Boolean(user)
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
