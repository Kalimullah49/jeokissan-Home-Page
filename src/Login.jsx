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
        <div className="min-h-screen flex flex-col md:flex-row bg-white">
            {/* Left Pane */}
            <div
                className="hidden md:flex flex-none bg-cover bg-center relative overflow-hidden rounded-2xl my-4 ml-4"
                style={{ backgroundImage: "url('/farm-bg.png')", width: "56.25vh", backgroundPosition: "center top" }}
            >
                <div className="absolute inset-0 bg-white/10" />
                <div className="relative z-10 flex flex-col items-start justify-start pt-10 w-full px-10">
                    <h1 className="text-gray-900 text-4xl font-black tracking-wide mb-2">
                        JEO KISSAN
                    </h1>
                    <p className="text-green-500 text-xs font-bold uppercase tracking-widest mb-3 leading-relaxed">
                        Optimizing the Supply Chain<br />Through Digitization
                    </p>
                    <p className="text-gray-800 text-sm leading-relaxed max-w-xs">
                        Bringing farmers, retailers, warehouses, transporters and consumers together on a single connected platform.
                    </p>
                </div>
            </div>

            {/* Right Pane */}
            <div className="w-full md:flex-1 relative min-h-screen bg-white flex flex-col">
                {/* Form — upper-centered, matching reference */}
                <div className="flex flex-col items-center w-full pt-[18vh] pb-20 px-8">
                    <div className="w-full max-w-[360px]">
                        <h2 className="text-[1.75rem] font-bold text-gray-900 mb-1 leading-tight">
                            Login to Jeokissan
                        </h2>
                        <p className="text-gray-400 text-xs mb-6 leading-snug">
                            To use jeokissan, please log in using your email &amp; password.
                        </p>

                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded mb-4 text-xs">
                                {error}
                            </div>
                        )}

                        <div className="space-y-3">
                            {/* Email */}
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
                                    className="w-full px-3 py-[7px] border border-gray-200 rounded text-xs text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-1 focus:ring-[#16a34a] focus:border-[#16a34a]"
                                />
                            </div>

                            {/* Password */}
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
                                        className="w-full px-3 py-[7px] pr-9 border border-gray-200 rounded text-xs text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-1 focus:ring-[#16a34a] focus:border-[#16a34a]"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((p) => !p)}
                                        className="absolute inset-y-0 right-2.5 flex items-center text-gray-300 hover:text-gray-500"
                                        tabIndex={-1}
                                    >
                                        {showPassword
                                            ? <IoEyeOutline size={14} />
                                            : <IoEyeOffOutline size={14} />
                                        }
                                    </button>
                                </div>
                            </div>

                            <button
                                onClick={handleRequest}
                                disabled={loading}
                                className="w-full bg-[#16a34a] hover:bg-[#15803d] disabled:bg-gray-300 text-white font-medium py-2 px-4 rounded text-sm tracking-wide transition duration-150 mt-1"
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

                {/* Absolute footer */}
                <div className="absolute bottom-6 left-8 right-8 flex justify-between items-center">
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
