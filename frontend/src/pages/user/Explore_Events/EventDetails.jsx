
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getEventById } from "../../../services/eventService";
import { createBooking } from "../../../services/bookingService";

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);

  const [error, setError] = useState("");
  const [bookingError, setBookingError] = useState("");

  const [quantity, setQuantity] = useState(1);

  // Fetch Event Details
  useEffect(() => {
    const token =
      localStorage.getItem("token") ||
      localStorage.getItem("accessToken");

    if (!token) {
      navigate("/login", {
        replace: true,
        state: { from: `/events/${id}` },
      });
      return;
    }

    const fetchEvent = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getEventById(id);

        setEvent(response.data);
      } catch (err) {
        console.error(
          "Event Details Error:",
          err.response?.data || err
        );

        setError(
          err.response?.data?.message ||
          "Unable to load event details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id, navigate]);

  // Loading State
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-gray-500">
        Loading event details...
      </div>
    );
  }

  // Error State
  if (error || !event) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <p className="text-red-600">
          {error || "Event not found."}
        </p>

        <button
          onClick={() => navigate("/events")}
          className="rounded-lg bg-orange-500 px-5 py-2 text-white"
        >
          Back to Events
        </button>
      </div>
    );
  }

  const isSoldOut = event.availableSeats <= 0;
  const isStarted = new Date(event.date) < new Date();

  const canBook = !isSoldOut && !isStarted;

  const totalPrice = quantity * event.ticketPrice;

  const maxTickets = Math.min(8, event.availableSeats);

  // Format Date
  const formatDate = (date) =>
    new Date(date).toLocaleString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });

  // Create Booking
  const handleBooking = async () => {
    if (!canBook || bookingLoading) return;

    if (quantity > event.availableSeats) {
      setBookingError("Not enough tickets are available.");
      return;
    }

    try {
      setBookingLoading(true);
      setBookingError("");

      const bookingData = {
        eventId: event._id || id,
        tickets: quantity,
      };

      const response = await createBooking(bookingData);

      console.log("Booking Created:", response);

      // Navigate after successful booking
      navigate("/my-bookings", {
        state: {
          bookingSuccess: true,
          message: response.message || "Your booking was successful!",
        },
      });

    } catch (err) {
      console.error(
        "Booking Error:",
        err.response?.data || err
      );

      setBookingError(
        err.response?.data?.message ||
        "Unable to complete your booking. Please try again."
      );
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B]">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Back Button */}
        <button
          onClick={() => navigate("/events")}
          className="mb-6 flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-orange-600"
        >
          ← Back to Events
        </button>

        {/* Event Banner */}
        <div className="mb-8 flex h-52 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-r from-[#171C2F] to-[#38476B] sm:h-72 lg:h-96">
          {event.imageUrl || event.image ? (
            <img
              src={event.imageUrl || event.image}
              alt={event.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="text-center text-white">
              <span className="text-6xl">🎟️</span>
              <p className="mt-3 text-xl font-bold">
                {event.name}
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">

          {/* Event Information */}
          <div className="flex flex-col gap-6 lg:col-span-8">

            <div>
              <div className="mb-4 flex flex-wrap items-center gap-3">

                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold capitalize text-indigo-800">
                  {event.category}
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    isSoldOut
                      ? "bg-red-100 text-red-700"
                      : isStarted
                      ? "bg-amber-100 text-amber-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {isSoldOut
                    ? "Sold Out"
                    : isStarted
                    ? "Event Started"
                    : "Available"}
                </span>

                {event.eventCode && (
                  <span className="ml-auto font-mono text-xs text-gray-500">
                    {event.eventCode}
                  </span>
                )}

              </div>

              <h1 className="text-3xl font-bold text-[#171C2F] sm:text-4xl">
                {event.name}
              </h1>
            </div>

            {/* Event Metadata */}
            <div className="grid grid-cols-1 gap-5 rounded-xl border border-gray-200 bg-white p-5 md:grid-cols-3">

              <div>
                <p className="mb-2 text-sm text-gray-500">
                  📅 Date & Time
                </p>
                <p className="font-semibold">
                  {formatDate(event.date)}
                </p>
              </div>

              <div>
                <p className="mb-2 text-sm text-gray-500">
                  📍 Venue
                </p>
                <p className="font-semibold">
                  {event.venue}
                </p>
              </div>

              <div>
                <p className="mb-2 text-sm text-gray-500">
                  🎫 Available Seats
                </p>
                <p
                  className={`font-semibold ${
                    isSoldOut ? "text-red-600" : "text-green-600"
                  }`}
                >
                  {event.availableSeats} seats left
                </p>
              </div>

            </div>

            {/* About Event */}
            <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
              <h2 className="mb-4 text-xl font-bold text-[#171C2F]">
                About This Event
              </h2>

              <p className="leading-7 text-gray-600">
                {event.description ||
                  `Join us for ${event.name} at ${event.venue}. Don't miss this opportunity to be part of an amazing experience.`}
              </p>
            </section>

          </div>

          {/* Booking Panel */}
          <aside className="lg:sticky lg:top-24 lg:col-span-4">
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-md sm:p-6">

              {/* Ticket Price */}
              <div className="flex items-center justify-between border-b border-gray-200 pb-5">
                <div>
                  <p className="text-sm text-gray-500">
                    Ticket Price
                  </p>

                  <p className="text-3xl font-bold text-[#171C2F]">
                    ₹{event.ticketPrice}
                  </p>

                  <p className="text-xs text-gray-500">
                    per ticket
                  </p>
                </div>

                <span className="text-sm font-semibold text-green-600">
                  {event.availableSeats} available
                </span>
              </div>

              {/* Quantity */}
              <div className="flex items-center justify-between py-6">
                <div>
                  <p className="font-semibold">Quantity</p>

                  <p className="text-xs text-gray-500">
                    Maximum 8 tickets per booking
                  </p>
                </div>

                <div className="flex items-center gap-3">

                  <button
                    disabled={!canBook || quantity <= 1 || bookingLoading}
                    onClick={() => {
                      setQuantity((q) => q - 1);
                      setBookingError("");
                    }}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border disabled:opacity-40"
                  >
                    −
                  </button>

                  <span className="w-6 text-center font-bold">
                    {quantity}
                  </span>

                  <button
                    disabled={
                      !canBook ||
                      quantity >= maxTickets ||
                      bookingLoading
                    }
                    onClick={() => {
                      setQuantity((q) => q + 1);
                      setBookingError("");
                    }}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border disabled:opacity-40"
                  >
                    +
                  </button>

                </div>
              </div>

              {/* Total Price */}
              <div className="rounded-lg bg-gray-50 p-4">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>
                    {quantity} × ₹{event.ticketPrice}
                  </span>

                  <span>
                    ₹{totalPrice.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="mt-3 flex justify-between border-t border-gray-200 pt-3 font-bold">
                  <span>Total Price</span>

                  <span className="text-xl text-orange-600">
                    ₹{totalPrice.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              {/* Booking Error */}
              {bookingError && (
                <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {bookingError}
                </div>
              )}

              {/* Book Tickets */}
              <button
                disabled={!canBook || bookingLoading}
                onClick={handleBooking}
                className="mt-6 w-full rounded-lg bg-orange-500 px-5 py-3.5 font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-gray-300"
              >
                {isSoldOut
                  ? "Sold Out"
                  : isStarted
                  ? "Event Started"
                  : bookingLoading
                  ? "Processing Booking..."
                  : "Book Tickets"}
              </button>

              {!canBook && (
                <p className="mt-3 text-center text-sm text-red-600">
                  Ticket booking is closed for this event.
                </p>
              )}

              <p className="mt-4 text-center text-xs text-gray-400">
                Your booking will be saved to your account.
              </p>

            </div>
          </aside>

        </div>
      </main>
    </div>
  );
}

export default EventDetails;
