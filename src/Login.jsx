import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
import { AuthContext } from "./Auth/Context";
import { api } from "./lib/api";

const getDashboardPath = (role) => {
    switch (role) {
        case "ADMIN":           return "/adminDashboard";
        case "FARMER":          return "/farmerDashboard";
        case "RETAILER":        return "/retailerDashboard";
        case "RIDER":           return "/riderDashboard";
        case "WAREHOUSE_MANAGER": return "/warehouseDashboard";
        default:                return "/login";
    }
};

const Login = () => {
    const [data, setData] = useState({ email: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const { setUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const inputHandler = (e) => {
        const { name, value } = e.target;
        setData((prev) => ({ ...prev, [name]: value }));
        setError("");
    };

    const handleRequest = async () => {
        if (!data.email || !data.password) {
            setError("Please fill in all required fields.");
            return;
        }
        try {
            setLoading(true);
            const response = await api.post("/api/auth/login", {
                email: data.email,
                password: data.password,
            });

            let parsed;
            if (typeof response.data === "string") {
                parsed = Object.fromEntries(
                    response.data
                        .replace(/[{}]/g, "")
                        .split(", ")
                        .map((entry) => entry.split("="))
                );
            } else {
                parsed = response.data || {};
            }

            const userObj = {
                name: parsed.name,
                email: parsed.email,
                role: parsed.role,
                userId: parsed.userId || null,
            };

            if (parsed.token) {
                localStorage.setItem("token", parsed.token);
            }

            setUser(userObj);
            localStorage.setItem("user", JSON.stringify(userObj));

            const path = getDashboardPath(parsed.role);
            navigate(path);
        } catch (err) {
            console.error("Login error:", err);
            setError("Login failed. Please check your email and password.");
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
                {/* Form — flex-1 centers it vertically in remaining space */}
                <div className="flex-1 flex items-center justify-center px-6 py-6 overflow-y-auto">
                    <div className="w-full max-w-[340px]">
                        <h2 className="text-2xl font-bold text-gray-900 mb-1 leading-tight">
                            Login to Jeokissan
                        </h2>
                        <p className="text-gray-400 text-xs mb-5 leading-snug">
                            To use jeokissan, please log in using your email &amp; password.
                        </p>

                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded mb-3 text-xs">
                                {error}
                            </div>
                        )}

                        <div className="space-y-3">
                            <div>
                                <label htmlFor="email" className="block text-[11px] font-medium text-gray-600 mb-[3px]">
                                    Email <span className="text-red-500">*</span>
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="text"
                                    value={data.email}
                                    onChange={inputHandler}
                                    placeholder="Your email address"
                                    className="w-full px-3 py-2 border border-gray-200 rounded text-xs text-gray-700 placeholder-gray-300 bg-white focus:outline-none focus:ring-1 focus:ring-[#16a34a] focus:border-[#16a34a]"
                                />
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-[11px] font-medium text-gray-600 mb-[3px]">
                                    Password <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <input
                                        id="password"
                                        name="password"
                                        type={showPassword ? "text" : "password"}
                                        value={data.password}
                                        onChange={inputHandler}
                                        placeholder="Your password"
                                        className="w-full px-3 py-2 pr-9 border border-gray-200 rounded text-xs text-gray-700 placeholder-gray-300 bg-white focus:outline-none focus:ring-1 focus:ring-[#16a34a] focus:border-[#16a34a]"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((p) => !p)}
                                        className="absolute inset-y-0 right-2.5 flex items-center text-gray-300 hover:text-gray-500"
                                        tabIndex={-1}
                                    >
                                        {showPassword ? <IoEyeOutline size={14} /> : <IoEyeOffOutline size={14} />}
                                    </button>
                                </div>
                            </div>

                            <button
                                onClick={handleRequest}
                                disabled={loading}
                                className="w-full bg-[#16a34a] hover:bg-[#15803d] disabled:bg-gray-300 text-white font-medium py-2 px-4 rounded text-sm transition duration-150"
                            >
                                {loading ? "Logging in..." : "Login"}
                            </button>
                        </div>

                        <div className="mt-3">
                            <a href="#" className="text-[11px] text-gray-400 hover:text-gray-600">
                                Forgot password?{" "}
                                <span className="text-blue-500 hover:underline">Reset</span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Static footer — always visible at bottom */}
                <div className="shrink-0 px-6 py-3 flex justify-between items-center border-t border-gray-100">
                    <p className="text-[10px] text-gray-300">
                        All rights reserved Copyright © 2026 Jeokissan
                    </p>
                    <p className="text-[10px] text-gray-400">
                        Don&apos;t have an account?{" "}
                        <Link to="/" className="text-blue-500 hover:underline">
                            Create account
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
