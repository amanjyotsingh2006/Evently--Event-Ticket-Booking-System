
import api from "./api.js";

// Create booking
export const createBooking = async (bookingData) => {
    const response = await api.post("/booking", bookingData);
    return response.data;
};

// Get logged-in user's bookings
export const getMyBookings = async () => {
    const response = await api.get("/booking/my-bookings");
    return response.data;
};

// Get all bookings (Admin)
export const getAllBookings = async () => {
    const response = await api.get("/booking/admin/all");
    return response.data;
};

// Cancel own booking (Customer)
export const cancelBooking = async (bookingId) => {
    const response = await api.patch(`/booking/${bookingId}/cancel`);
    return response.data;
};

// Cancel any booking (Admin)
export const cancelBookingByAdmin = async (bookingId) => {
    const response = await api.patch(`/booking/admin/${bookingId}/cancel`);
    return response.data;
};
