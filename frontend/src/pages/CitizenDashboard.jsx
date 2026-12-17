import { useAuth } from "../context/useAuth";

const CitizenDashboard = () => {
    const { user, logout } = useAuth();

    return (
        <div>
            <h1>Citizen Dashboard</h1>
            <p>Welcome, {user?.fullName}</p>

            <button onClick={logout}>
                Logout
            </button>
        </div>
    );
};

export default CitizenDashboard;