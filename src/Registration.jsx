import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Registration = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        firstname: "",
        lastname: "",
        email: "",
        contactnumber: "",
        role: "",
        password: "",
        confirmPassword: "",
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
        if (!formData.email || !formData.password) {
            setError("Please fill in all required fields.");
            return;
        }
        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        try {
            setLoading(true);
            console.log("Submitting Data:", formData);
            alert("Registration successful");
            navigate("/login");
        } catch (err) {
            console.error("Registration error", err);
            setError("Registration failed. Please try again.");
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
                    <h1 className="text-white text-4xl font-black text-center tracking-wide mb-3">
                        JEO KISSAN
                    </h1>
                    <p className="text-green-400 text-sm font-bold text-center uppercase tracking-widest mb-4">
                        Optimizing the Supply Chain<br />Through Digitization
                    </p>
                    <p className="text-white/80 text-sm text-center leading-relaxed">
                        Bringing farmers, retailers, warehouses, transporters and consumers together on a single connected platform.
                    </p>
                </div>
            </div>

            {/* Right Pane */}
            <div className="w-full md:w-1/2 relative flex min-h-screen">
                <div className="m-auto w-full max-w-[400px] px-8 py-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-1">
                        Sign up to Jeokissan
                    </h2>
                    <p className="text-gray-500 text-sm mb-7">
                        Create an account to start using Jeokissan.
                    </p>

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-5 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="firstname" className="block text-sm font-medium text-gray-700 mb-1">
                                    First Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="firstname"
                                    name="firstname"
                                    value={formData.firstname}
                                    onChange={handleChange}
                                    placeholder="First name"
                                    className="w-full px-3 py-2 border border-gray-200 rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#16a34a] focus:border-transparent"
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="lastname" className="block text-sm font-medium text-gray-700 mb-1">
                                    Last Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="lastname"
                                    name="lastname"
                                    value={formData.lastname}
                                    onChange={handleChange}
                                    placeholder="Last name"
                                    className="w-full px-3 py-2 border border-gray-200 rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#16a34a] focus:border-transparent"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                Email <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Your email address"
                                className="w-full px-3 py-2 border border-gray-200 rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#16a34a] focus:border-transparent"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="contactnumber" className="block text-sm font-medium text-gray-700 mb-1">
                                Mobile Number <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="tel"
                                id="contactnumber"
                                name="contactnumber"
                                value={formData.contactnumber}
                                onChange={handleChange}
                                placeholder="Your mobile number"
                                className="w-full px-3 py-2 border border-gray-200 rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#16a34a] focus:border-transparent"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
                                Select Role <span className="text-red-500">*</span>
                            </label>
                            <select
                                id="role"
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-200 rounded-md text-sm bg-white text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#16a34a] focus:border-transparent"
                                required
                            >
                                <option value="">Select your role</option>
                                <option value="farmer">Farmer</option>
                                <option value="rider">Rider</option>
                                <option value="retailer">Retailer</option>
                                <option value="warehouse_manager">Warehouse Manager</option>
                            </select>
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

                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                                Confirm Password <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="password"
                                id="confirmPassword"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Confirm your password"
                                className="w-full px-3 py-2 border border-gray-200 rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#16a34a] focus:border-transparent"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#16a34a] hover:bg-[#15803d] disabled:bg-gray-400 text-white font-semibold py-2.5 px-4 rounded-md text-sm transition duration-200 mt-2"
                        >
                            {loading ? "Creating account..." : "Create Account"}
                        </button>
                    </form>
                </div>

                {/* Absolute footer */}
                <div className="absolute bottom-8 left-8 right-8 flex justify-between items-center">
                    <p className="text-xs text-gray-400">
                        All rights reserved Copyright © 2026 CropsDex
                    </p>
                    <p className="text-xs text-gray-500">
                        Already have an account?{" "}
                        <Link to="/login" className="text-blue-600 hover:underline">
                            Log in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Registration;
