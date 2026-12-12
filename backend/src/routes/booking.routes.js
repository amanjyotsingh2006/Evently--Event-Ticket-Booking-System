import express from "express"
import protectRoute from "../middleware/auth.middleware.js"
import isAdmin from "../middleware/admin.middleware.js"
import { adminCancelBooking, bookTickets, cancelBooking, getAllBookings, getBookingById, viewMyBookings } from "../controller/booking.controller.js"

const router = express.Router()

router.post("/", protectRoute, bookTickets)
router.get("/my-bookings", protectRoute, viewMyBookings)
router.get("/:id", protectRoute, getBookingById)
router.patch("/:id/cancel", protectRoute, cancelBooking)

router.get("/admin/all", protectRoute, isAdmin, getAllBookings);
router.patch("/admin/:id/cancel", protectRoute, isAdmin, adminCancelBooking);

export default router