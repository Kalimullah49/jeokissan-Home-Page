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
        <div className="h-screen overflow-hidden flex flex-col md:flex-row bg-white">
            {/* Left Pane */}
            <div
                className="hidden md:flex w-1/3 flex-none bg-cover bg-center relative overflow-hidden rounded-2xl my-3 ml-3"
                style={{ backgroundImage: "url('/farm-bg.png')", backgroundPosition: "center top" }}
            >
                {/* Text overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                    <div className="bg-white/70 backdrop-blur-sm rounded-2xl px-4 py-5 w-full max-w-[200px]">
                        {/* Leaf icon */}
                        <div className="flex justify-center mb-1 text-[#4a5c1a]">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M17 8C8 10 5.9 16.17 3.82 21L5.71 22L7 19C7.89 19.54 9.28 20 11 20C19 20 21 12 21 12C21 12 19 6 17 8Z"/>
                            </svg>
                        </div>
                        {/* Brand name */}
                        <h1 className="text-2xl font-black text-[#2c3a0e] leading-tight tracking-widest uppercase">
                            Jeo Kissan
                        </h1>
                        {/* Tagline */}
                        <p className="mt-1.5 text-[0.5rem] font-bold tracking-[0.1em] uppercase text-[#6b7c2a] leading-snug">
                            Optimizing the Supply Chain<br />Through Digitization
                        </p>
                        {/* Divider leaf */}
                        <div className="flex justify-center my-2 text-[#4a5c1a] opacity-60">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M17 8C8 10 5.9 16.17 3.82 21L5.71 22L7 19C7.89 19.54 9.28 20 11 20C19 20 21 12 21 12C21 12 19 6 17 8Z"/>
                            </svg>
                        </div>
                        {/* Description */}
                        <p className="text-[0.55rem] text-[#2c3a0e] leading-relaxed font-medium">
                            Bringing farmers, retailers, warehouses, transporters and consumers together on a single connected platform.
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Pane */}
            <div className="w-full md:flex-1 h-full flex flex-col bg-[#f7f7f4] rounded-2xl my-3 mr-3 ml-2 overflow-hidden">
                {/* Scrollable form area */}
                <div className="flex-1 overflow-y-auto px-6 py-5 flex items-start justify-center">
                    <div className="w-full max-w-[380px]">
                        <h2 className="text-2xl font-bold text-gray-900 mb-0.5">
                            Sign up to Jeokissan
                        </h2>
                        <p className="text-gray-400 text-xs mb-4">
                            Create an account to start using Jeokissan.
                        </p>

                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded mb-3 text-xs">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-2.5">
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label htmlFor="firstname" className="block text-[11px] font-medium text-gray-600 mb-[3px]">
                                        First Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="firstname"
                                        name="firstname"
                                        value={formData.firstname}
                                        onChange={handleChange}
                                        placeholder="First name"
                                        className="w-full px-3 py-1.5 border border-gray-200 rounded text-xs placeholder-gray-300 bg-white focus:outline-none focus:ring-1 focus:ring-[#16a34a] focus:border-[#16a34a]"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="lastname" className="block text-[11px] font-medium text-gray-600 mb-[3px]">
                                        Last Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="lastname"
                                        name="lastname"
                                        value={formData.lastname}
                                        onChange={handleChange}
                                        placeholder="Last name"
                                        className="w-full px-3 py-1.5 border border-gray-200 rounded text-xs placeholder-gray-300 bg-white focus:outline-none focus:ring-1 focus:ring-[#16a34a] focus:border-[#16a34a]"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-[11px] font-medium text-gray-600 mb-[3px]">
                                    Email <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Your email address"
                                    className="w-full px-3 py-1.5 border border-gray-200 rounded text-xs placeholder-gray-300 bg-white focus:outline-none focus:ring-1 focus:ring-[#16a34a] focus:border-[#16a34a]"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="contactnumber" className="block text-[11px] font-medium text-gray-600 mb-[3px]">
                                    Mobile Number <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="tel"
                                    id="contactnumber"
                                    name="contactnumber"
                                    value={formData.contactnumber}
                                    onChange={handleChange}
                                    placeholder="Your mobile number"
                                    className="w-full px-3 py-1.5 border border-gray-200 rounded text-xs placeholder-gray-300 bg-white focus:outline-none focus:ring-1 focus:ring-[#16a34a] focus:border-[#16a34a]"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="role" className="block text-[11px] font-medium text-gray-600 mb-[3px]">
                                    Select Role <span className="text-red-500">*</span>
                                </label>
                                <select
                                    id="role"
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                    className="w-full px-3 py-1.5 border border-gray-200 rounded text-xs bg-white text-gray-500 focus:outline-none focus:ring-1 focus:ring-[#16a34a] focus:border-[#16a34a]"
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
                                <label htmlFor="password" className="block text-[11px] font-medium text-gray-600 mb-[3px]">
                                    Password <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Your password"
                                    className="w-full px-3 py-1.5 border border-gray-200 rounded text-xs placeholder-gray-300 bg-white focus:outline-none focus:ring-1 focus:ring-[#16a34a] focus:border-[#16a34a]"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="confirmPassword" className="block text-[11px] font-medium text-gray-600 mb-[3px]">
                                    Confirm Password <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="password"
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="Confirm your password"
                                    className="w-full px-3 py-1.5 border border-gray-200 rounded text-xs placeholder-gray-300 bg-white focus:outline-none focus:ring-1 focus:ring-[#16a34a] focus:border-[#16a34a]"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-[#16a34a] hover:bg-[#15803d] disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded text-sm transition duration-200"
                            >
                                {loading ? "Creating account..." : "Create Account"}
                            </button>

                            <div className="flex justify-between items-center mt-3">
                                <p className="text-[10px] text-gray-900">
                                    All rights reserved Copyright © 2026 Jeokissan
                                </p>
                                <p className="text-[10px] text-gray-400">
                                    Already have an account?{" "}
                                    <Link to="/login" className="text-blue-500 hover:underline">
                                        Log in
                                    </Link>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Registration;
