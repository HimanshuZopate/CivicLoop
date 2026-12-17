import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { register as registerAPI } from "../services/authService";

const ROLE_DASHBOARDS = {
    citizen: "/citizen/dashboard",
    admin: "/admin/dashboard",
    officer: "/officer/dashboard"
};

const Register = () => {
    const { user, loading } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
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

        const fullName = formData.fullName.trim();
        const email = formData.email.trim();
        const phone = formData.phone.trim();

        if (!fullName || !email || !formData.password) {
            setError("Full name, email, and password are required.");
            return;
        }

        if (formData.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        try {
            setSubmitting(true);

            await registerAPI({
                fullName,
                email,
                password: formData.password,
                ...(phone ? { phone } : {})
            });

            navigate("/login", { replace: true });
        } catch (err) {
            setError(err.message || "Registration failed.");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <p>Checking authentication...</p>;
    }

    if (user) {
        return <Navigate to={ROLE_DASHBOARDS[user.role] || "/unauthorized"} replace />;
    }

    return (
        <div>
            <h1>CivicLoop Register</h1>
            <p>Create a citizen account</p>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Full Name</label>
                    <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                    />
                </div>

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
                    <label>Phone (optional)</label>
                    <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                    />
                </div>

                <div>
                    <label>Password</label>
                    <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="At least 8 characters"
                        minLength={8}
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
                    {submitting ? "Creating account..." : "Register"}
                </button>
            </form>

            <p>
                Already have an account? <Link to="/login">Login</Link>
            </p>
        </div>
    );
};

export default Register;
