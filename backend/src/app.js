
import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import eventRoutes from "./routes/event.routes.js";
import bookingRoutes from "./routes/booking.routes.js";

import connectDB from "./config/db.js";

const app = express();

app.use(
    cors({
        origin: [
            "https://frontend-grace-2362.vercel.app",
            "https://frontend-kappa-green-59.vercel.app",
            "http://localhost:5173",
            "http://192.168.1.4:5173",
        ],
        credentials: true,
    })
);

app.use(express.json());

// Ensure MongoDB connects before API requests
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error("Database Connection Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Database connection failed",
        });
    }
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/event", eventRoutes);
app.use("/api/booking", bookingRoutes);

// Home Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Event Ticket Booking API is running",
    });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error("BACKEND ERROR:", err);

    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal Server Error",
    });
});

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    });
});

export default app;
