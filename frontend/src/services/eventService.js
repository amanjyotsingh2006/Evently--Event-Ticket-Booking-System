
import api from "./api.js";

// Get all upcoming events
export const getUpcomingEvents = async () => {
    const response = await api.get("/event/upcoming");
    return response.data;
};

// Search events
export const searchEvents = async (searchParams) => {
    const response = await api.get("/event/search", {
        params: searchParams,
    });
    return response.data;
};

// Get event by ID
export const getEventById = async (eventId) => {
    const response = await api.get(`/event/${eventId}`);
    return response.data;
};

// Get all events
export const getAllEvents = async () => {
    const response = await api.get("/event/");
    return response.data;
};

// Add event
export const addEvent = async (eventData) => {
    const response = await api.post("/event/", eventData);
    return response.data;
};

// Update event
export const updateEvent = async (eventId, eventData) => {
    const response = await api.put(`/event/${eventId}`, eventData);
    return response.data;
};

// Delete event
export const deleteEvent = async (eventId) => {
    const response = await api.delete(`/event/${eventId}`);
    return response.data;
};

// Add available seats
export const addSeats = async (eventId, seats) => {
    const response = await api.patch(`/event/${eventId}/seats`, { seats });
    return response.data;
};
