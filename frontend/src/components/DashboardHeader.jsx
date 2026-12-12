
import { Ticket } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

function DashboardHeader() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    let user = {};
    try {
        user = JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
        user = {};
    }

    const username =
        user.name ||
        user.fullName ||
        user.username ||
        user.firstName ||
        user.email ||
        "User";


    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");

        navigate("/login", { replace: true });
    };


    const navLinks = [
        { name: "Home", path: "/home" },
        { name: "Explore Events", path: "/events" },
        { name: "My Bookings", path: "/my-bookings" },
    ];

    return (
        <header className="sticky top-0 z-30 bg-[#171C2F] text-white border-b border-[#252C42]">
            <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">

                {/* logo */}
                <Link to="/home" className="header-logo">
                    <span className="logo-icon">
                        <Ticket size={22} strokeWidth={2.5} />
                    </span>
                    <span>Evently</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8 text-sm">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={({ isActive }) =>
                                `py-5 ${isActive
                                    ? "border-b-2 border-orange-500 text-white"
                                    : "text-indigo-200 hover:text-white"
                                }`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </nav>

                {/* Profile Dropdown */}
                <div className="hidden md:block relative">
                    <button
                        onClick={() => setProfileOpen(!profileOpen)}
                        className="flex items-center gap-2 bg-[#252C42] rounded-full px-3 py-1.5 hover:bg-[#343D58]"
                    >
                        <span className="w-7 h-7 rounded-full bg-orange-500 flex items-center justify-center font-semibold">
                            {username.charAt(0).toUpperCase()}
                        </span>
                        <span className="text-sm">{username}</span>
                        <span className="text-xs">{profileOpen ? "▲" : "▼"}</span>
                    </button>

                    {profileOpen && (
                        <div className="absolute right-0 top-12 w-52 bg-white text-slate-800 rounded-lg shadow-xl overflow-hidden">
                            <div className="px-4 py-3 border-b">
                                <p className="font-semibold text-sm">{username}</p>
                                <p className="text-xs text-slate-500 truncate">
                                    {user.email}
                                </p>
                            </div>

                            <button
                                onClick={handleLogout}
                                className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50"
                            >
                                ↪ Logout
                            </button>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden bg-[#252C42] px-3 py-2 rounded"
                    aria-label="Toggle navigation menu"
                >
                    ☰
                </button>
            </div>

            {/* Mobile Navigation */}
            {menuOpen && (
                <nav className="md:hidden bg-[#171C2F] px-5 py-4 flex flex-col gap-4 border-t border-gray-700">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            onClick={() => setMenuOpen(false)}
                            className={({ isActive }) =>
                                isActive ? "text-orange-400" : "text-white"
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}

                    <div className="border-t border-gray-700 pt-3">
                        <p className="text-sm mb-3">{username}</p>
                        <button
                            onClick={handleLogout}
                            className="text-red-400 text-sm"
                        >
                            ↪ Logout
                        </button>
                    </div>
                </nav>
            )}
        </header>
    );
}

export default DashboardHeader;
