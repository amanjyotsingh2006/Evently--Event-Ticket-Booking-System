import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    Search,
    MapPin,
    CalendarDays,
    Ticket,
    SlidersHorizontal,
    RotateCcw,
    CalendarX,
} from "lucide-react";

import { getUpcomingEvents } from "../../../services/eventService.js";

const categories = [
    "All",
    "Concert",
    "Conference",
    "Sports",
    "Theatre",
    "Workshop",
    "Technology",
];

const categoryImages = {
    concert:
        "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900",
    conference:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900",
    sports:
        "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900",
    theatre:
        "https://images.unsplash.com/photo-1503095396549-807759245b35?w=900",
    workshop:
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900",
    technology:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
};

const getCategory = (category) => {
    if (!category) return "";
    return category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();
};

const getEventStatus = (event) => {
    const seats = Number(event.availableSeats ?? 0);
    const eventDate = new Date(event.date);

    if (seats <= 0) return "Sold Out";
    if (!Number.isNaN(eventDate.getTime()) && eventDate < new Date()) {
        return "Event Started";
    }

    return "Available";
};

const formatDate = (date) => {
    if (!date) return "Date not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "Date not available";
    }

    return parsedDate.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
    });
};

const formatPrice = (price) => {
    return `$${Number(price || 0).toFixed(2)}`;
};

