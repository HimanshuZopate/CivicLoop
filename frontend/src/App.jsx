
import { useEffect, useState } from "react";
import { checkBackendHealth } from "./services/api";

function App() {
    const [backendStatus, setBackendStatus] = useState("Checking...");
    const [error, setError] = useState("");

    useEffect(() => {
        const connectBackend = async () => {
            try {
                const data = await checkBackendHealth();
                setBackendStatus(data.message);
            } catch (err) {
                setError(err.message);
                setBackendStatus("Backend connection failed");
            }
        };

        connectBackend();
    }, []);

    return (
        <div style={{ padding: "40px", fontFamily: "Arial" }}>
            <h1>CivicLoop</h1>
            <h2>Frontend and Backend Integration</h2>

            <p>
                Backend Status: {backendStatus}
            </p>

            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    );
}

export default App;
