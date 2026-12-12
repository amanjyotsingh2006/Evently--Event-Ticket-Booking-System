
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Layout from "./components/Layout";

import Home from "./pages/user/Home/HomePage.jsx";
import Event from "./pages/user/Explore_Events/EventPage.jsx";
import EventDetails from "./pages/user/Explore_Events/EventDetails.jsx";
import Register from "./pages/Register/Register.jsx";
import Login from "./pages/Login/Login.jsx";
import MyBookings from "./pages/user/My_Booking/MyBookings.jsx";
import AdminDashboard from "./pages/admin/Dashboard/AdminDashboard.jsx";
import AdminLayout from "./components/AdminLayout.jsx";
import AdminRoute from "./components/AdminRoutes.jsx";
import ManageEvents from "./pages/admin/Manage_Event/EventManagement.jsx";
import Booking from "./pages/admin/Manage_Booking/BookingManagement.jsx";
import ManageUsers from "./pages/admin/Manage_User/UserManagement.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />} />
          <Route path="/events" element={<Event />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/my-bookings" element={<MyBookings />} />
        </Route>

        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route
              index
              element={<Navigate to="/admin/dashboard" replace />}
            />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="events" element={<ManageEvents />} />
            <Route path="bookings" element={<Booking />} />
            <Route path="users" element={<ManageUsers />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
