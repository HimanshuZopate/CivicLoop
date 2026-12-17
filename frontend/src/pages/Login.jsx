
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const Login = () => {
    const { login, user, loading } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!formData.email.trim() || !formData.password) {
            setError("Please enter email and password.");
            return;
        }

        try {
            setSubmitting(true);

            const response = await login({
                email: formData.email.trim(),
                password: formData.password
            });

            const dashboard = {
                citizen: "/citizen/dashboard",
                admin: "/admin/dashboard",
                officer: "/officer/dashboard"
            };

            navigate(dashboard[response.user.role] || "/unauthorized", {
                replace: true
            });
        } catch (err) {
            setError(err.message || "Login failed.");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <p>Checking authentication...</p>;
    }

    if (user) {
        const dashboard = {
            citizen: "/citizen/dashboard",
            admin: "/admin/dashboard",
            officer: "/officer/dashboard"
        };

        return <Navigate to={dashboard[user.role] || "/unauthorized"} replace />;
    }

    return (
        <div>
            <h1>CivicLoop Login</h1>
            <p>Sign in to your account</p>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                    />
                </div>

                <div>
                    <label>Password</label>
                    <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        required
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? "Hide" : "Show"}
                    </button>
                </div>

                {error && <p style={{ color: "red" }}>{error}</p>}

                <button type="submit" disabled={submitting}>
                    {submitting ? "Signing in..." : "Login"}
                </button>
            </form>

            <p>
                Don't have an account? <Link to="/register">Register</Link>
            </p>
        </div>
    );
};

export default Login;
