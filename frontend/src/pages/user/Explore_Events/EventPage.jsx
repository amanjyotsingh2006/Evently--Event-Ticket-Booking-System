
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUpcomingEvents } from "../../../services/eventService";

function Event() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getUpcomingEvents();
      setEvents(response.data || []);
    } catch (err) {
      console.error("Event API Error:", err.response?.data || err);
      setError(
        err.response?.data?.message ||
        "Unable to load events. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleEventClick = (eventId) => {
    const token =
      localStorage.getItem("token") ||
      localStorage.getItem("accessToken");

    const eventPath = `/events/${eventId}`;

    if (!token) {
      navigate("/login", {
        state: { from: eventPath },
      });
      return;
    }

    navigate(eventPath);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Upcoming Events
          </h1>
          <p className="mt-2 text-gray-500">
            Discover and book your favourite events.
          </p>
        </div>

        {loading && (
          <p className="text-center text-gray-500">
            Loading events...
          </p>
        )}

        {error && (
          <div className="rounded-lg bg-red-50 p-4 text-center text-red-600">
            {error}
            <button
              onClick={fetchEvents}
              className="ml-3 font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && events.length === 0 && (
          <div className="rounded-lg bg-white p-10 text-center shadow">
            <h2 className="text-xl font-semibold">
              No upcoming events
            </h2>
            <p className="mt-2 text-gray-500">
              Please check again later.
            </p>
          </div>
        )}

        {!loading && !error && events.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <div
                key={event._id}
                role="button"
                tabIndex={0}
                onClick={() => handleEventClick(event._id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleEventClick(event._id);
                  }
                }}
                className="group cursor-pointer overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <div className="flex h-44 items-center justify-center bg-gradient-to-br from-[#171C2F] to-[#303B60]">
                  <span className="text-5xl text-orange-400">🎟️</span>
                </div>

                <div className="p-5">
                  <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold capitalize text-orange-700">
                    {event.category}
                  </span>

                  <h2 className="mt-4 text-xl font-bold text-gray-900 transition group-hover:text-orange-600">
                    {event.name}
                  </h2>

                  <p className="mt-3 text-sm text-gray-500">
                    📍 {event.venue}
                  </p>

                  <p className="mt-2 text-sm text-gray-500">
                    📅 {new Date(event.date).toLocaleDateString()}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t pt-4">
                    <div>
                      <p className="text-xs text-gray-500">
                        Ticket Price
                      </p>
                      <p className="text-lg font-bold text-gray-900">
                        ₹{event.ticketPrice}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-gray-500">
                        Available Seats
                      </p>
                      <p className="font-semibold text-green-600">
                        {event.availableSeats}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm font-semibold text-orange-600">
                    View Event Details →
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Event;
