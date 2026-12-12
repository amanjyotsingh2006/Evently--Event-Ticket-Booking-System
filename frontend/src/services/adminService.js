
import api from "./api.js";

export const getAdminEvents = async () => {
  return api.get("/event/");
};

export const getAdminUpcomingEvents = async () => {
  return api.get("/event/upcoming");
};

export const getAllAdminBookings = async () => {
  return api.get("/booking/admin/all");
};
