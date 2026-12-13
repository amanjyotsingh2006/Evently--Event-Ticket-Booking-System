import axios from "axios";

const api = axios.create({
    baseURL: "https://tdd-kata-event-ticket-booking-syste.vercel.app/api",
    withCredentials: true,
});

console.log("API BASE URL:", import.meta.env.VITE_API_URL);

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;