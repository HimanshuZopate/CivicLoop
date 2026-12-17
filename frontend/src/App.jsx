
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";

import CitizenDashboard from "./pages/CitizenDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import OfficerDashboard from "./pages/OfficerDashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";

const Unauthorized = () => <h1>403 - Access Denied</h1>;

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/unauthorized" element={<Unauthorized />} />

                {/* Citizen Routes */}
                <Route element={
                    <ProtectedRoute allowedRoles={["citizen"]} />
                }>
                    <Route
                        path="/citizen/dashboard"
                        element={<CitizenDashboard />}
                    />
                </Route>

                {/* Admin Routes */}
                <Route element={
                    <ProtectedRoute allowedRoles={["admin"]} />
                }>
                    <Route
                        path="/admin/dashboard"
                        element={<AdminDashboard />}
                    />
                </Route>

                {/* Officer Routes */}
                <Route element={
                    <ProtectedRoute allowedRoles={["officer"]} />
                }>
                    <Route
                        path="/officer/dashboard"
                        element={<OfficerDashboard />}
                    />
                </Route>

                {/* Default Route */}
                <Route path="/" element={<Navigate to="/login" replace />} />

                {/* Unknown Route */}
                <Route path="*" element={<h1>404 - Page Not Found</h1>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
