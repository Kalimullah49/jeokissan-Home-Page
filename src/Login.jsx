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
                style={{ backgroundImage: "url('/jeokissan-bg.png')", backgroundPosition: "35% top" }}
            >
            </div>

            {/* Right Pane */}
            <div
                className="w-full md:flex-1 h-full flex flex-col rounded-2xl my-3 mr-3 ml-2 overflow-hidden relative bg-cover bg-center"
                style={{ backgroundImage: "url('/form-bg.png')", backgroundPosition: "center center" }}
            >
                {/* Gradient overlay — white top fading to soft green at bottom */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/88 to-green-50/80"></div>

                {/* Form */}
                <div className="relative z-10 flex-1 flex items-center justify-center px-8 py-6 overflow-y-auto">
                    <div className="w-full max-w-[360px]">

                        {/* Back to Home */}
                        <Link
                            to="/"
                            className="flex items-center justify-center gap-2 w-full py-2.5 mb-6 rounded-xl border-2 border-[#16a34a] text-[#16a34a] font-semibold text-sm hover:bg-[#16a34a] hover:text-white transition-all duration-200"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                            Go to Home Screen
                        </Link>

                        {/* Header accent */}
                        <div className="flex items-center gap-2 mb-5">
                            <div className="w-1 h-8 bg-[#16a34a] rounded-full"></div>
                            <div>
                                <h2 className="text-[1.35rem] font-bold text-gray-900 leading-tight">
                                    Login to Jeo Kissan
                                </h2>
                                <p className="text-gray-400 text-[11px]">
                                    Welcome back! Please enter your credentials.
                                </p>
                            </div>
                        </div>

                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg mb-4 text-xs">
                                {error}
                            </div>
                        )}

                        <div className="space-y-3">
                            {/* Email */}
                            <div>
                                <label htmlFor="email" className="block text-[11px] font-semibold text-gray-500 mb-[3px] uppercase tracking-wide">
                                    Email <span className="text-red-400">*</span>
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="text"
                                    value={data.email}
                                    onChange={inputHandler}
                                    placeholder="you@email.com"
                                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-xs text-gray-700 placeholder-gray-300 bg-white/90 focus:outline-none focus:ring-2 focus:ring-[#16a34a]/30 focus:border-[#16a34a] transition"
                                />
                            </div>

                            {/* Password */}
                            <div>
                                <label htmlFor="password" className="block text-[11px] font-semibold text-gray-500 mb-[3px] uppercase tracking-wide">
                                    Password <span className="text-red-400">*</span>
                                </label>
                                <div className="relative">
                                    <input
                                        id="password"
                                        name="password"
                                        type={showPassword ? "text" : "password"}
                                        value={data.password}
                                        onChange={inputHandler}
                                        placeholder="Your password"
                                        className="w-full px-3 py-2.5 pr-9 border border-gray-200 rounded-lg text-xs text-gray-700 placeholder-gray-300 bg-white/90 focus:outline-none focus:ring-2 focus:ring-[#16a34a]/30 focus:border-[#16a34a] transition"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((p) => !p)}
                                        className="absolute inset-y-0 right-3 flex items-center text-gray-300 hover:text-gray-500"
                                        tabIndex={-1}
                                    >
                                        {showPassword ? <IoEyeOutline size={14} /> : <IoEyeOffOutline size={14} />}
                                    </button>
                                </div>
                            </div>

                            {/* Button */}
                            <button
                                onClick={handleRequest}
                                disabled={loading}
                                className="w-full bg-[#16a34a] hover:bg-[#15803d] disabled:bg-gray-300 text-white font-semibold py-2.5 px-4 rounded-lg text-sm tracking-wide shadow-sm hover:shadow-md transition duration-200"
                            >
                                {loading ? "Logging in..." : "Login"}
                            </button>

                            {/* Bottom links */}
                            <div className="flex justify-between items-center pt-3">
                                <a href="#" className="text-[11px] text-[#16a34a] hover:underline font-medium">
                                    Forgot password?
                                </a>
                                <p className="text-[10px] text-gray-400">
                                    No account?{" "}
                                    <Link to="/" className="text-[#16a34a] font-semibold hover:underline">
                                        Sign up
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
