import User from "../models/user.model.js";
import Booking from "../models/booking.model.js";

export const getAllUsers = async (req, res) => {
    try {
        // Fetch all registered customers (exclude admin accounts).
        const users = await User.find({ role: "user" })
            .select("-password")
            .sort({ createdAt: -1 })
            .lean();

        // Count all booking records belonging to each user.
        const bookingCounts = await Booking.aggregate([
            {
                $group: {
                    _id: "$user",
                    totalBookings: { $sum: 1 }
                }
            }
        ]);

        const bookingCountMap = new Map(
            bookingCounts.map((item) => [
                item._id.toString(),
                item.totalBookings
            ])
        );

        const usersWithBookings = users.map((user) => ({
            ...user,
            bookings: bookingCountMap.get(user._id.toString()) || 0
        }));

        return res.status(200).json({
            success: true,
            count: usersWithBookings.length,
            data: usersWithBookings
        });

    } catch (error) {
        console.error("Get all users error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};