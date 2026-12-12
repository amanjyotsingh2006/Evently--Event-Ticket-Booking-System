
import React, { useEffect, useMemo, useState } from "react";
import {
    Search,
    Plus,
    CalendarDays,
    MapPin,
    Ticket,
    Pencil,
    Trash2,
    Eye,
    X,
    LoaderCircle,
    RefreshCw,
    IndianRupee,
    Users,
} from "lucide-react";

import {
    getAllEvents,
    addEvent,
    updateEvent,
    deleteEvent,
} from "../../../services/eventService.js";

const initialForm = {
    eventCode: "",
    name: "",
    venue: "",
    category: "concert",
    date: "",
    ticketPrice: "",
    availableSeats: "",
};

const categories = [
    { value: "concert", label: "Concert" },
    { value: "conference", label: "Conference" },
    { value: "sports", label: "Sports" },
    { value: "theatre", label: "Theatre" },
];

const ManageEvents = () => {
    const [events, setEvents] = useState([]);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [eventDate, setEventDate] = useState("");

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [viewEvent, setViewEvent] = useState(null);
    const [editingEvent, setEditingEvent] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);

    const [formData, setFormData] = useState(initialForm);

    // Fetch all events
    const fetchEvents = async (showLoader = false) => {
        try {
            if (showLoader) {
                setLoading(true);
            } else {
                setRefreshing(true);
            }

            setError("");

            const response = await getAllEvents();

            console.log("All Events API Response:", response);

            if (!response?.success) {
                throw new Error(response?.message || "Failed to fetch events.");
            }

            setEvents(Array.isArray(response.data) ? response.data : []);

        } catch (err) {
            console.error(
                "Fetch events error:",
                err.response?.data || err.message
            );

            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to fetch events. Please try again."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchEvents(true);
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

    // Format category label
    const getCategoryLabel = (value) => {
        return categories.find((item) => item.value === value)?.label ||
            value ||
            "Other";
    };

    // Category badge styles
    const categoryStyles = {
        concert: "bg-orange-100 text-orange-700",
        conference: "bg-indigo-100 text-indigo-700",
        sports: "bg-blue-100 text-blue-700",
        theatre: "bg-purple-100 text-purple-700",
    };

    // Filter events
    const filteredEvents = useMemo(() => {
        return events.filter((event) => {
            const query = search.toLowerCase().trim();

            const matchesSearch =
                !query ||
                event.eventCode?.toLowerCase().includes(query) ||
                event.name?.toLowerCase().includes(query) ||
                event.venue?.toLowerCase().includes(query);

            const matchesCategory =
                category === "all" ||
                event.category === category;

            const matchesDate =
                !eventDate ||
                (
                    event.date &&
                    new Date(event.date).toISOString().slice(0, 10) === eventDate
                );

            return matchesSearch && matchesCategory && matchesDate;
        });
    }, [events, search, category, eventDate]);

    // Reset filters
    const resetFilters = () => {
        setSearch("");
        setCategory("all");
        setEventDate("");
    };

    // Open add event form
    const openAddForm = () => {
        setEditingEvent(null);
        setFormData(initialForm);
        setError("");
        setSuccess("");
        setShowForm(true);
    };

    // Open edit event form
    const openEditForm = (event) => {
        setEditingEvent(event);

        setFormData({
            eventCode: event.eventCode || "",
            name: event.name || "",
            venue: event.venue || "",
            category: event.category || "concert",
            date: event.date
                ? new Date(event.date).toISOString().slice(0, 10)
                : "",
            ticketPrice: event.ticketPrice ?? "",
            availableSeats: event.availableSeats ?? "",
        });

        setError("");
        setSuccess("");
        setShowForm(true);
    };

    // Handle form input
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // Submit add/edit form
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSubmitting(true);
            setError("");
            setSuccess("");

            const payload = {
                eventCode: formData.eventCode.trim().toUpperCase(),
                name: formData.name.trim(),
                venue: formData.venue.trim(),
                category: formData.category,
                date: formData.date,
                ticketPrice: Number(formData.ticketPrice),
                availableSeats: Number(formData.availableSeats),
            };

            if (
                !payload.eventCode ||
                !payload.name ||
                !payload.venue ||
                !payload.date ||
                formData.ticketPrice === "" ||
                formData.availableSeats === ""
            ) {
                setError("Please fill in all the required fields.");
                return;
            }

            if (
                payload.ticketPrice < 0 ||
                payload.availableSeats < 0 ||
                !Number.isInteger(payload.availableSeats)
            ) {
                setError(
                    "Enter a valid ticket price and a whole number of available seats."
                );
                return;
            }

            if (editingEvent) {
                await updateEvent(editingEvent._id, payload);
                setSuccess("Event updated successfully.");
            } else {
                await addEvent(payload);
                setSuccess("Event added successfully.");
            }

            setShowForm(false);
            setEditingEvent(null);
            setFormData(initialForm);

            await fetchEvents(false);

        } catch (err) {
            console.error("Save event error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to save event. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Delete event
    const handleDelete = async () => {
        if (!deleteTarget) return;

        try {
            setError("");
            setSuccess("");

            await deleteEvent(deleteTarget._id);

            setEvents((previous) =>
                previous.filter(
                    (event) => event._id !== deleteTarget._id
                )
            );

            setSuccess("Event deleted successfully.");
            setDeleteTarget(null);

        } catch (err) {
            console.error("Delete event error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to delete event. Please try again."
            );

            setDeleteTarget(null);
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
                    Loading events...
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
                        Manage your event listings
                    </p>

                    <h1 className="text-2xl md:text-3xl font-bold mt-1">
                        Manage Events
                    </h1>

                    <p className="text-sm text-slate-500 mt-2">
                        Add, view, update, and delete platform events.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={() => fetchEvents(false)}
                        disabled={refreshing}
                        className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 disabled:opacity-60"
                    >
                        <RefreshCw
                            size={16}
                            className={refreshing ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>

                    <button
                        onClick={openAddForm}
                        className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition"
                    >
                        <Plus size={18} />
                        Add Event
                    </button>
                </div>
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
                            Total Events
                        </p>

                        <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
                            <CalendarDays size={20} />
                        </span>
                    </div>

                    <h2 className="text-2xl font-bold mt-3">
                        {events.length}
                    </h2>
                </article>

                <article className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-500">
                            Concerts
                        </p>

                        <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                            <Ticket size={20} />
                        </span>
                    </div>

                    <h2 className="text-2xl font-bold mt-3">
                        {events.filter((event) => event.category === "concert").length}
                    </h2>
                </article>

                <article className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-500">
                            Conferences
                        </p>

                        <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                            <Users size={20} />
                        </span>
                    </div>

                    <h2 className="text-2xl font-bold mt-3">
                        {events.filter((event) => event.category === "conference").length}
                    </h2>
                </article>

                <article className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-500">
                            Available Seats
                        </p>

                        <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-green-100 text-green-700">
                            <Ticket size={20} />
                        </span>
                    </div>

                    <h2 className="text-2xl font-bold mt-3">
                        {events.reduce(
                            (total, event) =>
                                total + Number(event.availableSeats || 0),
                            0
                        )}
                    </h2>
                </article>
            </section>

            {/* Filters */}
            <section className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">

                    <div className="md:col-span-5">
                        <label className="block text-sm font-semibold mb-2">
                            Search Events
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
                                placeholder="Search by code, name, or venue..."
                                className="w-full rounded-lg border border-slate-300 pl-10 pr-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-400"
                            />
                        </div>
                    </div>

                    <div className="md:col-span-3">
                        <label className="block text-sm font-semibold mb-2">
                            Category
                        </label>

                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm bg-white outline-none focus:ring-2 focus:ring-orange-400"
                        >
                            <option value="all">All Categories</option>

                            {categories.map((item) => (
                                <option
                                    key={item.value}
                                    value={item.value}
                                >
                                    {item.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-sm font-semibold mb-2">
                            Event Date
                        </label>

                        <input
                            type="date"
                            value={eventDate}
                            onChange={(e) => setEventDate(e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-400"
                        />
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

            {/* Events Table */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

                <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="font-bold text-lg">
                            All Events
                        </h2>

                        <p className="text-xs text-slate-500 mt-1">
                            Events stored in your database
                        </p>
                    </div>

                    <span className="text-sm text-slate-500">
                        {filteredEvents.length} events found
                    </span>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left whitespace-nowrap min-w-[1000px]">

                        <thead className="bg-slate-50 text-xs uppercase text-slate-600">
                            <tr>
                                <th className="px-5 py-4">Event Code</th>
                                <th className="px-4 py-4">Event Name</th>
                                <th className="px-4 py-4">Category</th>
                                <th className="px-4 py-4">Venue</th>
                                <th className="px-4 py-4">Event Date</th>
                                <th className="px-4 py-4">Ticket Price</th>
                                <th className="px-4 py-4">Available Seats</th>
                                <th className="px-5 py-4 text-right">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100 text-sm">
                            {filteredEvents.map((event) => (
                                <tr
                                    key={event._id}
                                    className="hover:bg-slate-50 transition"
                                >
                                    <td className="px-5 py-4 font-mono text-xs font-semibold text-slate-600">
                                        {event.eventCode}
                                    </td>

                                    <td className="px-4 py-4 font-semibold">
                                        {event.name}
                                    </td>

                                    <td className="px-4 py-4">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryStyles[event.category] ||
                                                "bg-slate-100 text-slate-600"
                                                }`}
                                        >
                                            {getCategoryLabel(event.category)}
                                        </span>
                                    </td>

                                    <td className="px-4 py-4 text-slate-500">
                                        {event.venue}
                                    </td>

                                    <td className="px-4 py-4 text-slate-500">
                                        {formatDate(event.date)}
                                    </td>

                                    <td className="px-4 py-4 font-semibold">
                                        {formatCurrency(event.ticketPrice)}
                                    </td>

                                    <td className="px-4 py-4">
                                        <span
                                            className={`font-semibold ${Number(event.availableSeats) === 0
                                                ? "text-red-600"
                                                : "text-green-600"
                                                }`}
                                        >
                                            {event.availableSeats}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex items-center justify-end gap-3">
                                            <button
                                                onClick={() => setViewEvent(event)}
                                                title="View event"
                                                className="text-slate-600 hover:text-indigo-600"
                                            >
                                                <Eye size={18} />
                                            </button>

                                            <button
                                                onClick={() => openEditForm(event)}
                                                title="Edit event"
                                                className="text-orange-600 hover:text-orange-700"
                                            >
                                                <Pencil size={18} />
                                            </button>

                                            <button
                                                onClick={() => setDeleteTarget(event)}
                                                title="Delete event"
                                                className="text-red-600 hover:text-red-700"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {filteredEvents.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="8"
                                        className="text-center py-12 text-slate-500"
                                    >
                                        No events found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Add / Edit Event Modal */}
            {showForm && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">

                        <div className="sticky top-0 bg-white p-5 border-b border-slate-200 flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-bold">
                                    {editingEvent ? "Edit Event" : "Add New Event"}
                                </h2>

                                <p className="text-xs text-slate-500 mt-1">
                                    Enter the event information below.
                                </p>
                            </div>

                            <button
                                onClick={() => setShowForm(false)}
                                className="text-slate-500 hover:text-slate-800"
                            >
                                <X size={22} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-5 space-y-5">

                            {error && (
                                <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 text-sm">
                                    {error}
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                <div>
                                    <label className="block text-sm font-semibold mb-2">
                                        Event Code
                                    </label>

                                    <input
                                        type="text"
                                        name="eventCode"
                                        value={formData.eventCode}
                                        onChange={handleChange}
                                        placeholder="EVT-2026-001"
                                        required
                                        disabled={Boolean(editingEvent)}
                                        className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-400 disabled:bg-slate-100 disabled:text-slate-500"
                                    />

                                    {editingEvent && (
                                        <p className="text-xs text-slate-400 mt-1">
                                            Event code cannot be changed here.
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-2">
                                        Event Name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter event name"
                                        required
                                        className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-400"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-2">
                                        Category
                                    </label>

                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        required
                                        className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm bg-white outline-none focus:ring-2 focus:ring-orange-400"
                                    >
                                        {categories.map((item) => (
                                            <option
                                                key={item.value}
                                                value={item.value}
                                            >
                                                {item.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-2">
                                        Venue
                                    </label>

                                    <input
                                        type="text"
                                        name="venue"
                                        value={formData.venue}
                                        onChange={handleChange}
                                        placeholder="Enter event venue"
                                        required
                                        className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-400"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-2">
                                        Event Date
                                    </label>

                                    <input
                                        type="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleChange}
                                        required
                                        className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-400"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-2">
                                        Ticket Price (₹)
                                    </label>

                                    <input
                                        type="number"
                                        name="ticketPrice"
                                        value={formData.ticketPrice}
                                        onChange={handleChange}
                                        min="0"
                                        step="0.01"
                                        placeholder="Enter ticket price"
                                        required
                                        className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-400"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-2">
                                        Available Seats
                                    </label>

                                    <input
                                        type="number"
                                        name="availableSeats"
                                        value={formData.availableSeats}
                                        onChange={handleChange}
                                        min="0"
                                        step="1"
                                        placeholder="Enter available seats"
                                        required
                                        className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-400"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    disabled={submitting}
                                    className="px-5 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-sm font-semibold"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold disabled:opacity-60"
                                >
                                    {submitting && (
                                        <LoaderCircle size={16} className="animate-spin" />
                                    )}

                                    {editingEvent ? "Save Changes" : "Add Event"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* View Event Modal */}
            {viewEvent && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden">

                        <div className="p-5 border-b border-slate-200 flex justify-between items-center">
                            <h2 className="text-xl font-bold">
                                Event Details
                            </h2>

                            <button onClick={() => setViewEvent(null)}>
                                <X size={22} className="text-slate-500" />
                            </button>
                        </div>

                        <div className="p-5 space-y-4">
                            <div>
                                <p className="text-xs text-slate-500">
                                    Event Name
                                </p>

                                <h3 className="text-lg font-bold mt-1">
                                    {viewEvent.name}
                                </h3>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs text-slate-500">
                                        Event Code
                                    </p>

                                    <p className="font-semibold text-sm mt-1">
                                        {viewEvent.eventCode}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-slate-500">
                                        Category
                                    </p>

                                    <p className="font-semibold text-sm mt-1">
                                        {getCategoryLabel(viewEvent.category)}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-slate-500">
                                        Venue
                                    </p>

                                    <p className="font-semibold text-sm mt-1">
                                        {viewEvent.venue}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-slate-500">
                                        Event Date
                                    </p>

                                    <p className="font-semibold text-sm mt-1">
                                        {formatDate(viewEvent.date)}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-slate-500">
                                        Ticket Price
                                    </p>

                                    <p className="font-semibold text-sm mt-1">
                                        {formatCurrency(viewEvent.ticketPrice)}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-slate-500">
                                        Available Seats
                                    </p>

                                    <p className="font-semibold text-sm mt-1">
                                        {viewEvent.availableSeats}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="p-5 bg-slate-50 border-t border-slate-200 flex justify-end">
                            <button
                                onClick={() => setViewEvent(null)}
                                className="px-5 py-2.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-sm font-semibold"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deleteTarget && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">

                        <div className="p-6">
                            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-4">
                                <Trash2 size={23} />
                            </div>

                            <h2 className="text-xl font-bold mb-2">
                                Delete Event?
                            </h2>

                            <p className="text-sm text-slate-500">
                                Are you sure you want to delete{" "}
                                <strong>{deleteTarget.name}</strong>?
                                This action cannot be undone.
                            </p>
                        </div>

                        <div className="flex justify-end gap-3 bg-slate-50 border-t p-5">
                            <button
                                onClick={() => setDeleteTarget(null)}
                                className="px-5 py-2 rounded-lg border border-slate-300 hover:bg-slate-100 text-sm font-semibold"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleDelete}
                                className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold"
                            >
                                Delete Event
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default ManageEvents;
