
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    CalendarDays,
    Ticket,
    Users,
    IndianRupee,
    MapPin,
    Clock,
    Search,
    LoaderCircle,
    RefreshCw,
} from "lucide-react";

import {
    getAdminEvents,
    getAdminUpcomingEvents,
    getAllAdminBookings,
} from "../../../services/adminService.js";

const AdminDashboard = () => {
    const [search, setSearch] = useState("");

    const [events, setEvents] = useState([]);
    const [upcomingEvents, setUpcomingEvents] = useState([]);
    const [bookings, setBookings] = useState([]);

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");

    // Fetch dashboard data
    const fetchDashboardData = async (showLoader = false) => {
        try {
            if (showLoader) {
                setLoading(true);
            } else {
                setRefreshing(true);
            }

            setError("");

            const [eventResponse, upcomingResponse, bookingResponse] =
                await Promise.all([
                    getAdminEvents(),
                    getAdminUpcomingEvents(),
                    getAllAdminBookings(),
                ]);

            setEvents(eventResponse.data.data || []);
            setUpcomingEvents(upcomingResponse.data.data || []);
            setBookings(bookingResponse.data.data || []);

        } catch (err) {
            console.error("Dashboard error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load dashboard data."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchDashboardData(true);

        const interval = setInterval(() => {
            fetchDashboardData(false);
        }, 30000);

        return () => clearInterval(interval);
    }, []);

    // Currency formatter
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(amount || 0);
    };

    // Date formatter
    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    // Confirmed bookings
    const confirmedBookings = useMemo(() => {
        return bookings.filter(
            (booking) =>
                booking.status?.toLowerCase() === "confirmed"
        );
    }, [bookings]);

    // Dashboard statistics
    const stats = useMemo(() => {
        const totalRevenue = confirmedBookings.reduce(
            (total, booking) =>
                total + Number(booking.totalPrice || 0),
            0
        );

        const customers = new Set(
            bookings
                .map((booking) => booking.user?._id)
                .filter(Boolean)
                .map(String)
        );

        return [
            {
                title: "Total Events",
                value: events.length,
                icon: CalendarDays,
                color: "bg-indigo-100 text-indigo-700",
            },
            {
                title: "Total Bookings",
                value: bookings.length,
                icon: Ticket,
                color: "bg-orange-100 text-orange-600",
            },
            {
                title: "Total Revenue",
                value: formatCurrency(totalRevenue),
                icon: IndianRupee,
                color: "bg-green-100 text-green-700",
            },
            {
                title: "Total Customers",
                value: customers.size,
                icon: Users,
                color: "bg-blue-100 text-blue-700",
            },
        ];
    }, [events, bookings, confirmedBookings]);

    // Booking status styles
    const statusStyle = {
        confirmed: "bg-green-100 text-green-700",
        cancelled: "bg-red-100 text-red-700",
    };

    // Search bookings
    const filteredBookings = useMemo(() => {
        return bookings.filter((booking) => {
            const searchText = `
                ${booking._id}
                ${booking.user?.name || ""}
                ${booking.user?.email || ""}
                ${booking.event?.name || ""}
                ${booking.status || ""}
            `.toLowerCase();

            return searchText.includes(search.toLowerCase());
        });
    }, [bookings, search]);

    // Last six months booking analytics
    const monthlyBookings = useMemo(() => {
        const months = [];

        for (let i = 5; i >= 0; i--) {
            const date = new Date();
            date.setDate(1);
            date.setMonth(date.getMonth() - i);

            months.push({
                month: date.toLocaleString("en-IN", {
                    month: "short",
                }),
                year: date.getFullYear(),
                count: 0,
                revenue: 0,
            });
        }

        confirmedBookings.forEach((booking) => {
            const bookingDate = new Date(
                booking.bookedAt || booking.createdAt
            );

            if (Number.isNaN(bookingDate.getTime())) return;

            const month = months.find(
                (item) =>
                    item.month ===
                    bookingDate.toLocaleString("en-IN", {
                        month: "short",
                    }) &&
                    item.year === bookingDate.getFullYear()
            );

            if (month) {
                month.count += 1;
                month.revenue += Number(booking.totalPrice || 0);
            }
        });

        return months;
    }, [confirmedBookings]);

    // Event category distribution
    const categories = useMemo(() => {
        const categoryList = [
            { name: "Concert", color: "bg-orange-500", count: 0 },
            { name: "Conference", color: "bg-indigo-900", count: 0 },
            { name: "Sports", color: "bg-slate-700", count: 0 },
            { name: "Theatre", color: "bg-slate-400", count: 0 },
        ];

        events.forEach((event) => {
            const category = categoryList.find(
                (item) =>
                    item.name.toLowerCase() ===
                    event.category?.toLowerCase()
            );

            if (category) category.count++;
        });

        const total = events.length;

        return categoryList.map((item) => ({
            ...item,
            percentage:
                total > 0
                    ? Math.round((item.count / total) * 100)
                    : 0,
        }));
    }, [events]);

    const maxBookings = Math.max(
        ...monthlyBookings.map((item) => item.count),
        1
    );

    const maxRevenue = Math.max(
        ...monthlyBookings.map((item) => item.revenue),
        1
    );

    // Loading screen
    if (loading) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
                <LoaderCircle
                    className="animate-spin text-orange-500"
                    size={40}
                />
                <p className="text-slate-500 text-sm">
                    Loading dashboard...
                </p>
            </div>
        );
    }

    // Error screen
    if (error && events.length === 0 && bookings.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
                <p className="text-red-600 font-medium text-center">
                    {error}
                </p>

                <button
                    onClick={() => fetchDashboardData(true)}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg"
                >
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-8 text-slate-800">

            {/* Dashboard Heading */}
            <section className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <p className="text-sm text-slate-500">
                        Welcome to Evently
                    </p>

                    <h1 className="text-2xl md:text-3xl font-bold mt-1">
                        Dashboard Overview
                    </h1>

                    <p className="text-sm text-slate-500 mt-2">
                        Monitor your events, bookings, and revenue.
                    </p>
                </div>

                <button
                    onClick={() => fetchDashboardData(false)}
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

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                    {error}
                </div>
            )}

            {/* Mobile Search */}
            <div className="relative md:hidden">
                <Search
                    size={17}
                    className="absolute left-3 top-3 text-slate-400"
                />

                <input
                    type="search"
                    placeholder="Search bookings..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-400"
                />
            </div>

            {/* Statistics */}
            <section className="grid grid-cols-2 xl:grid-cols-4 gap-3 md:gap-5">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <article
                            key={stat.title}
                            className="bg-white rounded-xl border border-slate-200 p-4 md:p-6 shadow-sm"
                        >
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-xs md:text-sm text-slate-500 font-medium">
                                    {stat.title}
                                </span>

                                <span className={`w-9 h-9 rounded-lg flex items-center justify-center ${stat.color}`}>
                                    <Icon size={19} />
                                </span>
                            </div>

                            <h2 className="text-xl md:text-3xl font-bold mt-3 tracking-tight">
                                {stat.value}
                            </h2>

                            <p className="text-xs text-slate-400 mt-2">
                                Current database totals
                            </p>
                        </article>
                    );
                })}
            </section>

            {/* Analytics */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">

                {/* Revenue Chart */}
                <article className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                    <div className="mb-5">
                        <h2 className="font-bold text-lg">
                            Revenue Overview
                        </h2>

                        <p className="text-xs text-slate-500 mt-1">
                            Confirmed ticket revenue - Last 6 months
                        </p>
                    </div>

                    <div className="flex items-end justify-between h-44 gap-3 border-b border-slate-200 pb-2">
                        {monthlyBookings.map((item) => (
                            <div
                                key={`${item.month}-${item.year}`}
                                className="flex-1 h-full flex flex-col justify-end items-center gap-2"
                                title={formatCurrency(item.revenue)}
                            >
                                <div
                                    className="w-full max-w-10 bg-orange-500 rounded-t-md transition-all hover:bg-orange-600"
                                    style={{
                                        height: `${Math.max(
                                            (item.revenue / maxRevenue) * 100,
                                            item.revenue > 0 ? 5 : 0
                                        )}%`,
                                    }}
                                />

                                <span className="text-xs text-slate-500">
                                    {item.month}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-4">
                        <p className="text-xs text-slate-500">
                            Total confirmed revenue
                        </p>

                        <p className="text-xl font-bold mt-1">
                            {stats[2].value}
                        </p>
                    </div>
                </article>

                {/* Booking Analytics */}
                <article className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                    <h2 className="font-bold text-lg">
                        Booking Analytics
                    </h2>

                    <p className="text-xs text-slate-500 mt-1 mb-5">
                        Monthly confirmed bookings
                    </p>

                    <div className="flex items-end justify-between h-44 gap-3 border-b border-slate-200 pb-2">
                        {monthlyBookings.map((item) => (
                            <div
                                key={`${item.month}-${item.year}`}
                                className="flex-1 h-full flex flex-col justify-end items-center gap-2"
                                title={`${item.count} bookings`}
                            >
                                <div
                                    className="w-full max-w-8 bg-[#252C42] rounded-t-md transition-all hover:bg-orange-500"
                                    style={{
                                        height: `${Math.max(
                                            (item.count / maxBookings) * 100,
                                            item.count > 0 ? 5 : 0
                                        )}%`,
                                    }}
                                />

                                <span className="text-xs text-slate-500">
                                    {item.month}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-4">
                        <p className="text-xs text-slate-500">
                            Total confirmed bookings
                        </p>

                        <p className="text-xl font-bold mt-1">
                            {confirmedBookings.length}
                        </p>
                    </div>
                </article>

                {/* Event Categories */}
                <article className="lg:col-span-3 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                    <h2 className="font-bold text-lg">
                        Event Categories
                    </h2>

                    <p className="text-xs text-slate-500 mt-1 mb-5">
                        Events by category
                    </p>

                    <div className="space-y-4">
                        {categories.map((category) => (
                            <div key={category.name}>
                                <div className="flex justify-between text-xs mb-2">
                                    <span className="text-slate-600">
                                        {category.name}
                                    </span>

                                    <span className="font-semibold">
                                        {category.percentage}%
                                    </span>
                                </div>

                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full ${category.color}`}
                                        style={{
                                            width: `${category.percentage}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <p className="text-xs text-slate-400 mt-5">
                        Total: {events.length} events
                    </p>
                </article>
            </section>

            {/* Recent Bookings */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

                <div className="p-5 border-b border-slate-200 flex flex-wrap justify-between items-center gap-3">
                    <div>
                        <h2 className="font-bold text-lg">
                            Recent Bookings
                        </h2>

                        <p className="text-xs text-slate-500 mt-1">
                            Latest customer ticket reservations
                        </p>
                    </div>

                    <Link
                        to="/admin/bookings"
                        className="text-sm font-semibold text-orange-600 hover:underline"
                    >
                        View All Bookings →
                    </Link>
                </div>

                {/* Desktop Search */}
                <div className="hidden md:block px-5 pt-4">
                    <div className="relative max-w-sm">
                        <Search
                            size={17}
                            className="absolute left-3 top-2.5 text-slate-400"
                        />

                        <input
                            type="search"
                            placeholder="Search bookings..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-400"
                        />
                    </div>
                </div>

                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto mt-3">
                    <table className="w-full text-left whitespace-nowrap">
                        <thead className="bg-slate-50 text-xs text-slate-600">
                            <tr>
                                {[
                                    "Booking ID",
                                    "Customer",
                                    "Event",
                                    "Tickets",
                                    "Total Amount",
                                    "Booking Date",
                                    "Status",
                                    "Actions",
                                ].map((heading) => (
                                    <th
                                        key={heading}
                                        className="px-5 py-4 font-semibold"
                                    >
                                        {heading}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100 text-sm">
                            {filteredBookings.slice(0, 5).map((booking) => (
                                <tr
                                    key={booking._id}
                                    className="hover:bg-slate-50 transition"
                                >
                                    <td className="px-5 py-4 font-mono text-slate-600">
                                        {booking._id?.slice(-8).toUpperCase()}
                                    </td>

                                    <td className="px-5 py-4">
                                        <p className="font-medium">
                                            {booking.user?.name || "Unknown"}
                                        </p>

                                        <p className="text-xs text-slate-400">
                                            {booking.user?.email}
                                        </p>
                                    </td>

                                    <td className="px-5 py-4">
                                        {booking.event?.name || "Event unavailable"}
                                    </td>

                                    <td className="px-5 py-4">
                                        {booking.tickets}
                                    </td>

                                    <td className="px-5 py-4 font-semibold">
                                        {formatCurrency(booking.totalPrice)}
                                    </td>

                                    <td className="px-5 py-4 text-slate-500">
                                        {formatDate(booking.bookedAt || booking.createdAt)}
                                    </td>

                                    <td className="px-5 py-4">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyle[booking.status?.toLowerCase()] ||
                                                "bg-slate-100 text-slate-600"
                                                }`}
                                        >
                                            {booking.status || "Unknown"}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <Link
                                            to="/admin/bookings"
                                            className="text-orange-600 font-semibold hover:underline"
                                        >
                                            Details
                                        </Link>
                                    </td>
                                </tr>
                            ))}

                            {filteredBookings.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="8"
                                        className="text-center py-8 text-slate-500"
                                    >
                                        No bookings found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Mobile Booking Cards */}
                <div className="md:hidden p-4 space-y-3">
                    {filteredBookings.slice(0, 5).map((booking) => (
                        <article
                            key={booking._id}
                            className="border border-slate-200 rounded-lg p-4 space-y-2"
                        >
                            <div className="flex justify-between items-center">
                                <span className="font-mono text-xs text-slate-500">
                                    #{booking._id?.slice(-8).toUpperCase()}
                                </span>

                                <span
                                    className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyle[booking.status?.toLowerCase()] ||
                                        "bg-slate-100 text-slate-600"
                                        }`}
                                >
                                    {booking.status || "Unknown"}
                                </span>
                            </div>

                            <h3 className="font-semibold text-sm">
                                {booking.event?.name || "Event unavailable"}
                            </h3>

                            <p className="text-xs text-slate-500">
                                {booking.user?.name || "Unknown"} •{" "}
                                {booking.tickets} tickets
                            </p>

                            <div className="flex justify-between items-center pt-2 border-t border-slate-100">
                                <span className="font-bold">
                                    {formatCurrency(booking.totalPrice)}
                                </span>

                                <Link
                                    to="/admin/bookings"
                                    className="text-orange-600 text-xs font-semibold"
                                >
                                    View Details →
                                </Link>
                            </div>
                        </article>
                    ))}

                    {filteredBookings.length === 0 && (
                        <p className="text-center text-sm text-slate-500 py-5">
                            No bookings found.
                        </p>
                    )}
                </div>
            </section>

            {/* Upcoming Events */}
            <section className="space-y-4">

                <div className="flex justify-between items-center gap-3">
                    <h2 className="font-bold text-lg md:text-xl">
                        Upcoming Events
                    </h2>

                    <Link
                        to="/admin/events"
                        className="text-orange-600 text-sm font-semibold hover:underline"
                    >
                        Manage All Events →
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                    {upcomingEvents.slice(0, 3).map((event) => (
                        <article
                            key={event._id}
                            className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col"
                        >
                            <div className="h-40 bg-gradient-to-br from-indigo-900 to-orange-500 flex items-center justify-center">
                                <Ticket
                                    size={55}
                                    className="text-white opacity-80"
                                />
                            </div>

                            <div className="p-4 flex-1 flex flex-col">
                                <span className="text-xs text-orange-600 font-semibold uppercase">
                                    {event.category}
                                </span>

                                <h3 className="font-bold text-base mt-2">
                                    {event.name}
                                </h3>

                                <p className="text-xs text-slate-500 mt-3 flex items-center gap-2">
                                    <Clock size={14} />
                                    {formatDate(event.date)}
                                </p>

                                <p className="text-xs text-slate-500 mt-2 flex items-center gap-2">
                                    <MapPin size={14} />
                                    {event.venue}
                                </p>

                                <div className="flex justify-between items-center gap-2 mt-4 pt-3 border-t border-slate-100">
                                    <span className="font-bold text-lg">
                                        {formatCurrency(event.ticketPrice)}
                                    </span>

                                    <span
                                        className={`text-xs font-semibold ${event.availableSeats === 0
                                            ? "text-red-600"
                                            : "text-green-600"
                                            }`}
                                    >
                                        {event.availableSeats} seats left
                                    </span>
                                </div>

                                <Link
                                    to="/admin/events"
                                    className="mt-3 text-sm font-semibold text-orange-600 hover:underline"
                                >
                                    View Details →
                                </Link>
                            </div>
                        </article>
                    ))}

                    {upcomingEvents.length === 0 && (
                        <p className="text-sm text-slate-500 col-span-full bg-white p-6 rounded-xl border">
                            No upcoming events available.
                        </p>
                    )}
                </div>
            </section>
        </div>
    );
};

export default AdminDashboard;
