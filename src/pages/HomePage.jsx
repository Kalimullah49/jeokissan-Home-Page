import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaTractor, FaWarehouse, FaMotorcycle, FaStore, FaUserShield,
  FaLeaf, FaChartLine, FaShieldAlt, FaStar, FaTwitter, FaLinkedin,
  FaFacebook, FaInstagram, FaArrowRight, FaCheckCircle,
  FaMapMarkerAlt, FaBoxOpen, FaPhone, FaEnvelope,
} from "react-icons/fa";
import {
  MdInventory, MdLocalShipping, MdPayment, MdAnalytics,
} from "react-icons/md";
import AnimatedCounter from "../components/AnimatedCounter";
import Navbar from "../components/Navbar";

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* ─── Hero ─────────────────────────────────────────────────── */
const slides = [
  { src: "/hero-bg.png", label: "Growing Fresh" },
  { src: "/slide3.png",  label: "Fresh Produce" },
];

function SupplyChainIllustration() {
  const nodes = [
    { icon: FaTractor,   label: "Farmer",      color: "#16A34A", bg: "rgba(22,163,74,0.18)" },
    { icon: FaWarehouse, label: "Warehouse",   color: "#F97316", bg: "rgba(249,115,22,0.18)" },
    { icon: FaMotorcycle,label: "Rider",       color: "#3B82F6", bg: "rgba(59,130,246,0.18)" },
    { icon: FaStore,     label: "Retailer",    color: "#A855F7", bg: "rgba(168,85,247,0.18)" },
  ];
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center gap-0 py-4">
      {nodes.map((node, i) => {
        const Icon = node.icon;
        return (
          <div key={node.label} className="flex flex-col items-center">
            <div
              className="relative flex items-center gap-4 rounded-2xl px-5 py-3.5 border border-white/15 backdrop-blur-sm"
              style={{ background: "rgba(255,255,255,0.07)", minWidth: 180 }}
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: node.bg }}>
                <Icon style={{ color: node.color, fontSize: 22 }} />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">{node.label}</p>
                <p className="text-white/50 text-xs">
                  {i === 0 && "Lists crop inventory"}
                  {i === 1 && "Stores & dispatches"}
                  {i === 2 && "Delivers on time"}
                  {i === 3 && "Sells to consumers"}
                </p>
              </div>
              <div className="ml-auto w-2 h-2 rounded-full animate-pulse" style={{ background: node.color }} />
            </div>
            {i < nodes.length - 1 && (
              <div className="flex flex-col items-center py-1">
                <div className="w-px h-5 bg-gradient-to-b from-white/30 to-white/10" />
                <svg className="w-3 h-3 text-white/40" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </div>
        );
      })}

      {/* Floating feature cards */}
      <div
        className="absolute left-0 top-0 rounded-xl px-3 py-2.5 border border-white/15 backdrop-blur-md flex items-center gap-2.5 shadow-xl"
        style={{ background: "rgba(255,255,255,0.12)", animation: "float 3s ease-in-out infinite" }}
      >
        <div className="w-7 h-7 rounded-lg bg-green-500/20 flex items-center justify-center flex-shrink-0">
          <MdInventory className="text-green-400 text-base" />
        </div>
        <div>
          <p className="text-white text-xs font-semibold leading-tight">Live Inventory</p>
          <p className="text-[10px]" style={{ color: "rgba(255,255,255,0.5)" }}>Updated real-time</p>
        </div>
      </div>

      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 rounded-xl px-3 py-2.5 border border-white/15 backdrop-blur-md flex items-center gap-2.5 shadow-xl"
        style={{ background: "rgba(255,255,255,0.12)", animation: "float 3s ease-in-out infinite 1s" }}
      >
        <div className="w-7 h-7 rounded-lg bg-blue-500/20 flex items-center justify-center flex-shrink-0">
          <MdLocalShipping className="text-blue-400 text-base" />
        </div>
        <div>
          <p className="text-white text-xs font-semibold leading-tight">Real-Time Tracking</p>
          <p className="text-[10px]" style={{ color: "rgba(255,255,255,0.5)" }}>GPS-enabled</p>
        </div>
      </div>

      <div
        className="absolute left-0 bottom-0 rounded-xl px-3 py-2.5 border border-white/15 backdrop-blur-md flex items-center gap-2.5 shadow-xl"
        style={{ background: "rgba(255,255,255,0.12)", animation: "float 3s ease-in-out infinite 2s" }}
      >
        <div className="w-7 h-7 rounded-lg bg-purple-500/20 flex items-center justify-center flex-shrink-0">
          <MdPayment className="text-purple-400 text-base" />
        </div>
        <div>
          <p className="text-white text-xs font-semibold leading-tight">Secure Payments</p>
          <p className="text-[10px]" style={{ color: "rgba(255,255,255,0.5)" }}>Fully encrypted</p>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    const fadeTimer = setTimeout(() => setLoaded(true), 100);
    return () => { clearInterval(timer); clearTimeout(fadeTimer); };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background slides */}
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-1500"
          style={{ backgroundImage: `url('${slide.src}')`, opacity: i === current ? 1 : 0 }}
        />
      ))}
      {/* Deep overlay for readability */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(20,83,45,0.96) 0%, rgba(20,83,45,0.85) 45%, rgba(15,60,35,0.80) 100%)" }} />
      {/* Subtle grid texture */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

      <div
        className="relative max-w-7xl mx-auto px-6 pt-28 pb-16 w-full"
        style={{ opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(16px)", transition: "opacity 0.7s ease, transform 0.7s ease" }}
      >
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* ── LEFT: Content ── */}
          <div className="text-white space-y-7 max-w-[600px]">

            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-green-400/30 px-4 py-1.5" style={{ background: "rgba(22,163,74,0.15)" }}>
              <FaLeaf className="text-green-400 text-xs" />
              <span className="text-green-300 text-xs font-semibold tracking-wide">Pakistan's Digital Agriculture Ecosystem</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.12] tracking-tight">
              Digitizing Agriculture,{" "}
              <span className="block" style={{ color: "#4ADE80" }}>Connecting Every</span>
              <span className="block">Stakeholder</span>
            </h1>

            {/* Description */}
            <p className="text-base md:text-lg leading-relaxed max-w-[540px]" style={{ color: "rgba(255,255,255,0.72)" }}>
              Connecting farmers, retailers, warehouses, transporters, and consumers through one intelligent platform that digitizes the agricultural supply chain from farm to market.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-1">
              <Link
                to="/register"
                className="group inline-flex items-center gap-2 px-8 py-4 text-white font-bold rounded-xl text-base transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: "linear-gradient(135deg, #16A34A, #15803d)", boxShadow: "0 8px 32px rgba(22,163,74,0.35)" }}
              >
                Join the Ecosystem
                <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#commodities"
                className="inline-flex items-center gap-2 px-8 py-4 font-bold rounded-xl text-base border border-white/25 backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:-translate-y-0.5"
                style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.9)" }}
              >
                Browse Commodities
              </a>
            </div>

            {/* Trust metrics bar */}
            <div className="pt-3 border-t border-white/10">
              <div className="flex items-center gap-5 flex-wrap">
                {[
                  { value: "5,000+", label: "Farmers", icon: FaTractor },
                  { value: "50+",    label: "Warehouses", icon: FaWarehouse },
                  { value: "10,000+",label: "Deliveries", icon: FaMotorcycle },
                  { value: "95%",    label: "Success Rate", icon: FaCheckCircle },
                ].map(({ value, label, icon: Icon }, i, arr) => (
                  <div key={label} className="flex items-center gap-2">
                    <Icon className="text-green-400" style={{ fontSize: 13 }} />
                    <span className="text-white font-bold text-sm">{value}</span>
                    <span className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>{label}</span>
                    {i < arr.length - 1 && <span className="ml-2 text-white/15 text-xs">|</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── RIGHT: Supply chain illustration ── */}
          <div className="hidden lg:flex items-center justify-center relative" style={{ minHeight: 420 }}>
            <SupplyChainIllustration />
          </div>

        </div>
      </div>

      {/* Slide dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-300 rounded-full ${
              i === current ? "w-6 h-2 bg-green-400" : "w-2 h-2 bg-white/30 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

/* ─── How It Works ──────────────────────────────────────────── */
const steps = [
  {
    icon: FaTractor, label: "Farmer", color: "bg-green-50 text-jeoGreen border-green-100",
    dot: "bg-jeoGreen",
    points: ["Register your farm", "Update crop availability", "Receive secure financial receipts"],
  },
  {
    icon: FaWarehouse, label: "Warehouse", color: "bg-amber-50 text-amber-600 border-amber-100",
    dot: "bg-amber-500",
    points: ["Manage inventory", "Store commodities", "Dispatch products efficiently"],
  },
  {
    icon: FaMotorcycle, label: "Rider", color: "bg-blue-50 text-blue-600 border-blue-100",
    dot: "bg-blue-500",
    points: ["Receive delivery orders", "Pick up products", "Ensure safe transportation"],
  },
  {
    icon: FaStore, label: "Retailer", color: "bg-purple-50 text-purple-600 border-purple-100",
    dot: "bg-purple-500",
    points: ["Browse inventory", "Generate demand orders", "Receive fresh commodities"],
  },
  {
    icon: FaUserShield, label: "Admin", color: "bg-red-50 text-red-600 border-red-100",
    dot: "bg-red-500",
    points: ["Manage operations", "Monitor logistics", "Control payments & transactions"],
  },
];

function HowItWorks() {
  const [ref, visible] = useInView();
  return (
    <section id="how-it-works" className="py-24 bg-jeoBg" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">How It Works</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText">
            A Seamless Agricultural Ecosystem
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            We've transformed the traditional agricultural supply chain into a fully
            connected digital ecosystem.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-14 left-0 right-0 h-0.5 bg-gradient-to-r from-jeoGreen via-blue-400 to-red-400 mx-24" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {steps.map(({ icon: Icon, label, color, dot, points }, i) => (
              <div
                key={label}
                className={`relative transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all h-full flex flex-col gap-4">
                  <div className="flex flex-col items-center text-center gap-3">
                    <div className={`w-14 h-14 rounded-2xl border-2 ${color} flex items-center justify-center shadow-sm`}>
                      <Icon className="text-2xl" />
                    </div>
                    <h3 className="font-bold text-jeoText text-lg">{label}</h3>
                  </div>
                  <ul className="space-y-2">
                    {points.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm text-gray-500">
                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${dot}`} />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden lg:flex absolute -right-3 top-14 z-10 w-6 h-6 bg-white rounded-full border-2 border-gray-200 items-center justify-center">
                    <FaArrowRight className="text-gray-400 text-xs" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Benefits ──────────────────────────────────────────────── */
const benefits = [
  {
    icon: FaLeaf,
    title: "Direct Farm-to-Retailer Connectivity",
    desc: "Digitally connect farmers and retailers while eliminating unnecessary middlemen, ensuring maximum value for all stakeholders.",
    color: "text-jeoGreen bg-green-50",
  },
  {
    icon: FaChartLine,
    title: "Route & Process Optimization",
    desc: "Reduce delays, spoilage, and operational costs while improving delivery efficiency through intelligent route planning.",
    color: "text-blue-600 bg-blue-50",
  },
  {
    icon: FaShieldAlt,
    title: "Transparent Pricing & Secure Payments",
    desc: "Ensure trust through transparent pricing mechanisms and secure financial transactions with real-time tracking.",
    color: "text-jeoOrange bg-orange-50",
  },
];

function Benefits() {
  const [ref, visible] = useInView();
  return (
    <section id="benefits" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">Why JeoKissan</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText">
            Why Choose JeoKissan?
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map(({ icon: Icon, title, desc, color }, i) => (
            <div
              key={title}
              className={`group p-8 rounded-2xl border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${color}`}>
                <Icon className="text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-jeoText mb-3">{title}</h3>
              <p className="text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Dashboard ─────────────────────────────────────────────── */
const dashFeatures = [
  { icon: MdInventory, label: "Inventory Management", desc: "Real-time stock levels" },
  { icon: MdLocalShipping, label: "Order Tracking", desc: "Live delivery status" },
  { icon: MdAnalytics, label: "Retail Analytics", desc: "Sales & demand insights" },
  { icon: MdPayment, label: "Payment Tracking", desc: "Secure transaction logs" },
  { icon: FaWarehouse, label: "Warehouse Ops", desc: "Capacity & dispatch" },
  { icon: FaTractor, label: "Farmer Management", desc: "Farm & crop profiles" },
];

function Dashboard() {
  const [ref, visible] = useInView();
  return (
    <section id="dashboard" className="py-24 bg-jeoBg" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">Platform</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText">
            Manage Everything From One Dashboard
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            A unified command center for every stakeholder in the supply chain.
          </p>
        </div>

        <div className={`bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <div className="bg-jeoDark px-6 py-4 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-400" />
            <span className="w-3 h-3 rounded-full bg-yellow-400" />
            <span className="w-3 h-3 rounded-full bg-green-400" />
            <span className="ml-4 text-white/60 text-sm font-mono">dashboard.jeokissan.pk</span>
          </div>

          <div className="grid md:grid-cols-3 gap-0">
            <div className="md:col-span-1 bg-jeoDark/5 border-r border-gray-100 p-6">
              <div className="space-y-1">
                {dashFeatures.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-jeoGreen/10 cursor-pointer group transition-colors">
                    <Icon className="text-jeoGreen text-lg" />
                    <span className="text-sm font-medium text-jeoText group-hover:text-jeoGreen">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-2 p-8 space-y-6">
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Active Orders", val: "1,284", change: "+12%", up: true },
                  { label: "Revenue (PKR)", val: "8.4M", change: "+8.3%", up: true },
                  { label: "Avg Delivery", val: "2.1 days", change: "-0.3d", up: true },
                ].map(({ label, val, change, up }) => (
                  <div key={label} className="bg-jeoBg rounded-2xl p-4">
                    <p className="text-xs text-gray-400 font-medium">{label}</p>
                    <p className="text-2xl font-bold text-jeoText mt-1">{val}</p>
                    <p className={`text-xs font-semibold mt-1 ${up ? "text-jeoGreen" : "text-red-500"}`}>{change} this week</p>
                  </div>
                ))}
              </div>

              <div className="bg-jeoBg rounded-2xl p-4">
                <p className="text-sm font-semibold text-jeoText mb-4">Order Flow</p>
                <div className="flex items-end gap-2 h-24">
                  {[60, 80, 50, 95, 70, 88, 75].map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full rounded-t-lg bg-gradient-to-t from-jeoGreen to-green-300"
                        style={{ height: `${h}%` }}
                      />
                      <span className="text-xs text-gray-400">{["M", "T", "W", "T", "F", "S", "S"][i]}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-semibold text-jeoText">Recent Deliveries</p>
                {[
                  { id: "#ORD-8821", from: "Lahore Farm", to: "Karachi Retail", status: "Delivered" },
                  { id: "#ORD-8820", from: "Multan Warehouse", to: "Faisalabad Store", status: "In Transit" },
                  { id: "#ORD-8819", from: "Rawalpindi Farm", to: "Islamabad Market", status: "Processing" },
                ].map(({ id, from, to, status }) => (
                  <div key={id} className="flex items-center justify-between bg-jeoBg rounded-xl px-4 py-2.5">
                    <span className="text-xs font-mono text-gray-400">{id}</span>
                    <span className="text-xs text-gray-600 hidden sm:block">{from} → {to}</span>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      status === "Delivered" ? "bg-green-100 text-jeoGreen" :
                      status === "In Transit" ? "bg-blue-100 text-blue-600" :
                      "bg-amber-100 text-amber-600"
                    }`}>{status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-10">
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-8 py-4 bg-jeoDark text-white font-bold rounded-xl hover:bg-jeoGreen transition-colors shadow-lg"
          >
            Request a Demo <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Commodities ───────────────────────────────────────────── */
const commodities = [
  { name: "Rice (Basmati)", qty: "2,400 Tonnes", location: "Lahore", status: "Available", emoji: "🌾", color: "bg-amber-50 border-amber-200" },
  { name: "Wheat", qty: "5,100 Tonnes", location: "Multan", status: "Available", emoji: "🌿", color: "bg-green-50 border-green-200" },
  { name: "Maize", qty: "1,800 Tonnes", location: "Faisalabad", status: "Limited", emoji: "🌽", color: "bg-yellow-50 border-yellow-200" },
  { name: "Sugarcane", qty: "3,200 Tonnes", location: "Rawalpindi", status: "Available", emoji: "🎋", color: "bg-lime-50 border-lime-200" },
];

function Commodities() {
  const [ref, visible] = useInView();
  return (
    <section id="commodities" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">Live Listings</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText">
            Available Commodities
          </h2>
          <p className="mt-4 text-gray-500">Browse live agricultural commodities across Pakistan</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {commodities.map(({ name, qty, location, status, emoji, color }, i) => (
            <div
              key={name}
              className={`rounded-2xl border-2 p-6 ${color} hover:shadow-lg hover:-translate-y-1 transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="text-5xl mb-4">{emoji}</div>
              <h3 className="font-bold text-jeoText text-lg mb-3">{name}</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <FaBoxOpen className="text-gray-400" />
                  <span>{qty}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaMapMarkerAlt className="text-gray-400" />
                  <span>{location}</span>
                </div>
              </div>
              <div className="mt-4">
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                  status === "Available" ? "bg-green-100 text-jeoGreen" : "bg-orange-100 text-jeoOrange"
                }`}>
                  {status}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-jeoGreen text-jeoGreen font-bold rounded-xl hover:bg-jeoGreen hover:text-white transition-all"
          >
            View All Commodities <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Impact Metrics ────────────────────────────────────────── */

/* ─── Testimonials ──────────────────────────────────────────── */
const testimonials = [
  {
    name: "Ahmad Raza",
    role: "Wheat Farmer, Multan",
    avatar: "AR",
    icon: FaTractor,
    rating: 5,
    quote: "JeoKissan transformed my farming business. I now connect directly with retailers and get fair prices for my crops — no more middlemen eating my margins.",
    color: "bg-green-100 text-jeoGreen",
  },
  {
    name: "Fatima Malik",
    role: "Retailer, Lahore",
    avatar: "FM",
    icon: FaStore,
    rating: 5,
    quote: "Finding quality agricultural products used to take days. With JeoKissan, I browse live inventory and order directly from warehouses. My business runs smoother than ever.",
    color: "bg-purple-100 text-purple-600",
  },
  {
    name: "Bilal Hussain",
    role: "Delivery Rider, Karachi",
    avatar: "BH",
    icon: FaMotorcycle,
    rating: 5,
    quote: "The platform gives me optimized routes and I always know exactly what to pick up and where to deliver. My income has increased by 40% since joining JeoKissan.",
    color: "bg-blue-100 text-blue-600",
  },
];

function Testimonials() {
  const [ref, visible] = useInView();
  return (
    <section className="py-24 bg-jeoBg" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">Testimonials</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText">
            Trusted by Farmers and Retailers
          </h2>
          <p className="mt-4 text-gray-500">Real stories from people powering Pakistan's agriculture</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map(({ name, role, avatar, icon: Icon, rating, quote, color }, i) => (
            <div
              key={name}
              className={`bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="flex items-center gap-1 mb-5">
                {Array.from({ length: rating }).map((_, i) => (
                  <FaStar key={i} className="text-jeoOrange text-sm" />
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed mb-6 italic">"{quote}"</p>
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm ${color}`}>
                  {avatar}
                </div>
                <div>
                  <p className="font-bold text-jeoText">{name}</p>
                  <p className="text-xs text-gray-400 flex items-center gap-1">
                    <Icon className="text-xs" /> {role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Final CTA ─────────────────────────────────────────────── */
function FinalCTA() {
  const [ref, visible] = useInView();
  return (
    <section className="py-24 bg-gradient-to-br from-jeoDark via-green-800 to-jeoGreen" ref={ref}>
      <div className={`max-w-4xl mx-auto px-6 text-center transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <FaLeaf className="text-white text-3xl" />
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
          Ready to Transform Agriculture?
        </h2>
        <p className="text-green-200 text-lg mb-10 max-w-xl mx-auto">
          Join Pakistan's Digital Agriculture Ecosystem Today and be part of the agricultural revolution.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to="/register"
            className="px-8 py-4 bg-white text-jeoDark font-extrabold rounded-xl hover:bg-green-50 transition-all shadow-xl hover:shadow-white/20 hover:-translate-y-0.5"
          >
            Join the Ecosystem
          </Link>
          <Link
            to="/register"
            className="px-8 py-4 bg-transparent border-2 border-white/40 text-white font-bold rounded-xl hover:bg-white/10 transition-all"
          >
            Contact Sales
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="bg-jeoText text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-jeoGreen rounded-lg flex items-center justify-center">
                <FaLeaf className="text-white text-sm" />
              </div>
              <span className="font-bold text-xl text-white">
                Jeo<span className="text-jeoGreen">Kissan</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              Pakistan's leading AgriTech platform connecting the entire agricultural supply chain.
            </p>
            <div className="flex gap-3">
              {[FaTwitter, FaLinkedin, FaFacebook, FaInstagram].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-jeoGreen transition-colors">
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {["About Us", "How It Works", "Pricing", "Blog", "Careers"].map((l) => (
                <li key={l}><a href="#" className="hover:text-jeoGreen transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              {["Farmer Portal", "Retailer Dashboard", "Warehouse Management", "Rider App", "Admin Panel"].map((l) => (
                <li key={l}><a href="#" className="hover:text-jeoGreen transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-jeoGreen flex-shrink-0" />
                <span>Lahore, Pakistan</span>
              </li>
              <li className="flex items-center gap-2">
                <FaPhone className="text-jeoGreen flex-shrink-0" />
                <span>+92 300 0000000</span>
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope className="text-jeoGreen flex-shrink-0" />
                <span>hello@jeokissan.pk</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© 2026 JeoKissan. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-jeoGreen transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-jeoGreen transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-jeoGreen transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── Main Export ───────────────────────────────────────────── */
export default function HomePage() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Benefits />
      <Dashboard />
      <Commodities />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </div>
  );
}
