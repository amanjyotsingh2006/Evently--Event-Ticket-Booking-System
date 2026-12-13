
import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import eventRoutes from "./routes/event.routes.js";
import bookingRoutes from "./routes/booking.routes.js";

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

app.use("/api/auth", authRoutes);
app.use("/api/event", eventRoutes);
app.use("/api/booking", bookingRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Event Ticket Booking API is running",
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("BACKEND ERROR:", err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

export default app;
