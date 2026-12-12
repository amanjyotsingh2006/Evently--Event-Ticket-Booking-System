
import React, { useEffect, useMemo, useState } from "react";
import {
    Search,
    CalendarDays,
    Ticket,
    Users,
    IndianRupee,
    Eye,
    X,
    LoaderCircle,
    RefreshCw,
    Ban,
    CheckCircle,
    Clock,
    AlertCircle,
} from "lucide-react";

import {
    getAllBookings,
    cancelBookingByAdmin,
} from "../../../services/bookingService.js";

const Booking = () => {
    const [bookings, setBookings] = useState([]);

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [cancelling, setCancelling] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [viewBooking, setViewBooking] = useState(null);
    const [cancelTarget, setCancelTarget] = useState(null);

    // Fetch all logged-in user's bookings
    const fetchBookings = async (showLoader = false) => {
        try {
            if (showLoader) {
                setLoading(true);
            } else {
                setRefreshing(true);
            }

            setError("");

            const response = await getAllBookings();

            console.log("My Bookings API Response:", response);

            if (!response?.success) {
                throw new Error(
                    response?.message || "Failed to fetch bookings."
                );
            }

            setBookings(
                Array.isArray(response.data) ? response.data : []
            );

        } catch (err) {
            console.error(
                "Fetch bookings error:",
                err.response?.data || err.message
            );

            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to fetch bookings. Please try again."
            );

        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchBookings(true);
    }, []);

    // Format currency
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2,
        }).format(Number(amount) || 0);
    };

    // Format date
    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    // Get booking status
    const getStatus = (booking) => {
        return (
            booking.status ||
            booking.bookingStatus ||
            "pending"
        ).toLowerCase();
    };

    // Status badge styles
    const statusStyles = {
        confirmed: "bg-green-100 text-green-700",
        pending: "bg-yellow-100 text-yellow-700",
        cancelled: "bg-red-100 text-red-700",
        completed: "bg-blue-100 text-blue-700",
    };

    // Status label
    const getStatusLabel = (value) => {
        return value.charAt(0).toUpperCase() + value.slice(1);
    };

    // Filter bookings
    const filteredBookings = useMemo(() => {
        return bookings.filter((booking) => {
            const query = search.toLowerCase().trim();

            const bookingId = String(
                booking.bookingCode ||
                booking.bookingId ||
                booking._id ||
                ""
            ).toLowerCase();

            const eventName = (
                booking.event?.name ||
                booking.eventName ||
                ""
            ).toLowerCase();

            const eventCode = (
                booking.event?.eventCode ||
                ""
            ).toLowerCase();

            const matchesSearch =
                !query ||
                bookingId.includes(query) ||
                eventName.includes(query) ||
                eventCode.includes(query);

            const matchesStatus =
                status === "all" ||
                getStatus(booking) === status;

            return matchesSearch && matchesStatus;
        });
    }, [bookings, search, status]);

    // Reset filters
    const resetFilters = () => {
        setSearch("");
        setStatus("all");
    };

    // Calculate booking statistics
    const totalBookings = bookings.length;

    const confirmedBookings = bookings.filter(
        (booking) => getStatus(booking) === "confirmed"
    ).length;

    const cancelledBookings = bookings.filter(
        (booking) => getStatus(booking) === "cancelled"
    ).length;

    const totalTickets = bookings.reduce(
        (total, booking) =>
            total + Number(booking.quantity || booking.tickets || 0),
        0
    );

    // Get event information
    const getEventName = (booking) => {
        return (
            booking.event?.name ||
            booking.eventName ||
            "Event information unavailable"
        );
    };

    const getBookingId = (booking) => {
        return (
            booking.bookingCode ||
            booking.bookingId ||
            booking._id ||
            "N/A"
        );
    };

    const getTicketCount = (booking) => {
        return Number(
            booking.quantity ||
            booking.tickets ||
            0
        );
    };

    const getTotalPrice = (booking) => {
        return (
            booking.totalAmount ??
            booking.totalPrice ??
            booking.amount ??
            0
        );
    };

    const getEventDate = (booking) => {
        return (
            booking.event?.date ||
            booking.eventDate ||
            booking.date ||
            null
        );
    };

    const getBookingDate = (booking) => {
        return (
            booking.createdAt ||
            booking.bookingDate ||
            null
        );
    };

    // Cancel booking
    const handleCancelBooking = async () => {
        if (!cancelTarget) return;

        try {
            setCancelling(true);
            setError("");
            setSuccess("");

            const response = await cancelBookingByAdmin(cancelTarget._id);

            if (response?.success === false) {
                throw new Error(
                    response.message || "Unable to cancel booking."
                );
            }

            setSuccess("Booking cancelled successfully.");

            setCancelTarget(null);
            setViewBooking(null);

            await fetchBookings(false);

        } catch (err) {
            console.error("Cancel booking error:", err);

            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to cancel booking. Please try again."
            );

        } finally {
            setCancelling(false);
        }
    };

    // Loading screen
    if (loading) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
                <LoaderCircle
                    size={40}
                    className="animate-spin text-orange-500"
                />

                <p className="text-sm text-slate-500">
                    Loading bookings...
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-7 text-slate-800">

            {/* Page Heading */}
            <section className="flex flex-wrap justify-between items-center gap-4">
                <div>
                    <p className="text-sm text-slate-500">
                        Manage customer reservations
                    </p>

                    <h1 className="text-2xl md:text-3xl font-bold mt-1">
                        Manage Bookings
                    </h1>

                    <p className="text-sm text-slate-500 mt-2">
                        View bookings, track booking status, and manage cancellations.
                    </p>
                </div>

                <button
                    onClick={() => fetchBookings(false)}
                    disabled={refreshing}
                    className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 disabled:opacity-60"
                >
                    <RefreshCw
                        size={16}
                        className={refreshing ? "animate-spin" : ""}
                    />
                    Refresh
                </button>
            </section>

            {/* Alerts */}
            {error && (
                <div className="flex items-start justify-between gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                    <span>{error}</span>

                    <button onClick={() => setError("")}>
                        <X size={17} />
                    </button>
                </div>
            )}

            {success && (
                <div className="flex items-start justify-between gap-3 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
                    <span>{success}</span>

                    <button onClick={() => setSuccess("")}>
                        <X size={17} />
                    </button>
                </div>
            )}

            {/* Summary Cards */}
            <section className="grid grid-cols-2 xl:grid-cols-4 gap-4">

                <article className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-500">
                            Total Bookings
                        </p>

                        <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
                            <CalendarDays size={20} />
                        </span>
                    </div>

                    <h2 className="text-2xl font-bold mt-3">
                        {totalBookings}
                    </h2>
                </article>

                <article className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-500">
                            Confirmed
                        </p>

                        <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-green-100 text-green-700">
                            <CheckCircle size={20} />
                        </span>
                    </div>

                    <h2 className="text-2xl font-bold mt-3">
                        {confirmedBookings}
                    </h2>
                </article>

                <article className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-500">
                            Cancelled
                        </p>

                        <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-red-100 text-red-700">
                            <Ban size={20} />
                        </span>
                    </div>

                    <h2 className="text-2xl font-bold mt-3">
                        {cancelledBookings}
                    </h2>
                </article>

                <article className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-500">
                            Total Tickets
                        </p>

                        <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                            <Ticket size={20} />
                        </span>
                    </div>

                    <h2 className="text-2xl font-bold mt-3">
                        {totalTickets}
                    </h2>
                </article>

            </section>

            {/* Filters */}
            <section className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">

                    <div className="md:col-span-7">
                        <label className="block text-sm font-semibold mb-2">
                            Search Bookings
                        </label>

                        <div className="relative">
                            <Search
                                size={17}
                                className="absolute left-3 top-3 text-slate-400"
                            />

                            <input
                                type="search"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search by booking ID or event name..."
                                className="w-full rounded-lg border border-slate-300 pl-10 pr-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-400"
                            />
                        </div>
                    </div>

                    <div className="md:col-span-3">
                        <label className="block text-sm font-semibold mb-2">
                            Booking Status
                        </label>

                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm bg-white outline-none focus:ring-2 focus:ring-orange-400"
                        >
                            <option value="all">All Statuses</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="pending">Pending</option>
                            <option value="cancelled">Cancelled</option>
                            <option value="completed">Completed</option>
                        </select>
                    </div>

                    <div className="md:col-span-2">
                        <button
                            onClick={resetFilters}
                            className="w-full bg-slate-100 hover:bg-slate-200 px-4 py-2.5 rounded-lg text-sm font-semibold transition"
                        >
                            Reset Filters
                        </button>
                    </div>

                </div>
            </section>

            {/* Bookings Table */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

                <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="font-bold text-lg">
                            All Bookings
                        </h2>

                        <p className="text-xs text-slate-500 mt-1">
                            Bookings retrieved from your database
                        </p>
                    </div>

                    <span className="text-sm text-slate-500">
                        {filteredBookings.length} bookings found
                    </span>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left whitespace-nowrap min-w-[1000px]">

                        <thead className="bg-slate-50 text-xs uppercase text-slate-600">
                            <tr>
                                <th className="px-5 py-4">Booking ID</th>
                                <th className="px-4 py-4">Event Name</th>
                                <th className="px-4 py-4">Tickets</th>
                                <th className="px-4 py-4">Total Amount</th>
                                <th className="px-4 py-4">Event Date</th>
                                <th className="px-4 py-4">Booking Date</th>
                                <th className="px-4 py-4">Status</th>
                                <th className="px-5 py-4 text-right">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100 text-sm">

                            {filteredBookings.map((booking) => {
                                const bookingStatus = getStatus(booking);

                                return (
                                    <tr
                                        key={booking._id}
                                        className="hover:bg-slate-50 transition"
                                    >
                                        <td className="px-5 py-4 font-mono text-xs font-semibold text-slate-600">
                                            {getBookingId(booking)}
                                        </td>

                                        <td className="px-4 py-4 font-semibold">
                                            {getEventName(booking)}
                                        </td>

                                        <td className="px-4 py-4">
                                            {getTicketCount(booking)}
                                        </td>

                                        <td className="px-4 py-4 font-semibold">
                                            {formatCurrency(getTotalPrice(booking))}
                                        </td>

                                        <td className="px-4 py-4 text-slate-500">
                                            {formatDate(getEventDate(booking))}
                                        </td>

                                        <td className="px-4 py-4 text-slate-500">
                                            {formatDate(getBookingDate(booking))}
                                        </td>

                                        <td className="px-4 py-4">
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[bookingStatus] ||
                                                    "bg-slate-100 text-slate-600"
                                                    }`}
                                            >
                                                {getStatusLabel(bookingStatus)}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex items-center justify-end gap-3">

                                                <button
                                                    onClick={() => setViewBooking(booking)}
                                                    title="View booking"
                                                    className="text-slate-600 hover:text-indigo-600"
                                                >
                                                    <Eye size={18} />
                                                </button>

                                                {bookingStatus !== "cancelled" &&
                                                    bookingStatus !== "completed" && (
                                                        <button
                                                            onClick={() => setCancelTarget(booking)}
                                                            title="Cancel booking"
                                                            className="text-red-600 hover:text-red-700"
                                                        >
                                                            <Ban size={18} />
                                                        </button>
                                                    )}

                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}

                            {filteredBookings.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="8"
                                        className="text-center py-12 text-slate-500"
                                    >
                                        No bookings found.
                                    </td>
                                </tr>
                            )}

                        </tbody>
                    </table>
                </div>
            </section>

            {/* View Booking Modal */}
            {viewBooking && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden">

                        <div className="p-5 border-b border-slate-200 flex justify-between items-center">
                            <div>
                                <h2 className="text-xl font-bold">
                                    Booking Details
                                </h2>

                                <p className="text-xs text-slate-500 mt-1">
                                    {getBookingId(viewBooking)}
                                </p>
                            </div>

                            <button onClick={() => setViewBooking(null)}>
                                <X size={22} className="text-slate-500" />
                            </button>
                        </div>

                        <div className="p-5 space-y-5">

                            <div>
                                <p className="text-xs text-slate-500">
                                    Event Name
                                </p>

                                <h3 className="text-lg font-bold mt-1">
                                    {getEventName(viewBooking)}
                                </h3>
                            </div>

                            <div className="grid grid-cols-2 gap-4">

                                <div>
                                    <p className="text-xs text-slate-500">
                                        Booking ID
                                    </p>

                                    <p className="font-semibold text-sm mt-1">
                                        {getBookingId(viewBooking)}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-slate-500">
                                        Booking Status
                                    </p>

                                    <p className="font-semibold text-sm mt-1 capitalize">
                                        {getStatus(viewBooking)}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-slate-500">
                                        Number of Tickets
                                    </p>

                                    <p className="font-semibold text-sm mt-1">
                                        {getTicketCount(viewBooking)}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-slate-500">
                                        Total Amount
                                    </p>

                                    <p className="font-semibold text-sm mt-1">
                                        {formatCurrency(getTotalPrice(viewBooking))}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-slate-500">
                                        Event Date
                                    </p>

                                    <p className="font-semibold text-sm mt-1">
                                        {formatDate(getEventDate(viewBooking))}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-slate-500">
                                        Booking Date
                                    </p>

                                    <p className="font-semibold text-sm mt-1">
                                        {formatDate(getBookingDate(viewBooking))}
                                    </p>
                                </div>

                            </div>

                            {viewBooking.event?.venue && (
                                <div>
                                    <p className="text-xs text-slate-500">
                                        Venue
                                    </p>

                                    <p className="font-semibold text-sm mt-1">
                                        {viewBooking.event.venue}
                                    </p>
                                </div>
                            )}

                        </div>

                        <div className="p-5 bg-slate-50 border-t border-slate-200 flex justify-end">
                            <button
                                onClick={() => setViewBooking(null)}
                                className="px-5 py-2.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-sm font-semibold"
                            >
                                Close
                            </button>
                        </div>

                    </div>
                </div>
            )}

            {/* Cancel Confirmation Modal */}
            {cancelTarget && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">

                        <div className="p-6">

                            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-4">
                                <AlertCircle size={23} />
                            </div>

                            <h2 className="text-xl font-bold mb-2">
                                Cancel Booking?
                            </h2>

                            <p className="text-sm text-slate-500">
                                Are you sure you want to cancel the booking for{" "}
                                <strong>{getEventName(cancelTarget)}</strong>?
                                This action may not be reversible.
                            </p>

                        </div>

                        <div className="flex justify-end gap-3 bg-slate-50 border-t p-5">

                            <button
                                onClick={() => setCancelTarget(null)}
                                disabled={cancelling}
                                className="px-5 py-2 rounded-lg border border-slate-300 hover:bg-slate-100 text-sm font-semibold disabled:opacity-60"
                            >
                                Keep Booking
                            </button>

                            <button
                                onClick={handleCancelBooking}
                                disabled={cancelling}
                                className="flex items-center gap-2 px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold disabled:opacity-60"
                            >
                                {cancelling && (
                                    <LoaderCircle
                                        size={16}
                                        className="animate-spin"
                                    />
                                )}

                                Cancel Booking
                            </button>

                        </div>

                    </div>
                </div>
            )}

        </div>
    );
};

export default Booking;
