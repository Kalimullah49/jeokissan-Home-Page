import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        accountType: "",
        mobile: "",
        password: "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.mobile || !formData.password) {
            setError("Please fill in all required fields.");
            return;
        }
        try {
            setLoading(true);
            console.log("Login Data:", formData);
            alert("Login successful");
            navigate("/dashboard");
        } catch (err) {
            console.error("Login error", err);
            setError("Login failed. Please check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-white">
            {/* Left Pane */}
            <div
                className="hidden md:flex md:w-1/2 bg-cover bg-center relative"
                style={{ backgroundImage: "url('/farm-bg.png')" }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />
                <div className="relative z-10 flex flex-col items-center pt-12 w-full px-8">
                    <div className="bg-green-600 rounded-full p-3 mb-4">
                        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20C19 20 22 3 22 3c-1 2-8 2-8 2 0-3 4-3 4-3C14 1 10 3 9 6c-1 2.5-.5 5 1 6.5C12 9 17 8 17 8z" />
                        </svg>
                    </div>
                    <h1 className="text-white text-2xl font-semibold text-center leading-snug">
                        Empowering{" "}
                        <span className="text-sky-400">Agriculture,</span>
                        <br />
                        Connecting Markets
                    </h1>
                </div>
            </div>

            {/* Right Pane */}
            <div className="w-full md:w-1/2 relative flex min-h-screen">
                <div className="m-auto w-full max-w-[400px] px-8 py-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-1">
                        Login to Jiokissan
                    </h2>
                    <p className="text-gray-500 text-sm mb-7">
                        To use jeokissan, please log in using your mobile number &amp; password.
                    </p>

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-5 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="accountType" className="block text-sm font-medium text-gray-700 mb-1">
                                Account type <span className="text-red-500">*</span>
                            </label>
                            <select
                                id="accountType"
                                name="accountType"
                                value={formData.accountType}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-200 rounded-md text-sm bg-white text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#16a34a] focus:border-transparent"
                            >
                                <option value="">Select account type</option>
                                <option value="farmer">Farmer</option>
                                <option value="rider">Rider</option>
                                <option value="retailer">Retailer</option>
                                <option value="warehouse_manager">Warehouse Manager</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="mobile" className="block text-sm font-medium text-gray-700 mb-1">
                                Mobile <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="tel"
                                id="mobile"
                                name="mobile"
                                value={formData.mobile}
                                onChange={handleChange}
                                placeholder="Your mobile number"
                                className="w-full px-3 py-2 border border-gray-200 rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#16a34a] focus:border-transparent"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                Password <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Your password"
                                className="w-full px-3 py-2 border border-gray-200 rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#16a34a] focus:border-transparent"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#16a34a] hover:bg-[#15803d] disabled:bg-gray-400 text-white font-semibold py-2.5 px-4 rounded-md text-sm transition duration-200 mt-2"
                        >
                            {loading ? "Logging in..." : "Next"}
                        </button>
                    </form>

                    <div className="mt-4">
                        <a href="#" className="text-sm text-gray-500">
                            Forgot password?{" "}
                            <span className="text-blue-600 hover:underline">Reset</span>
                        </a>
                    </div>
                </div>

                {/* Absolute footer */}
                <div className="absolute bottom-8 left-8 right-8 flex justify-between items-center">
                    <p className="text-xs text-gray-400">
                        All rights reserved Copyright © 2026 CropsDex
                    </p>
                    <p className="text-xs text-gray-500">
                        Don&apos;t have an account?{" "}
                        <Link to="/" className="text-blue-600 hover:underline">
                            Create account
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
