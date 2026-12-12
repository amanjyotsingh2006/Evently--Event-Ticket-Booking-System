
import React, { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  getMyBookings,
  cancelBooking,
} from "../../../services/bookingService.js";

function MyBookings() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [cancelling, setCancelling] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // Authentication
  const token = localStorage.getItem("token");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // Username
  const username = user.name || user.fullName || user.username || "User";

  // Redirect if not logged in
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Fetch bookings from backend
  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMyBookings();

      setBookings(response.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to fetch your bookings."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // Booking statistics
  const total = bookings.length;

  const confirmed = bookings.filter(
    (booking) => booking.status === "confirmed"
  ).length;

  const cancelled = bookings.filter(
    (booking) => booking.status === "cancelled"
  ).length;

  // Format event date
  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Format currency
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(price || 0);
  };

  // Cancel booking using backend
  const confirmCancellation = async () => {
    if (!selectedBooking) return;

    try {
      setCancelling(true);

      await cancelBooking(selectedBooking._id);

      // Update UI after successful cancellation
      setBookings((prev) =>
        prev.map((booking) =>
          booking._id === selectedBooking._id
            ? { ...booking, status: "cancelled" }
            : booking
        )
      );

      setSelectedBooking(null);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to cancel this booking."
      );
    } finally {
      setCancelling(false);
    }
  };


  return (
    <div className="min-h-full flex flex-col bg-slate-50 text-slate-800">

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-10 flex flex-col gap-8">

        {/* Welcome Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-4xl font-bold">
              Welcome back, {username}
            </h1>

            <p className="text-slate-500 text-sm mt-2">
              Track your upcoming event tickets, booking history, and cancellations.
            </p>
          </div>

          <Link
            to="/events"
            className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-md text-sm font-semibold"
          >
            Explore Events
          </Link>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* Booking Statistics */}
        <section className="grid grid-cols-3 gap-3 md:gap-6">
          <StatCard title="Total Bookings" count={total} icon="🎟" />

          <StatCard
            title="Confirmed Bookings"
            count={confirmed}
            icon="✓"
            color="text-green-700"
          />

          <StatCard
            title="Cancelled Bookings"
            count={cancelled}
            icon="✕"
            color="text-red-600"
          />
        </section>

        {/* Bookings */}
        <section className="space-y-5">
          <h2 className="text-xl md:text-2xl font-bold">
            Your Booked Events
          </h2>

          {/* Loading */}
          {loading && (
            <div className="bg-white rounded-xl p-10 text-center">
              <div className="animate-spin w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full mx-auto mb-4"></div>

              <p className="text-slate-500">
                Loading your bookings...
              </p>
            </div>
          )}

          {/* Empty State */}
          {!loading && bookings.length === 0 && (
            <div className="bg-white rounded-xl border border-slate-200 p-10 text-center">
              <div className="text-5xl mb-4">🎟</div>

              <h3 className="text-xl font-bold">
                No bookings yet
              </h3>

              <p className="text-slate-500 mt-2">
                You haven't booked any events yet.
              </p>

              <Link
                to="/events"
                className="inline-block mt-5 bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-md text-sm font-semibold"
              >
                Explore Events
              </Link>
            </div>
          )}

          {/* Booking Cards */}
          {!loading && bookings.map((booking) => {
            const event = booking.event || {};

            return (
              <article
                key={booking._id}
                className={`bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden p-4 md:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center ${booking.status === "cancelled" ? "opacity-85" : ""
                  }`}
              >
                {/* Event Placeholder */}
                <div className="md:col-span-3">
                  <div className="w-full aspect-video rounded-lg bg-gradient-to-br from-[#171C2F] to-[#343D60] flex flex-col items-center justify-center text-white">
                    <span className="text-5xl">🎟</span>

                    <span className="text-xs mt-2 text-indigo-200">
                      {event.category || "Event"}
                    </span>
                  </div>
                </div>

                {/* Event Information */}
                <div className="md:col-span-6 space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${booking.status === "confirmed"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-700"
                        }`}
                    >
                      ● {booking.status === "confirmed"
                        ? "Confirmed"
                        : "Cancelled"}
                    </span>

                    <span className="text-slate-500 text-sm font-mono">
                      {event.eventCode || booking._id.slice(-8).toUpperCase()}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold">
                    {event.name || "Event unavailable"}
                  </h3>

                  <p className="text-sm text-slate-500">
                    {formatDate(event.date)}
                    {" • "}
                    {event.venue || "Venue unavailable"}
                  </p>

                  <div className="flex flex-wrap gap-5 text-sm pt-2">
                    <span>
                      <strong>{booking.tickets}</strong> Tickets
                    </span>

                    <span>
                      Total:{" "}
                      <strong>{formatPrice(booking.totalPrice)}</strong>
                    </span>

                    <span className="text-slate-400 text-xs">
                      Booked on {formatDate(booking.bookedAt)}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="md:col-span-3 flex flex-row md:flex-col gap-2">
                  {event._id ? (
                    <Link
                      to={`/events/${event._id}`}
                      className="flex-1 text-center border border-slate-300 rounded-md py-2.5 text-sm font-semibold hover:bg-slate-100"
                    >
                      View Event
                    </Link>
                  ) : (
                    <button
                      disabled
                      className="flex-1 border border-slate-200 text-slate-400 rounded-md py-2.5 text-sm"
                    >
                      View Event
                    </button>
                  )}

                  {booking.status === "confirmed" ? (
                    <button
                      onClick={() => setSelectedBooking(booking)}
                      className="flex-1 bg-red-100 text-red-700 hover:bg-red-600 hover:text-white rounded-md py-2.5 text-sm font-semibold transition"
                    >
                      Cancel Booking
                    </button>
                  ) : (
                    <span className="text-red-600 text-sm text-center py-2">
                      Booking cancelled
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      </main>

      {/* Cancellation Confirmation Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full overflow-hidden">
            <div className="p-6">
              <h2 className="text-xl font-bold">
                Cancel this booking?
              </h2>

              <p className="text-slate-500 text-sm mt-3">
                Are you sure you want to cancel your booking for{" "}
                <strong>
                  {selectedBooking.event?.name || "this event"}
                </strong>
                ?
              </p>
            </div>

            <div className="bg-slate-100 p-5 flex justify-end gap-3">
              <button
                onClick={() => setSelectedBooking(null)}
                disabled={cancelling}
                className="px-4 py-2 rounded-md border border-slate-300 bg-white text-sm font-semibold disabled:opacity-50"
              >
                Keep Booking
              </button>

              <button
                onClick={confirmCancellation}
                disabled={cancelling}
                className="px-4 py-2 rounded-md bg-red-600 text-white text-sm font-semibold hover:bg-red-700 disabled:opacity-50"
              >
                {cancelling ? "Cancelling..." : "Confirm Cancellation"}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

function StatCard({ title, count, icon, color = "text-slate-800" }) {
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-3 md:p-6 shadow-sm">
      <div className="flex justify-between items-center gap-1">
        <span className="text-xs md:text-base text-slate-500 font-semibold">
          {title}
        </span>

        <span className={`hidden sm:block text-xl ${color}`}>
          {icon}
        </span>
      </div>

      <p className={`text-2xl md:text-4xl font-bold mt-3 ${color}`}>
        {count}
      </p>
    </article>
  );
}

export default MyBookings;
