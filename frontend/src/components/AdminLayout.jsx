
import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarDays,
  Ticket,
  Users,
  LogOut,
  Menu,
  X,
} from "lucide-react";

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Manage Events",
      path: "/admin/events",
      icon: CalendarDays,
    },
    {
      name: "Manage Bookings",
      path: "/admin/bookings",
      icon: Ticket,
    },
    {
      name: "Manage Users",
      path: "/admin/users",
      icon: Users,
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    window.dispatchEvent(new Event("authChange"));
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 h-screen bg-gray-900 text-white flex flex-col transform transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
      >
        {/* Logo */}
        <div className="h-20 px-6 flex items-center justify-center border-b border-gray-700">
          {/* <h1 className="text-2xl font-bold text-orange-500">
            Evently Admin
          </h1> */}

          <Link to="/admin/dashboard" className="header-logo">
            <span className="logo-icon">
              <Ticket size={22} strokeWidth={2.5} />
            </span>
            <span>Evently Admin</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive
                    ? "bg-orange-600 text-white"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                  }`
                }
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}

          {/* Logout */}
          <div className="md:mt-85 border-t border-gray-700">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-red-600 hover:text-white transition"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </nav>


      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 lg:ml-64">

        {/* Topbar */}
        <header className="h-20 bg-white shadow-sm flex items-center px-4 sm:px-6 lg:px-8 gap-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-gray-700"
          >
            <Menu size={26} />
          </button>

          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Admin Panel
            </h2>
            <p className="text-sm text-gray-500">
              Manage your event booking platform
            </p>
          </div>
        </header>

        {/* Admin Page */}
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>

      </div>
    </div>
  );
}

export default AdminLayout;
