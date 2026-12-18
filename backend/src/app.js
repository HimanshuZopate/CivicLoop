
import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import cookieParser from "cookie-parser";
import complaintRoutes from "./routes/complaintRoutes.js";

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);

app.use("/api/complaints", complaintRoutes);
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "CivicLoop backend is running!"
    });
});

export default app;
