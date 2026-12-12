
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { loginUser } from "../../services/authService.js";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError(false);

    try {
      setLoading(true);

      const response = await loginUser(formData);

      // Handle either direct response data or Axios response
      const data = response?.data ?? response;

      if (!data?.success) {
        throw new Error(data?.message || "Login failed.");
      }

      const { token, user } = data;

      if (!token) {
        throw new Error("Authentication token is missing.");
      }

      if (!user) {
        throw new Error("User details are missing from login response.");
      }

      // Save authentication details
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      // Notify the application about authentication changes
      window.dispatchEvent(new Event("authChange"));

      setMessage("Login successful!");

      // Role-based redirect
      if (user.role?.toLowerCase() === "admin") {
        navigate("/admin/dashboard", { replace: true });
      } else {
        const redirectTo = location.state?.from || "/events";
        navigate(redirectTo, { replace: true });
      }

    } catch (err) {
      console.error("Login error:", err);

      setError(true);
      setMessage(
        err.response?.data?.message ||
        err.message ||
        "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 mt-[-150px] mb-[-130px] md:mt-0 md:mb-0">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-sm">

        <h1 className="text-3xl font-bold text-slate-900">
          Evently
        </h1>

        <h2 className="text-2xl font-bold mt-6">
          Welcome Back!
        </h2>

        <p className="text-slate-500 mt-2">
          Log in to continue exploring amazing events.
        </p>

        {message && (
          <div
            className={`p-3 rounded-lg mt-5 ${
              error
                ? "bg-red-100 text-red-700"
                : "bg-green-100 text-green-700"
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-orange-400"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-orange-400"
          />

          <div className="flex justify-between items-center text-sm">
            <label className="flex gap-2 items-center">
              <input type="checkbox" />
              Remember me
            </label>

            <Link
              to="/forgot-password"
              className="text-orange-600 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-lg font-semibold disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="text-center mt-6 text-sm">
          Don't have an account?
          <Link
            to="/register"
            className="text-orange-600 ml-2 font-semibold"
          >
            Create Account
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
