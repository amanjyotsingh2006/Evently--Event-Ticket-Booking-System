
import { Link } from "react-router-dom";

function DashboardFooter() {
  return (
    <footer className="bg-[#171C2F] text-indigo-200 px-5 py-7 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4 text-sm">
        <Link to="/home" className="font-semibold text-white">
          🎟 Evently — Event Ticket Booking System
        </Link>

        <div className="flex gap-5">
          <Link to="/events" className="hover:text-white">
            Explore Events
          </Link>

          <Link to="/my-bookings" className="hover:text-white">
            My Bookings
          </Link>
        </div>

        <span>© {new Date().getFullYear()} Evently</span>
      </div>
    </footer>
  );
}

export default DashboardFooter;