function Home() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Search filters
    const [searchName, setSearchName] = useState("");
    const [searchCategory, setSearchCategory] = useState("All");
    const [searchVenue, setSearchVenue] = useState("All");

    // Advanced filters
    const [dateFrom, setDateFrom] = useState("");
    const [dateTo, setDateTo] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [showFilters, setShowFilters] = useState(true);

    // Fetch events from backend
    useEffect(() => {
        const fetchEvents = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getUpcomingEvents();

                setEvents(response.data || []);
            } catch (err) {
                console.error("Fetch Events Error:", err.response?.data || err);

                setError(
                    err.response?.data?.message ||
                    "Unable to load events. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    // Get unique venues from backend events
    const venues = useMemo(() => {
        return [
            ...new Set(events.map((event) => event.venue).filter(Boolean)),
        ];
    }, [events]);

    // Filter events
    const filteredEvents = useMemo(() => {
        return events.filter((event) => {
            const name = (event.name || "").toLowerCase();
            const venue = event.venue || "";
            const category = getCategory(event.category);
            const price = Number(event.ticketPrice || 0);

            const eventDate = event.date
                ? new Date(event.date).toISOString().slice(0, 10)
                : "";

            const matchesName = name.includes(searchName.trim().toLowerCase());

            const matchesCategory =
                searchCategory === "All" || category === searchCategory;

            const matchesVenue =
                searchVenue === "All" || venue === searchVenue;

            const matchesFromDate = !dateFrom || eventDate >= dateFrom;
            const matchesToDate = !dateTo || eventDate <= dateTo;

            const matchesMinPrice =
                minPrice === "" || price >= Number(minPrice);

            const matchesMaxPrice =
                maxPrice === "" || price <= Number(maxPrice);

            return (
                matchesName &&
                matchesCategory &&
                matchesVenue &&
                matchesFromDate &&
                matchesToDate &&
                matchesMinPrice &&
                matchesMaxPrice
            );
        });
    }, [
        events,
        searchName,
        searchCategory,
        searchVenue,
        dateFrom,
        dateTo,
        minPrice,
        maxPrice,
    ]);

    const resetFilters = () => {
        setSearchName("");
        setSearchCategory("All");
        setSearchVenue("All");
        setDateFrom("");
        setDateTo("");
        setMinPrice("");
        setMaxPrice("");
    };

    const handleSearch = (e) => {
        e.preventDefault();

        document.getElementById("upcoming-events")?.scrollIntoView({
            behavior: "smooth",
        });
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B]">

            {/* ================= HERO SECTION ================= */}

            <section className="relative overflow-hidden bg-[#171C2F] text-white">
                <img
                    src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1800"
                    alt="Concert audience at an outdoor event"
                    className="absolute inset-0 h-full w-full object-cover opacity-35"
                />

                <div className="absolute inset-0 bg-[#171C2F]/75" />

                <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 py-16 text-center md:py-20">

                    <div className="flex max-w-2xl flex-col gap-4">
                        <h1 className="text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                            Discover Events. Create Memories.
                        </h1>

                        <p className="text-sm leading-7 text-[#DDE1FC] md:text-base">
                            Explore concerts, tech conferences, live theatre, sports,
                            and hands-on workshops across top venues—with instant
                            seat reservation.
                        </p>
                    </div>

                    {/* Search Form */}

                    <form
                        onSubmit={handleSearch}
                        className="grid w-full max-w-5xl grid-cols-1 items-center gap-3 rounded-xl bg-white p-3 text-[#1E293B] shadow-xl md:grid-cols-12"
                    >
                        <div className="relative md:col-span-5">
                            <Search
                                size={19}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]"
                            />

                            <input
                                type="search"
                                placeholder="Search by event name..."
                                value={searchName}
                                onChange={(e) => setSearchName(e.target.value)}
                                className="w-full rounded-lg border-0 bg-[#F1F5F9] py-3 pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-[#171C2F]"
                            />
                        </div>

                        <div className="relative md:col-span-3">
                            <select
                                value={searchCategory}
                                onChange={(e) => setSearchCategory(e.target.value)}
                                className="w-full rounded-lg border-0 bg-[#F1F5F9] px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-[#171C2F]"
                            >
                                {categories.map((category) => (
                                    <option key={category} value={category}>
                                        {category === "All" ? "All Categories" : category}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="relative md:col-span-2">
                            <select
                                value={searchVenue}
                                onChange={(e) => setSearchVenue(e.target.value)}
                                className="w-full rounded-lg border-0 bg-[#F1F5F9] px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-[#171C2F]"
                            >
                                <option value="All">All Venues</option>

                                {venues.map((venue) => (
                                    <option key={venue} value={venue}>
                                        {venue}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="md:col-span-2">
                            <button
                                type="submit"
                                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#F97316] px-4 py-3 text-sm font-semibold text-[#171C2F] transition hover:bg-[#EC6A06]"
                            >
                                <Search size={17} />
                                Search
                            </button>
                        </div>
                    </form>
                </div>
            </section>

            {/* ================= FILTER SECTION ================= */}

            <section className="mx-auto max-w-7xl px-6 pb-4 pt-8">

                <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">

                    {/* Category Pills */}

                    <div className="flex flex-wrap items-center gap-2">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSearchCategory(category)}
                                className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${searchCategory === category
                                        ? "border-[#171C2F] bg-[#171C2F] text-white"
                                        : "border-[#E2E8F0] bg-white text-[#1E293B] hover:bg-[#F1F5F9]"
                                    }`}
                            >
                                {category === "All" ? "All Events" : category}
                            </button>
                        ))}
                    </div>

                    {/* Filter Toggle */}

                    <button
                        type="button"
                        onClick={() => setShowFilters((prev) => !prev)}
                        aria-expanded={showFilters}
                        className="flex items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold transition hover:bg-[#F1F5F9]"
                    >
                        <SlidersHorizontal size={18} />
                        Filters
                    </button>
                </div>

                {/* Advanced Filters */}

                {showFilters && (
                    <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-5">

                        <label className="flex flex-col gap-2">
                            <span className="text-xs font-semibold">From Date</span>

                            <input
                                type="date"
                                value={dateFrom}
                                onChange={(e) => setDateFrom(e.target.value)}
                                className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2.5 text-sm outline-none focus:border-[#171C2F]"
                            />
                        </label>

                        <label className="flex flex-col gap-2">
                            <span className="text-xs font-semibold">To Date</span>

                            <input
                                type="date"
                                value={dateTo}
                                onChange={(e) => setDateTo(e.target.value)}
                                className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2.5 text-sm outline-none focus:border-[#171C2F]"
                            />
                        </label>

                        <label className="flex flex-col gap-2">
                            <span className="text-xs font-semibold">Min Price ($)</span>

                            <input
                                type="number"
                                min="0"
                                placeholder="0"
                                value={minPrice}
                                onChange={(e) => setMinPrice(e.target.value)}
                                className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2.5 text-sm outline-none focus:border-[#171C2F]"
                            />
                        </label>

                        <label className="flex flex-col gap-2">
                            <span className="text-xs font-semibold">Max Price ($)</span>

                            <input
                                type="number"
                                min="0"
                                placeholder="300"
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(e.target.value)}
                                className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2.5 text-sm outline-none focus:border-[#171C2F]"
                            />
                        </label>

                        <div className="flex items-end">
                            <button
                                onClick={resetFilters}
                                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#F1F5F9] px-4 py-2.5 text-sm font-semibold transition hover:bg-[#E2E8F0]"
                            >
                                <RotateCcw size={16} />
                                Reset Filters
                            </button>
                        </div>
                    </div>
                )}
            </section>

            {/* ================= UPCOMING EVENTS ================= */}

            <section
                id="upcoming-events"
                className="mx-auto max-w-7xl px-6 py-8 pb-16"
            >
                <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                            Upcoming Events
                        </h2>

                        <p className="mt-1 text-sm text-[#64748B]">
                            Curated live experiences ready for instant booking.
                        </p>
                    </div>

                    <span className="text-sm font-semibold text-[#64748B]">
                        Showing {filteredEvents.length}{" "}
                        {filteredEvents.length === 1 ? "event" : "events"}
                    </span>
                </div>

                {/* Loading */}

                {loading && (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="h-96 animate-pulse rounded-xl bg-[#E2E8F0]"
                            />
                        ))}
                    </div>
                )}

                {/* Error */}

                {!loading && error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
                        <p className="font-semibold text-red-700">{error}</p>

                        <button
                            onClick={() => window.location.reload()}
                            className="mt-4 rounded-lg bg-[#171C2F] px-5 py-2 text-sm font-semibold text-white"
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {/* Event Cards */}

                {!loading && !error && filteredEvents.length > 0 && (
                    <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">

                        {filteredEvents.map((event) => {
                            const status = getEventStatus(event);
                            const category = (event.category || "").toLowerCase();

                            const image =
                                event.image ||
                                categoryImages[category] ||
                                categoryImages.conference;

                            const seats = Number(event.availableSeats || 0);

                            return (
                                <article
                                    key={event._id}
                                    className="flex h-full flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                                >
                                    {/* Event Image */}

                                    <div className="relative aspect-[16/10] overflow-hidden bg-[#F1F5F9]">
                                        <img
                                            src={image}
                                            alt={event.name}
                                            className="h-full w-full object-cover"
                                        />

                                        <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#1E293B] shadow">
                                            {getCategory(event.category)}
                                        </span>

                                        <span
                                            className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${status === "Available"
                                                    ? "bg-green-100 text-green-800"
                                                    : status === "Sold Out"
                                                        ? "bg-red-100 text-red-800"
                                                        : "bg-amber-100 text-amber-800"
                                                }`}
                                        >
                                            {status}
                                        </span>
                                    </div>

                                    {/* Event Information */}

                                    <div className="flex flex-1 flex-col gap-4 p-5">

                                        <div>
                                            <h3 className="text-lg font-semibold text-[#1E293B]">
                                                {event.name}
                                            </h3>

                                            <p className="mt-2 flex items-center gap-2 text-sm text-[#64748B]">
                                                <CalendarDays size={16} />
                                                {formatDate(event.date)}
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-2 text-sm text-[#64748B]">
                                            <MapPin size={17} className="shrink-0" />
                                            <span>{event.venue || "Venue not available"}</span>
                                        </div>

                                        <div className="mt-auto flex items-center justify-between border-t border-[#E2E8F0] pt-4">
                                            <div>
                                                <span className="block text-xs text-[#64748B]">
                                                    Ticket Price
                                                </span>

                                                <span className="text-lg font-bold text-[#1E293B]">
                                                    {formatPrice(event.ticketPrice)}
                                                </span>
                                            </div>

                                            <div className="text-right">
                                                <span className="block text-xs text-[#64748B]">
                                                    Available Seats
                                                </span>

                                                <span
                                                    className={`text-xs font-semibold ${seats > 0 ? "text-green-700" : "text-red-600"
                                                        }`}
                                                >
                                                    {seats} seats left
                                                </span>
                                            </div>
                                        </div>

                                        {/* Card Actions */}

                                        <div className="grid grid-cols-2 gap-2 pt-2">
                                            <Link
                                                to={`/events/${event._id}`}
                                                className="flex items-center justify-center rounded-lg border border-[#CBD5E1] px-3 py-2.5 text-center text-sm font-semibold text-[#1E293B] transition hover:bg-[#F1F5F9]"
                                            >
                                                View Details
                                            </Link>

                                            {status === "Available" ? (
                                                <Link
                                                    to={`/events/${event._id}`}
                                                    className="flex items-center justify-center gap-1 rounded-lg bg-[#F97316] px-3 py-2.5 text-center text-sm font-semibold text-[#171C2F] transition hover:bg-[#EC6A06]"
                                                >
                                                    <Ticket size={16} />
                                                    Book Tickets
                                                </Link>
                                            ) : (
                                                <button
                                                    type="button"
                                                    disabled
                                                    className="cursor-not-allowed rounded-lg bg-[#E2E8F0] px-3 py-2.5 text-sm font-semibold text-[#64748B]"
                                                >
                                                    {status}
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}

                {/* Empty State */}

                {!loading && !error && filteredEvents.length === 0 && (
                    <div className="flex flex-col items-center gap-4 rounded-xl border border-[#E2E8F0] bg-white px-6 py-14 text-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F1F5F9] text-[#64748B]">
                            <CalendarX size={28} />
                        </div>

                        <div>
                            <h3 className="text-xl font-bold">
                                No events match your filters
                            </h3>

                            <p className="mt-2 max-w-md text-sm text-[#64748B]">
                                Try adjusting your category, venue, date range, or price
                                limits to see more upcoming events.
                            </p>
                        </div>

                        <button
                            onClick={resetFilters}
                            className="rounded-lg bg-[#171C2F] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#252C42]"
                        >
                            Clear All Filters
                        </button>
                    </div>
                )}
            </section>
        </div>
    );
}

export default Home;