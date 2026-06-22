import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaLeaf, FaArrowRight, FaWarehouse, FaBoxOpen, FaCheckCircle,
  FaTruck, FaChartBar, FaDatabase, FaChartLine, FaExclamationTriangle,
  FaEye, FaClock, FaTachometerAlt, FaDollarSign, FaClipboardList,
  FaThermometerHalf, FaCalendarAlt, FaShoppingCart, FaFileAlt, FaCogs,
  FaMapMarkerAlt, FaPhone, FaEnvelope,
  FaTwitter, FaLinkedin, FaFacebook, FaInstagram,
} from "react-icons/fa";
import { MdInventory, MdLocalShipping, MdAnalytics, MdQrCodeScanner } from "react-icons/md";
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
  { src: "/hero-bg.png" },
  { src: "/slide3.png" },
];

function Hero() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % slides.length), 5000);
    const fade = setTimeout(() => setLoaded(true), 100);
    return () => { clearInterval(timer); clearTimeout(fade); };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
          style={{ backgroundImage: `url('${slide.src}')`, opacity: i === current ? 1 : 0 }}
        />
      ))}
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(20,83,45,0.96) 0%, rgba(20,83,45,0.85) 45%, rgba(15,60,35,0.80) 100%)" }} />
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

      <div
        className="relative max-w-7xl mx-auto px-6 pt-28 pb-16 w-full"
        style={{ opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(16px)", transition: "opacity 0.7s ease, transform 0.7s ease" }}
      >
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-green-400/30 px-4 py-1.5 mb-7" style={{ background: "rgba(22,163,74,0.15)" }}>
            <FaWarehouse className="text-green-400 text-xs" />
            <span className="text-green-300 text-xs font-semibold tracking-wide">JeoKissan Stakeholder — Warehouse Manager</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-extrabold leading-[1.12] tracking-tight text-white mb-6">
            The Guardians of Quality,{" "}
            <span style={{ color: "#4ADE80" }}>Storage,</span>
            {" "}and Supply
          </h1>

          <p className="text-base md:text-lg leading-relaxed mb-8 max-w-2xl" style={{ color: "rgba(255,255,255,0.75)" }}>
            Warehouses are a critical pillar of the JeoKissan ecosystem. They ensure safe storage, quality preservation, inventory control, and efficient distribution of agricultural products. By balancing harvest volumes with market demand, warehouses help prevent shortages, reduce spoilage, and create stability throughout the supply chain.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/register"
              className="group inline-flex items-center gap-2 px-8 py-4 text-white font-bold rounded-xl text-base transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: "linear-gradient(135deg, #16A34A, #15803d)", boxShadow: "0 8px 32px rgba(22,163,74,0.35)" }}
            >
              Join as Warehouse Manager <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-8 py-4 font-bold rounded-xl text-base border border-white/25 backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:-translate-y-0.5"
              style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.9)" }}
            >
              Warehouse Login
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-300 rounded-full ${i === current ? "w-6 h-2 bg-green-400" : "w-2 h-2 bg-white/30 hover:bg-white/60"}`}
          />
        ))}
      </div>
    </section>
  );
}

/* ─── Responsibilities ──────────────────────────────────────── */
const responsibilities = [
  {
    icon: FaWarehouse,
    title: "Facility Registration & Integration",
    desc: "Register your warehouse within the JeoKissan platform and become part of a nationwide agricultural supply chain capable of receiving and managing bulk produce from farms.",
    color: "#16A34A", bg: "rgba(22,163,74,0.08)", border: "rgba(22,163,74,0.2)",
  },
  {
    icon: MdInventory,
    title: "Precision Inventory Management",
    desc: "Track incoming and outgoing inventory accurately using digital tools to ensure optimal stock levels and continuous product availability.",
    color: "#F97316", bg: "rgba(249,115,22,0.08)", border: "rgba(249,115,22,0.2)",
  },
  {
    icon: FaCheckCircle,
    title: "Quality Checks & Compliance",
    desc: "Perform quality inspections before dispatching products to retailers and ensure all produce meets freshness, safety, and packaging standards.",
    color: "#3B82F6", bg: "rgba(59,130,246,0.08)", border: "rgba(59,130,246,0.2)",
  },
  {
    icon: FaTruck,
    title: "Dispatch & Delivery Scheduling",
    desc: "Coordinate with riders and logistics teams to ensure timely dispatches and efficient fulfillment of retailer orders.",
    color: "#A855F7", bg: "rgba(168,85,247,0.08)", border: "rgba(168,85,247,0.2)",
  },
  {
    icon: FaChartBar,
    title: "Comprehensive Digital Reporting",
    desc: "Maintain real-time records of inventory levels, storage conditions, shipments, and warehouse operations through the JeoKissan dashboard.",
    color: "#14B8A6", bg: "rgba(20,184,166,0.08)", border: "rgba(20,184,166,0.2)",
  },
];

function Responsibilities() {
  const [ref, visible] = useInView();
  return (
    <section className="py-24 bg-jeoBg" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">Warehouse Role</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText">Your Role in the Ecosystem</h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            Warehouse managers are the backbone of JeoKissan's storage and distribution network.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {responsibilities.map(({ icon: Icon, title, desc, color, bg, border }, i) => (
            <div
              key={title}
              className={`rounded-2xl p-7 border bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-xl cursor-default ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ borderColor: border, transitionDelay: `${i * 100}ms`, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: bg }}>
                <Icon style={{ color, fontSize: 22 }} />
              </div>
              <h3 className="font-bold text-jeoText text-base mb-3 leading-snug">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}

          {/* CTA card fills the last spot */}
          <div
            className={`rounded-2xl p-7 flex flex-col justify-between transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            style={{ background: "linear-gradient(135deg, #14532D 0%, #16A34A 100%)", transitionDelay: "500ms" }}
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-5">
                <FaWarehouse className="text-white text-xl" />
              </div>
              <h3 className="font-bold text-white text-base mb-3">Ready to Join?</h3>
              <p className="text-green-100 text-sm leading-relaxed">Register your warehouse and become a key node in Pakistan's digital agricultural supply chain.</p>
            </div>
            <Link to="/register" className="mt-6 inline-flex items-center gap-2 bg-white text-jeoGreen font-bold px-5 py-3 rounded-xl text-sm hover:bg-green-50 transition-colors w-fit">
              Get Started <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Advantages ────────────────────────────────────────────── */
const advantages = [
  { icon: MdInventory,  title: "Smart Inventory Management",    desc: "Replace manual inventory tracking with a centralized digital system that provides complete stock visibility.", color: "#16A34A" },
  { icon: FaChartLine,  title: "Predictable Supply & Demand",   desc: "Gain insights into incoming harvest volumes and retailer demand to optimize storage utilization and planning.", color: "#F97316" },
  { icon: FaBoxOpen,    title: "Reduced Product Loss",          desc: "Improve inventory turnover and reduce spoilage through better coordination, scheduling, and monitoring.", color: "#3B82F6" },
  { icon: FaEye,        title: "Real-Time Warehouse Visibility", desc: "Access live inventory data, order status, dispatch schedules, and operational insights from a single dashboard.", color: "#A855F7" },
  { icon: FaCogs,       title: "Operational Efficiency",        desc: "Automate reporting, inventory updates, and dispatch management to save time and improve productivity.", color: "#14B8A6" },
  { icon: FaDollarSign, title: "Increased Profitability",       desc: "Optimize warehouse capacity, reduce downtime, and generate greater revenue through better supply chain integration.", color: "#F59E0B" },
];

function Advantages() {
  const [ref, visible] = useInView();
  return (
    <section className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">Why JeoKissan</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText">The JeoKissan Advantage for Warehouses</h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            Modernize your warehouse operations with digital tools built for Pakistan's agricultural ecosystem.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map(({ icon: Icon, title, desc, color }, i) => (
            <div
              key={title}
              className={`rounded-2xl p-7 border border-gray-100 bg-jeoBg transition-all duration-500 hover:-translate-y-1 hover:shadow-lg cursor-default ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-white shadow-sm">
                <Icon style={{ color, fontSize: 20 }} />
              </div>
              <h3 className="font-bold text-jeoText text-base mb-3 leading-snug">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Highlights ────────────────────────────────────────────── */
const highlights = [
  { icon: MdInventory,       label: "Digital Inventory Control",   color: "#16A34A", bg: "rgba(22,163,74,0.10)" },
  { icon: FaEye,             label: "Real-Time Stock Visibility",  color: "#F97316", bg: "rgba(249,115,22,0.10)" },
  { icon: MdQrCodeScanner,   label: "Quality Assurance",           color: "#3B82F6", bg: "rgba(59,130,246,0.10)" },
  { icon: MdLocalShipping,   label: "Faster Dispatch Operations",  color: "#A855F7", bg: "rgba(168,85,247,0.10)" },
  { icon: FaExclamationTriangle, label: "Reduced Spoilage",        color: "#14B8A6", bg: "rgba(20,184,166,0.10)" },
  { icon: FaChartBar,        label: "Better Capacity Planning",    color: "#F59E0B", bg: "rgba(245,158,11,0.10)" },
];

function Highlights() {
  const [ref, visible] = useInView();
  return (
    <section className="py-24 bg-jeoBg" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">Built for You</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText">Built for Modern Agricultural Warehousing</h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            Every feature is designed to help you store smarter, manage better, and deliver faster.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {highlights.map(({ icon: Icon, label, color, bg }, i) => (
            <div
              key={label}
              className={`rounded-2xl p-5 bg-white border border-gray-100 flex flex-col items-center text-center gap-3 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg cursor-default ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${i * 80}ms`, animation: visible ? `float ${2.5 + (i % 3) * 0.5}s ease-in-out infinite ${i * 0.3}s` : "none" }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: bg }}>
                <Icon style={{ color, fontSize: 20 }} />
              </div>
              <p className="text-xs font-bold text-jeoText leading-tight">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Process Flow ──────────────────────────────────────────── */
const steps = [
  { icon: FaBoxOpen,       label: "Receive Produce",         desc: "Accept bulk farm deliveries",          color: "#16A34A", bg: "rgba(22,163,74,0.10)" },
  { icon: FaCheckCircle,   label: "Quality Inspection",      desc: "Verify freshness & standards",         color: "#F97316", bg: "rgba(249,115,22,0.10)" },
  { icon: MdInventory,     label: "Inventory Registration",  desc: "Log stock in digital system",          color: "#3B82F6", bg: "rgba(59,130,246,0.10)" },
  { icon: FaWarehouse,     label: "Storage Management",      desc: "Monitor conditions & stock levels",    color: "#A855F7", bg: "rgba(168,85,247,0.10)" },
  { icon: FaShoppingCart,  label: "Order Processing",        desc: "Fulfill incoming retailer orders",     color: "#14B8A6", bg: "rgba(20,184,166,0.10)" },
  { icon: FaTruck,         label: "Dispatch to Retailers",   desc: "Schedule rider pickups & delivery",    color: "#F59E0B", bg: "rgba(245,158,11,0.10)" },
];

function ProcessFlow() {
  const [ref, visible] = useInView();
  return (
    <section className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">Workflow</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText">How Warehouses Power the Supply Chain</h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            A streamlined 6-step process keeping Pakistan's agricultural inventory moving seamlessly.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map(({ icon: Icon, label, desc, color, bg }, i) => (
            <div
              key={label}
              className={`relative rounded-2xl p-7 border border-gray-100 bg-jeoBg transition-all duration-500 hover:-translate-y-1 hover:shadow-lg cursor-default ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="absolute top-5 right-5 w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold text-white" style={{ background: color }}>
                {i + 1}
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: bg }}>
                <Icon style={{ color, fontSize: 20 }} />
              </div>
              <h3 className="font-bold text-jeoText text-base mb-2 leading-snug pr-8">{label}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Dashboard Showcase ────────────────────────────────────── */
const dashItems = [
  { icon: MdInventory,       label: "Inventory Tracking",         color: "#16A34A", bg: "rgba(22,163,74,0.08)" },
  { icon: FaThermometerHalf, label: "Storage Conditions",         color: "#F97316", bg: "rgba(249,115,22,0.08)" },
  { icon: FaCalendarAlt,     label: "Dispatch Scheduling",        color: "#3B82F6", bg: "rgba(59,130,246,0.08)" },
  { icon: FaShoppingCart,    label: "Order Management",           color: "#A855F7", bg: "rgba(168,85,247,0.08)" },
  { icon: FaClipboardList,   label: "Quality Control Reports",    color: "#14B8A6", bg: "rgba(20,184,166,0.08)" },
  { icon: MdAnalytics,       label: "Warehouse Analytics",        color: "#F59E0B", bg: "rgba(245,158,11,0.08)" },
];

function DashboardShowcase() {
  const [ref, visible] = useInView();
  return (
    <section className="py-24 bg-jeoBg" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">Dashboard</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText">Everything Managed From One Dashboard</h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            A unified command center giving warehouse managers complete visibility and control.
          </p>
        </div>

        <div className={`bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <div className="bg-jeoDark px-6 py-4 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-400" />
            <span className="w-3 h-3 rounded-full bg-yellow-400" />
            <span className="w-3 h-3 rounded-full bg-green-400" />
            <span className="ml-4 text-white/60 text-sm font-mono">warehouse.jeokissan.pk</span>
          </div>

          <div className="p-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {dashItems.map(({ icon: Icon, label, color, bg }, i) => (
                <div
                  key={label}
                  className="rounded-2xl p-5 border border-gray-100 bg-jeoBg flex items-center gap-4 hover:shadow-md transition-all cursor-default"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: bg }}>
                    <Icon style={{ color, fontSize: 20 }} />
                  </div>
                  <div>
                    <p className="font-semibold text-jeoText text-sm">{label}</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: color }} />
                      <p className="text-xs text-gray-400">Live & active</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── CTA ───────────────────────────────────────────────────── */
function CTA() {
  const [ref, visible] = useInView();
  return (
    <section className="py-24 bg-white" ref={ref}>
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div
          className={`rounded-3xl p-12 md:p-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ background: "linear-gradient(135deg, #14532D 0%, #16A34A 100%)" }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 mb-6" style={{ background: "rgba(255,255,255,0.10)" }}>
            <FaWarehouse className="text-green-300 text-xs" />
            <span className="text-green-200 text-xs font-semibold tracking-wide">For Warehouse Managers</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Store Smarter. Manage Better. Deliver Faster.
          </h2>
          <p className="text-green-100 text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Join JeoKissan's digital agricultural ecosystem and transform your warehouse into a modern supply chain hub powered by technology and real-time insights.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/register"
              className="group inline-flex items-center gap-2 bg-white text-jeoGreen font-bold px-8 py-4 rounded-xl text-base hover:bg-green-50 transition-all hover:-translate-y-0.5 shadow-lg"
            >
              Join the Ecosystem <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="mailto:Info@jeokissan.pk"
              className="inline-flex items-center gap-2 border border-white/30 text-white font-bold px-8 py-4 rounded-xl text-base hover:bg-white/10 transition-all hover:-translate-y-0.5"
              style={{ background: "rgba(255,255,255,0.08)" }}
            >
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="bg-white text-gray-900 pt-16 pb-8 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-12 border-b border-gray-200">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-jeoGreen rounded-lg flex items-center justify-center">
                <FaLeaf className="text-white text-sm" />
              </div>
              <span className="font-bold text-xl text-gray-900">Jeo<span className="text-jeoGreen">Kissan</span></span>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed mb-5">Pakistan's leading AgriTech platform connecting the entire agricultural supply chain.</p>
            <div className="flex gap-3">
              {[FaTwitter, FaLinkedin, FaFacebook, FaInstagram].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-jeoGreen hover:text-white transition-colors text-gray-700">
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              {["About Us", "How It Works", "Pricing", "Blog", "Careers"].map((l) => (
                <li key={l}><a href="#" className="hover:text-jeoGreen transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              {["Farmer Portal", "Retailer Dashboard", "Warehouse Management", "Rider App", "Admin Panel"].map((l) => (
                <li key={l}><a href="#" className="hover:text-jeoGreen transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex items-center gap-2"><FaMapMarkerAlt className="text-jeoGreen flex-shrink-0" /><span>Islamabad, Pakistan</span></li>
              <li className="flex items-center gap-2"><FaPhone className="text-jeoGreen flex-shrink-0" /><span>+92 312 8887449</span></li>
              <li className="flex items-center gap-2"><FaEnvelope className="text-jeoGreen flex-shrink-0" /><span>Info@jeokissan.pk</span></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-800">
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
export default function WarehousePage() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <Responsibilities />
      <Advantages />
      <Highlights />
      <ProcessFlow />
      <DashboardShowcase />
      <CTA />
      <Footer />
    </div>
  );
}
