import express from "express"
import cors from "cors"

import authRoutes from "./routes/auth.routes.js"
import eventRoutes from "./routes/event.routes.js"
import bookingRoutes from "./routes/booking.routes.js"

const app = express()

app.use(
  cors({
    origin: ["https://frontend-grace-2362.vercel.app", "https://frontend-kappa-green-59.vercel.app", "http://localhost:5173", "http://192.168.1.4:5173"],
    credentials: true,
  })
);

app.use(express.json())

app.use("/api/auth", authRoutes)
app.use("/api/event", eventRoutes)
app.use("/api/booking", bookingRoutes)

app.get("/", (req,res) => {
    res.status(200).json({
        sucess: true,
        message: "Event Ticket Booking API is running"
    })
})

app.use((req, res) => {
    res.status(404).json({
        sucess: false,
        message: "Route not found"
    })
})

export default app