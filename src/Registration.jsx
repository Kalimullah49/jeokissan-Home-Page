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
                style={{ backgroundImage: "url('/jeokissan-bg.png')", backgroundPosition: "35% top" }}
            >
            </div>

            {/* Right Pane */}
            <div
                className="w-full md:flex-1 h-full flex flex-col rounded-2xl my-3 mr-3 ml-2 overflow-hidden relative bg-cover bg-center"
                style={{ backgroundImage: "url('/form-bg.png')", backgroundPosition: "center center" }}
            >
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/88 to-green-50/80"></div>

                {/* Scrollable form area */}
                <div className="relative z-10 flex-1 overflow-y-auto px-8 py-4 flex items-center justify-center">
                    <div className="w-full max-w-[400px]">
                        {/* Back to Home */}
                        <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-[#16a34a] transition-colors mb-4 group">
                            <svg className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                            Back to Home
                        </Link>

                        {/* Header accent */}
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-1 h-7 bg-[#16a34a] rounded-full"></div>
                            <div>
                                <h2 className="text-[1.35rem] font-bold text-gray-900 leading-tight">
                                    Sign up to Jeo Kissan
                                </h2>
                                <p className="text-gray-400 text-[11px]">
                                    Create your account to get started.
                                </p>
                            </div>
                        </div>

                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg mb-3 text-xs">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-2">
                            {/* Name row */}
                            <div className="grid grid-cols-2 gap-2.5">
                                <div>
                                    <label htmlFor="firstname" className="block text-[11px] font-semibold text-gray-500 mb-[3px] uppercase tracking-wide">
                                        First Name <span className="text-red-400">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="firstname"
                                        name="firstname"
                                        value={formData.firstname}
                                        onChange={handleChange}
                                        placeholder="First name"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs text-gray-700 placeholder-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#16a34a]/30 focus:border-[#16a34a] transition"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="lastname" className="block text-[11px] font-semibold text-gray-500 mb-[3px] uppercase tracking-wide">
                                        Last Name <span className="text-red-400">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="lastname"
                                        name="lastname"
                                        value={formData.lastname}
                                        onChange={handleChange}
                                        placeholder="Last name"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs text-gray-700 placeholder-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#16a34a]/30 focus:border-[#16a34a] transition"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Email & Mobile row */}
                            <div className="grid grid-cols-2 gap-2.5">
                                <div>
                                    <label htmlFor="email" className="block text-[11px] font-semibold text-gray-500 mb-[3px] uppercase tracking-wide">
                                        Email <span className="text-red-400">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="you@email.com"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs text-gray-700 placeholder-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#16a34a]/30 focus:border-[#16a34a] transition"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="contactnumber" className="block text-[11px] font-semibold text-gray-500 mb-[3px] uppercase tracking-wide">
                                        Mobile <span className="text-red-400">*</span>
                                    </label>
                                    <input
                                        type="tel"
                                        id="contactnumber"
                                        name="contactnumber"
                                        value={formData.contactnumber}
                                        onChange={handleChange}
                                        placeholder="+92 300 0000000"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs text-gray-700 placeholder-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#16a34a]/30 focus:border-[#16a34a] transition"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Role */}
                            <div>
                                <label htmlFor="role" className="block text-[11px] font-semibold text-gray-500 mb-[3px] uppercase tracking-wide">
                                    Role <span className="text-red-400">*</span>
                                </label>
                                <select
                                    id="role"
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs bg-white text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#16a34a]/30 focus:border-[#16a34a] transition"
                                    required
                                >
                                    <option value="">Select your role</option>
                                    <option value="farmer">Farmer</option>
                                    <option value="rider">Rider</option>
                                    <option value="retailer">Retailer</option>
                                    <option value="warehouse_manager">Warehouse Manager</option>
                                </select>
                            </div>

                            {/* Password row */}
                            <div className="grid grid-cols-2 gap-2.5">
                                <div>
                                    <label htmlFor="password" className="block text-[11px] font-semibold text-gray-500 mb-[3px] uppercase tracking-wide">
                                        Password <span className="text-red-400">*</span>
                                    </label>
                                    <input
                                        type="password"
                                        id="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Create password"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs text-gray-700 placeholder-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#16a34a]/30 focus:border-[#16a34a] transition"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="confirmPassword" className="block text-[11px] font-semibold text-gray-500 mb-[3px] uppercase tracking-wide">
                                        Confirm <span className="text-red-400">*</span>
                                    </label>
                                    <input
                                        type="password"
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        placeholder="Repeat password"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs text-gray-700 placeholder-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#16a34a]/30 focus:border-[#16a34a] transition"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-[#16a34a] hover:bg-[#15803d] disabled:bg-gray-300 text-white font-semibold py-2.5 px-4 rounded-lg text-sm tracking-wide shadow-sm hover:shadow-md transition duration-200 mt-1"
                            >
                                {loading ? "Creating account..." : "Create Account"}
                            </button>

                            <div className="flex justify-between items-center pt-1">
                                <p className="text-[10px] text-gray-400">
                                    © 2026 Jeo Kissan. All rights reserved.
                                </p>
                                <p className="text-[10px] text-gray-400">
                                    Already have an account?{" "}
                                    <Link to="/login" className="text-[#16a34a] font-semibold hover:underline">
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
