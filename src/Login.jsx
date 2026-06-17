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
                className="hidden md:flex md:w-1/2 bg-cover bg-center relative"
                style={{ backgroundImage: "url('/farm-bg.png')" }}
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
            <div className="w-full md:w-1/2 relative flex min-h-screen">
                <div className="m-auto w-full max-w-[400px] px-8 py-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-1">
                        Login to Jeokissan
                    </h2>
                    <p className="text-gray-500 text-sm mb-7">
                        To use jeokissan, please log in using your email &amp; password.
                    </p>

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-5 text-sm">
                            {error}
                        </div>
                    )}

                    <div className="space-y-4">
                        {/* Email */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                Email <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="text"
                                value={data.email}
                                onChange={inputHandler}
                                placeholder="Enter your email address"
                                className="w-full px-3 py-2 border border-gray-200 rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#16a34a] focus:border-transparent"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                Password <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    value={data.password}
                                    onChange={inputHandler}
                                    placeholder="Enter your password"
                                    className="w-full px-3 py-2 pr-10 border border-gray-200 rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#16a34a] focus:border-transparent"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((p) => !p)}
                                    className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600"
                                    tabIndex={-1}
                                >
                                    {showPassword
                                        ? <IoEyeOutline size={18} />
                                        : <IoEyeOffOutline size={18} />
                                    }
                                </button>
                            </div>
                        </div>

                        <button
                            onClick={handleRequest}
                            disabled={loading}
                            className="w-full bg-[#16a34a] hover:bg-[#15803d] disabled:bg-gray-400 text-white font-semibold py-2.5 px-4 rounded-md text-sm transition duration-200 mt-2"
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>
                    </div>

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
                        All rights reserved Copyright © 2026 Jeokissan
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
