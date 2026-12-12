
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../../services/authService.js";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [adminCode, setAdminCode] = useState("");

    const [terms, setTerms] = useState(false);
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

        if (formData.name.trim().length < 2) {
            setError(true);
            setMessage("Please enter your full name.");
            return;
        }

        if (formData.password.length < 6) {
            setError(true);
            setMessage("Password must contain at least 6 characters.");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError(true);
            setMessage("Passwords do not match.");
            return;
        }

        if (!terms) {
            setError(true);
            setMessage("Please accept the Terms and Conditions.");
            return;
        }

        try {
            setLoading(true);

            const userData = {
                name: formData.name,
                email: formData.email,
                password: formData.password,
                ...(adminCode.trim() && {
                    adminCode: adminCode.trim()
                }),
            };

            const response = await registerUser(userData);

            setError(false);
            setMessage(response.message || "Account created successfully!");

            setTimeout(() => {
                navigate("/login");
            }, 1000);

        } catch (err) {
            setError(true);
            setMessage(
                err.response?.data?.message || "Registration failed."
            );
        } finally {
            setLoading(false);
        }
    };

    
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
            <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-sm">

                <h1 className="text-3xl font-bold text-slate-900">
                    Evently
                </h1>

                <h2 className="text-2xl font-bold mt-6">
                    Create Your Account
                </h2>

                <p className="text-slate-500 mt-2">
                    Sign up to discover and book amazing events.
                </p>

                {message && (
                    <div className={`p-3 rounded-lg mt-5 ${error
                        ? "bg-red-100 text-red-700"
                        : "bg-green-100 text-green-700"
                        }`}>
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">

                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg p-3"
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg p-3"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg p-3"
                    />

                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg p-3"
                    />

                    <label className="block text-sm font-medium text-gray-300 mb-2">
                        Admin Code (For Admin Only)
                    </label>

                    <input
                        type="text"
                        name="adminCode"
                        value={adminCode}
                        onChange={(e) => setAdminCode(e.target.value)}
                        placeholder="Enter admin code"
                        className="w-full rounded-lg border border-gray-700 px-4 py-3 text-black placeholder-gray-500 outline-none focus:border-orange-500"
                    />

                    <label className="flex gap-2 items-center text-sm">
                        <input
                            type="checkbox"
                            checked={terms}
                            onChange={(e) => setTerms(e.target.checked)}
                        />
                        I agree to the Terms and Conditions
                    </label>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-lg font-semibold disabled:opacity-60"
                    >
                        {loading ? "Creating account..." : "Create Account"}
                    </button>

                </form>

                <p className="text-center mt-6 text-sm">
                    Already have an account?
                    <Link to="/login" className="text-orange-600 ml-2 font-semibold">
                        Login
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Register;
