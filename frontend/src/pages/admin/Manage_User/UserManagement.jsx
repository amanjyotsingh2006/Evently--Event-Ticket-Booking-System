
import React, { useEffect, useMemo, useState } from "react";
import {
    Search,
    Users,
    UserCheck,
    Ticket,
    Eye,
    X,
    LoaderCircle,
    RefreshCw,
    CalendarDays,
} from "lucide-react";

import { getAllUsers } from "../../../services/userService.js";

const ManageUsers = () => {
    const [users, setUsers] = useState([]);

    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [selectedUser, setSelectedUser] = useState(null);

    // Fetch all registered users
    const fetchUsers = async (showLoader = false) => {
        try {
            if (showLoader) {
                setLoading(true);
            } else {
                setRefreshing(true);
            }

            setError("");
            setSuccess("");

            const response = await getAllUsers();

            console.log("All Users API Response:", response);

            if (!response?.success) {
                throw new Error(
                    response?.message || "Failed to fetch users."
                );
            }

            setUsers(
                Array.isArray(response.data) ? response.data : []
            );

        } catch (err) {
            console.error(
                "Fetch users error:",
                err.response?.data || err.message
            );

            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to fetch users. Please try again."
            );

        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchUsers(true);
    }, []);

    // Format date
    const formatDate = (date) => {
        if (!date) return "N/A";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "N/A";
        }

        return parsedDate.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    // Generate user ID
    const getUserId = (user) => {
        return user?._id
            ? `USR-${user._id.slice(-6).toUpperCase()}`
            : "N/A";
    };

    // Get user name
    const getUserName = (user) => {
        return user?.name || "Unknown User";
    };

    // Get user email
    const getUserEmail = (user) => {
        return user?.email || "N/A";
    };

    // Get user role
    const getUserRole = (user) => {
        return user?.role || "user";
    };

    // Get total bookings
    const getBookingCount = (user) => {
        return Number(user?.bookings) || 0;
    };

    // Filter users
    const filteredUsers = useMemo(() => {
        return users.filter((user) => {
            const query = search.toLowerCase().trim();

            const userId = getUserId(user).toLowerCase();
            const name = getUserName(user).toLowerCase();
            const email = getUserEmail(user).toLowerCase();

            return (
                !query ||
                userId.includes(query) ||
                name.includes(query) ||
                email.includes(query)
            );
        });
    }, [users, search]);

    // Reset filters
    const resetFilters = () => {
        setSearch("");
    };

    // Calculate statistics
    const totalUsers = users.length;

    const usersWithBookings = users.filter(
        (user) => getBookingCount(user) > 0
    ).length;

    const totalBookings = users.reduce(
        (total, user) => total + getBookingCount(user),
        0
    );

    // Loading screen
    if (loading) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
                <LoaderCircle
                    size={40}
                    className="animate-spin text-orange-500"
                />

                <p className="text-sm text-slate-500">
                    Loading users...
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
                        Manage registered customers
                    </p>

                    <h1 className="text-2xl md:text-3xl font-bold mt-1">
                        Manage Users
                    </h1>

                    <p className="text-sm text-slate-500 mt-2">
                        View registered users and track their booking activity.
                    </p>
                </div>

                <button
                    onClick={() => fetchUsers(false)}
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
            <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">

                <article className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-500">
                            Total Registered Users
                        </p>

                        <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
                            <Users size={20} />
                        </span>
                    </div>

                    <h2 className="text-2xl font-bold mt-3">
                        {totalUsers.toLocaleString("en-IN")}
                    </h2>
                </article>

                <article className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-500">
                            Users With Bookings
                        </p>

                        <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-green-100 text-green-700">
                            <UserCheck size={20} />
                        </span>
                    </div>

                    <h2 className="text-2xl font-bold mt-3">
                        {usersWithBookings}
                    </h2>
                </article>

                <article className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-500">
                            Total Bookings
                        </p>

                        <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                            <Ticket size={20} />
                        </span>
                    </div>

                    <h2 className="text-2xl font-bold mt-3">
                        {totalBookings}
                    </h2>
                </article>

            </section>

            {/* Search Filters */}
            <section className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">

                    <div className="md:col-span-9">
                        <label className="block text-sm font-semibold mb-2">
                            Search Users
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
                                placeholder="Search by user ID, name, or email..."
                                className="w-full rounded-lg border border-slate-300 pl-10 pr-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-400"
                            />
                        </div>
                    </div>

                    <div className="md:col-span-3">
                        <button
                            onClick={resetFilters}
                            className="w-full bg-slate-100 hover:bg-slate-200 px-4 py-2.5 rounded-lg text-sm font-semibold transition"
                        >
                            Reset Filters
                        </button>
                    </div>

                </div>

            </section>

            {/* Users Table */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

                <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="font-bold text-lg">
                            All Registered Users
                        </h2>

                        <p className="text-xs text-slate-500 mt-1">
                            User information retrieved from your database
                        </p>
                    </div>

                    <span className="text-sm text-slate-500">
                        {filteredUsers.length} users found
                    </span>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left whitespace-nowrap min-w-[950px]">

                        <thead className="bg-slate-50 text-xs uppercase text-slate-600">
                            <tr>
                                <th className="px-5 py-4">User ID</th>
                                <th className="px-4 py-4">Name</th>
                                <th className="px-4 py-4">Email</th>
                                <th className="px-4 py-4">Registration Date</th>
                                <th className="px-4 py-4">Total Bookings</th>
                                <th className="px-4 py-4">Role</th>
                                <th className="px-5 py-4 text-right">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100 text-sm">

                            {filteredUsers.map((user) => (
                                <tr
                                    key={user._id}
                                    className="hover:bg-slate-50 transition"
                                >
                                    <td className="px-5 py-4 font-mono text-xs font-semibold text-slate-600">
                                        {getUserId(user)}
                                    </td>

                                    <td className="px-4 py-4 font-semibold">
                                        {getUserName(user)}
                                    </td>

                                    <td className="px-4 py-4 text-slate-500">
                                        {getUserEmail(user)}
                                    </td>

                                    <td className="px-4 py-4 text-slate-500">
                                        {formatDate(user.createdAt)}
                                    </td>

                                    <td className="px-4 py-4 font-semibold">
                                        {getBookingCount(user)}
                                    </td>

                                    <td className="px-4 py-4">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                getUserRole(user) === "admin"
                                                    ? "bg-purple-100 text-purple-700"
                                                    : "bg-green-100 text-green-700"
                                            }`}
                                        >
                                            {getUserRole(user).charAt(0).toUpperCase() +
                                                getUserRole(user).slice(1)}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex items-center justify-end">
                                            <button
                                                onClick={() => setSelectedUser(user)}
                                                title="View user"
                                                className="text-slate-600 hover:text-indigo-600"
                                            >
                                                <Eye size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {filteredUsers.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="7"
                                        className="text-center py-12 text-slate-500"
                                    >
                                        {error
                                            ? "Unable to load users."
                                            : "No users found."}
                                    </td>
                                </tr>
                            )}

                        </tbody>
                    </table>
                </div>

                <div className="px-5 py-4 border-t border-slate-200 text-xs text-slate-500">
                    Showing {filteredUsers.length} of {totalUsers} registered users
                </div>

            </section>

            {/* View User Details Modal */}
            {selectedUser && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">

                    <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden">

                        {/* Modal Header */}
                        <div className="p-5 border-b border-slate-200 flex justify-between items-center">

                            <div>
                                <h2 className="text-xl font-bold">
                                    User Details
                                </h2>

                                <p className="text-xs text-slate-500 mt-1">
                                    {getUserId(selectedUser)}
                                </p>
                            </div>

                            <button onClick={() => setSelectedUser(null)}>
                                <X size={22} className="text-slate-500" />
                            </button>

                        </div>

                        {/* Modal Body */}
                        <div className="p-5 space-y-5">

                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center text-xl font-bold">
                                    {getUserName(selectedUser).charAt(0).toUpperCase()}
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold">
                                        {getUserName(selectedUser)}
                                    </h3>

                                    <p className="text-sm text-slate-500">
                                        {getUserEmail(selectedUser)}
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">

                                <div className="bg-slate-50 rounded-lg p-4">
                                    <p className="text-xs text-slate-500">
                                        Total Bookings
                                    </p>

                                    <p className="text-2xl font-bold mt-1">
                                        {getBookingCount(selectedUser)}
                                    </p>
                                </div>

                                <div className="bg-slate-50 rounded-lg p-4">
                                    <p className="text-xs text-slate-500">
                                        Account Role
                                    </p>

                                    <p className="text-lg font-bold mt-2 capitalize">
                                        {getUserRole(selectedUser)}
                                    </p>
                                </div>

                            </div>

                            <div className="space-y-4 text-sm">

                                <div className="flex items-start justify-between gap-4">
                                    <span className="text-slate-500 flex items-center gap-2">
                                        <Users size={16} />
                                        User ID
                                    </span>

                                    <span className="font-medium text-slate-800 text-right break-all max-w-[65%]">
                                        {selectedUser._id}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between gap-4">
                                    <span className="text-slate-500 flex items-center gap-2">
                                        <CalendarDays size={16} />
                                        Registration Date
                                    </span>

                                    <span className="font-medium text-slate-800">
                                        {formatDate(selectedUser.createdAt)}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between gap-4">
                                    <span className="text-slate-500">
                                        Last Updated
                                    </span>

                                    <span className="font-medium text-slate-800">
                                        {formatDate(selectedUser.updatedAt)}
                                    </span>
                                </div>

                            </div>

                        </div>

                        {/* Modal Footer */}
                        <div className="p-5 bg-slate-50 border-t border-slate-200 flex justify-end">
                            <button
                                onClick={() => setSelectedUser(null)}
                                className="px-5 py-2.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-sm font-semibold"
                            >
                                Close
                            </button>
                        </div>

                    </div>
                </div>
            )}

        </div>
    );
};

export default ManageUsers;
