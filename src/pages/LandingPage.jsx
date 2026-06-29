import { useEffect, useRef, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  FaTractor, FaWarehouse, FaMotorcycle, FaStore, FaUserShield,
  FaLeaf, FaChartLine, FaShieldAlt, FaStar, FaTwitter, FaLinkedin,
  FaFacebook, FaInstagram, FaArrowRight, FaCheckCircle,
  FaMapMarkerAlt, FaPhone, FaEnvelope, FaSearch, FaHeadset,
  FaCalendarAlt, FaChevronDown, FaSeedling, FaBell, FaExchangeAlt,
  FaSyncAlt, FaTruck, FaWallet, FaHandHoldingUsd, FaClock,
  FaStore as FaStoreIcon, FaBoxOpen, FaCreditCard, FaUnlink,
  FaTags, FaSmile, FaEye, FaBolt, FaThumbsUp,
  FaGraduationCap, FaRoute, FaMoneyBillWave, FaMobileAlt,
  FaBriefcase, FaLock, FaChartBar, FaDollarSign,
  FaDatabase, FaExclamationTriangle, FaCogs, FaPaperPlane,
  FaHandshake, FaUserTie, FaFax,
} from "react-icons/fa";
import {
  MdInventory, MdLocalShipping, MdPayment, MdAnalytics,
  MdStorefront, MdQrCodeScanner,
} from "react-icons/md";
import AnimatedCounter from "../components/AnimatedCounter";
import Navbar from "../components/Navbar";

function useInView(threshold = 0.12) {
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

/* ═══════════════════════════════════════════════════════════════
   HERO
═══════════════════════════════════════════════════════════════ */
const heroSlides = [
  { src: "/hero-bg.png", label: "Growing Fresh" },
  { src: "/slide3.png",  label: "Fresh Produce" },
];

function SupplyChainIllustration() {
  const nodes = [
    { icon: FaTractor,    label: "Farmer",    color: "#16A34A", bg: "rgba(22,163,74,0.18)" },
    { icon: FaWarehouse,  label: "Warehouse", color: "#F97316", bg: "rgba(249,115,22,0.18)" },
    { icon: FaMotorcycle, label: "Rider",     color: "#3B82F6", bg: "rgba(59,130,246,0.18)" },
    { icon: FaStore,      label: "Retailer",  color: "#A855F7", bg: "rgba(168,85,247,0.18)" },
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
      <div className="absolute left-0 top-0 rounded-xl px-3 py-2.5 border border-white/15 backdrop-blur-md flex items-center gap-2.5 shadow-xl" style={{ background: "rgba(255,255,255,0.12)", animation: "float 3s ease-in-out infinite" }}>
        <div className="w-7 h-7 rounded-lg bg-green-500/20 flex items-center justify-center flex-shrink-0"><MdInventory className="text-green-400 text-base" /></div>
        <div><p className="text-white text-xs font-semibold leading-tight">Live Inventory</p><p className="text-[10px]" style={{ color: "rgba(255,255,255,0.5)" }}>Updated real-time</p></div>
      </div>
      <div className="absolute right-0 top-1/2 -translate-y-1/2 rounded-xl px-3 py-2.5 border border-white/15 backdrop-blur-md flex items-center gap-2.5 shadow-xl" style={{ background: "rgba(255,255,255,0.12)", animation: "float 3s ease-in-out infinite 1s" }}>
        <div className="w-7 h-7 rounded-lg bg-blue-500/20 flex items-center justify-center flex-shrink-0"><MdLocalShipping className="text-blue-400 text-base" /></div>
        <div><p className="text-white text-xs font-semibold leading-tight">Real-Time Tracking</p><p className="text-[10px]" style={{ color: "rgba(255,255,255,0.5)" }}>GPS-enabled</p></div>
      </div>
      <div className="absolute left-0 bottom-0 rounded-xl px-3 py-2.5 border border-white/15 backdrop-blur-md flex items-center gap-2.5 shadow-xl" style={{ background: "rgba(255,255,255,0.12)", animation: "float 3s ease-in-out infinite 2s" }}>
        <div className="w-7 h-7 rounded-lg bg-purple-500/20 flex items-center justify-center flex-shrink-0"><MdPayment className="text-purple-400 text-base" /></div>
        <div><p className="text-white text-xs font-semibold leading-tight">Secure Payments</p><p className="text-[10px]" style={{ color: "rgba(255,255,255,0.5)" }}>Fully encrypted</p></div>
      </div>
    </div>
  );
}

function Hero() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const timer = setInterval(() => setCurrent((prev) => (prev + 1) % heroSlides.length), 5000);
    const fadeTimer = setTimeout(() => setLoaded(true), 100);
    return () => { clearInterval(timer); clearTimeout(fadeTimer); };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {heroSlides.map((slide, i) => (
        <div key={slide.src} className="absolute inset-0 bg-cover bg-center transition-opacity duration-1500" style={{ backgroundImage: `url('${slide.src}')`, opacity: i === current ? 1 : 0 }} />
      ))}
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(20,83,45,0.96) 0%, rgba(20,83,45,0.85) 45%, rgba(15,60,35,0.80) 100%)" }} />
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

      <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-16 w-full" style={{ opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(16px)", transition: "opacity 0.7s ease, transform 0.7s ease" }}>
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div className="text-white space-y-7 max-w-[600px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-green-400/30 px-4 py-1.5" style={{ background: "rgba(22,163,74,0.15)" }}>
              <FaLeaf className="text-green-400 text-xs" />
              <span className="text-green-300 text-xs font-semibold tracking-wide">Pakistan's Digital Agriculture Ecosystem</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.12] tracking-tight">
              Digitizing Agriculture,{" "}
              <span className="block" style={{ color: "#4ADE80" }}>Connecting Every</span>
              <span className="block">Stakeholder</span>
            </h1>
            <p className="text-base md:text-lg leading-relaxed max-w-[540px]" style={{ color: "rgba(255,255,255,0.72)" }}>
              Connecting farmers, retailers, warehouses, transporters, and consumers through one intelligent platform that digitizes the agricultural supply chain from farm to market.
            </p>
            <div className="flex flex-wrap gap-4 pt-1">
              <Link to="/register" className="group inline-flex items-center gap-2 px-8 py-4 text-white font-bold rounded-xl text-base transition-all duration-200 hover:-translate-y-0.5" style={{ background: "linear-gradient(135deg, #16A34A, #15803d)", boxShadow: "0 8px 32px rgba(22,163,74,0.35)" }}>
                Join the Ecosystem <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
              </Link>
              <button onClick={() => document.getElementById("stakeholders")?.scrollIntoView({ behavior: "smooth" })} className="inline-flex items-center gap-2 px-8 py-4 font-bold rounded-xl text-base border border-white/25 backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:-translate-y-0.5" style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.9)" }}>
                Explore Stakeholders
              </button>
            </div>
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
          <div className="hidden lg:flex items-center justify-center relative" style={{ minHeight: 420 }}>
            <SupplyChainIllustration />
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {heroSlides.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)} className={`transition-all duration-300 rounded-full ${i === current ? "w-6 h-2 bg-green-400" : "w-2 h-2 bg-white/30 hover:bg-white/60"}`} />
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   HOW IT WORKS
═══════════════════════════════════════════════════════════════ */
const howItWorksSteps = [
  { icon: FaTractor,    label: "Farmer",    color: "bg-green-50 text-jeoGreen border-green-100",   dot: "bg-jeoGreen",   points: ["Register your farm", "Update crop availability", "Receive secure financial receipts"] },
  { icon: FaWarehouse,  label: "Warehouse", color: "bg-amber-50 text-amber-600 border-amber-100",  dot: "bg-amber-500",  points: ["Manage inventory", "Store commodities", "Dispatch products efficiently"] },
  { icon: FaMotorcycle, label: "Rider",     color: "bg-blue-50 text-blue-600 border-blue-100",     dot: "bg-blue-500",   points: ["Receive delivery orders", "Pick up products", "Ensure safe transportation"] },
  { icon: FaStore,      label: "Retailer",  color: "bg-purple-50 text-purple-600 border-purple-100", dot: "bg-purple-500", points: ["Browse inventory", "Generate demand orders", "Receive fresh commodities"] },
  { icon: FaUserShield, label: "Admin",     color: "bg-red-50 text-red-600 border-red-100",        dot: "bg-red-500",    points: ["Manage operations", "Monitor logistics", "Control payments & transactions"] },
];

function HowItWorks() {
  const [ref, visible] = useInView();
  return (
    <section id="how-it-works" className="py-24 bg-jeoBg" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">How It Works</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText">A Seamless Agricultural Ecosystem</h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">We've transformed the traditional agricultural supply chain into a fully connected digital ecosystem.</p>
        </div>
        <div className="relative">
          <div className="hidden lg:block absolute top-14 left-0 right-0 h-0.5 bg-gradient-to-r from-jeoGreen via-blue-400 to-red-400 mx-24" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {howItWorksSteps.map(({ icon: Icon, label, color, dot, points }, i) => (
              <div key={label} className={`relative transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`} style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all h-full flex flex-col gap-4">
                  <div className="flex flex-col items-center text-center gap-3">
                    <div className={`w-14 h-14 rounded-2xl border-2 ${color} flex items-center justify-center shadow-sm`}><Icon className="text-2xl" /></div>
                    <h3 className="font-bold text-jeoText text-lg">{label}</h3>
                  </div>
                  <ul className="space-y-2">{points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-gray-500">
                      <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${dot}`} />{p}
                    </li>
                  ))}</ul>
                </div>
                {i < howItWorksSteps.length - 1 && (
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

/* ═══════════════════════════════════════════════════════════════
   BENEFITS
═══════════════════════════════════════════════════════════════ */
const benefits = [
  { icon: FaLeaf,      title: "Direct Farm-to-Retailer Connectivity",    desc: "Digitally connect farmers and retailers while eliminating unnecessary middlemen, ensuring maximum value for all stakeholders.", color: "text-jeoGreen bg-green-50" },
  { icon: FaChartLine, title: "Route & Process Optimization",            desc: "Reduce delays, spoilage, and operational costs while improving delivery efficiency through intelligent route planning.",           color: "text-blue-600 bg-blue-50" },
  { icon: FaShieldAlt, title: "Transparent Pricing & Secure Payments",   desc: "Ensure trust through transparent pricing mechanisms and secure financial transactions with real-time tracking.",                   color: "text-jeoOrange bg-orange-50" },
];

function Benefits() {
  const [ref, visible] = useInView();
  return (
    <section id="benefits" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">Why JeoKissan</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText">Why Choose JeoKissan?</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map(({ icon: Icon, title, desc, color }, i) => (
            <div key={title} className={`group p-8 rounded-2xl border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ transitionDelay: `${i * 120}ms` }}>
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${color}`}><Icon className="text-2xl" /></div>
              <h3 className="text-xl font-bold text-jeoText mb-3">{title}</h3>
              <p className="text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   STAKEHOLDERS
═══════════════════════════════════════════════════════════════ */

/* ── Admin ─────────────────────────────────────────────────── */
const adminResponsibilities = [
  { icon: FaShieldAlt,      title: "Ecosystem Regulation & Control",    desc: "The admin continuously manages the agricultural supply chain, monitors system health, and ensures stakeholders follow operational guidelines.", color: "#16A34A", bg: "rgba(22,163,74,0.08)", border: "rgba(22,163,74,0.2)" },
  { icon: FaTruck,          title: "Resource & Order Allocation",       desc: "Admins assign farms according to commodity requirements and allocate riders to delivery routes to ensure efficient fulfillment.", color: "#F97316", bg: "rgba(249,115,22,0.08)", border: "rgba(249,115,22,0.2)" },
  { icon: FaMoneyBillWave,  title: "Financial Flow Management",         desc: "Admins monitor financial transactions throughout the ecosystem to ensure timely and fair payments for all stakeholders.", color: "#3B82F6", bg: "rgba(59,130,246,0.08)", border: "rgba(59,130,246,0.2)" },
  { icon: FaChartLine,      title: "Real-Time Tracking & Fulfillment",  desc: "The admin dashboard provides complete visibility into order fulfillment, from crop registration to final delivery.", color: "#A855F7", bg: "rgba(168,85,247,0.08)", border: "rgba(168,85,247,0.2)" },
  { icon: FaHeadset,        title: "Stakeholder Support & Problem Solving", desc: "Admins serve as the central support hub, resolving logistics issues, inventory challenges, and stakeholder concerns.", color: "#14B8A6", bg: "rgba(20,184,166,0.08)", border: "rgba(20,184,166,0.2)" },
];

function AdminSection() {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`grid lg:grid-cols-2 gap-16 items-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-red-200 px-4 py-1.5 mb-5" style={{ background: "rgba(239,68,68,0.08)" }}>
              <FaShieldAlt className="text-red-500 text-xs" />
              <span className="text-red-500 text-xs font-semibold tracking-wide uppercase">Admin</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-extrabold text-jeoText mb-4">The Architects of a <span className="text-jeoGreen">Seamless Supply Chain</span></h3>
            <p className="text-gray-500 leading-relaxed mb-6">The Central Command of JeoKissan acts as the brain of the entire platform. Our Admin team leverages advanced technology, secure dashboards, and real-time visibility to ensure every transaction, delivery, and stakeholder interaction runs smoothly.</p>
            <Link to="/register" className="inline-flex items-center gap-2 px-6 py-3 text-white font-bold rounded-xl text-sm transition-all hover:-translate-y-0.5" style={{ background: "linear-gradient(135deg, #16A34A, #15803d)", boxShadow: "0 6px 20px rgba(22,163,74,0.30)" }}>
              Join as Admin <FaArrowRight className="text-xs" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[{ icon: FaShieldAlt, label: "Platform Control", color: "#EF4444", bg: "rgba(239,68,68,0.08)" }, { icon: MdAnalytics, label: "Real-Time Analytics", color: "#F97316", bg: "rgba(249,115,22,0.08)" }, { icon: FaMoneyBillWave, label: "Financial Oversight", color: "#3B82F6", bg: "rgba(59,130,246,0.08)" }, { icon: FaHeadset, label: "Stakeholder Support", color: "#A855F7", bg: "rgba(168,85,247,0.08)" }].map(({ icon: Icon, label, color, bg }) => (
              <div key={label} className="rounded-2xl p-5 border border-gray-100 bg-jeoBg flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: bg }}>
                  <Icon style={{ color, fontSize: 18 }} />
                </div>
                <p className="text-sm font-semibold text-jeoText">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {adminResponsibilities.map(({ icon: Icon, title, desc, color, bg, border }, i) => (
            <div key={title} className={`rounded-2xl p-7 border bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-xl ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ borderColor: border, transitionDelay: `${i * 80}ms`, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: bg }}><Icon style={{ color, fontSize: 22 }} /></div>
              <h4 className="font-bold text-jeoText text-base mb-3 leading-snug">{title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
          <div className={`rounded-2xl p-7 flex flex-col justify-between transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ background: "linear-gradient(135deg, #14532D 0%, #16A34A 100%)", transitionDelay: "400ms" }}>
            <div>
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-5"><FaShieldAlt className="text-white text-xl" /></div>
              <h4 className="font-bold text-white text-base mb-3">Ready to Take Command?</h4>
              <p className="text-green-100 text-sm leading-relaxed">Join the JeoKissan admin team and drive Pakistan's agricultural revolution forward.</p>
            </div>
            <Link to="/register" className="mt-6 inline-flex items-center gap-2 bg-white text-jeoGreen font-bold px-5 py-3 rounded-xl text-sm hover:bg-green-50 transition-colors w-fit">Get Started <FaArrowRight className="text-xs" /></Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Farmer ─────────────────────────────────────────────────── */
const farmerResponsibilities = [
  { icon: FaSeedling,    title: "Advance Crop Registration",         desc: "Register crops early to improve harvest scheduling, demand forecasting, and market visibility.",                                  color: "#16A34A", bg: "rgba(22,163,74,0.08)", border: "rgba(22,163,74,0.2)" },
  { icon: FaBell,        title: "Seamless Collection Coordination",  desc: "Receive digital collection notifications directly on your phone so produce can be collected at peak quality without delays.",    color: "#F97316", bg: "rgba(249,115,22,0.08)", border: "rgba(249,115,22,0.2)" },
  { icon: FaExchangeAlt, title: "Transparent Produce Transfer",      desc: "Transfer produce through verified quality checks, ensuring fair evaluation and transparent pricing for every harvest.",          color: "#3B82F6", bg: "rgba(59,130,246,0.08)", border: "rgba(59,130,246,0.2)" },
  { icon: FaSyncAlt,     title: "Continuous Harvest Updates",        desc: "Keep harvest information updated so JeoKissan can forecast future demand and secure potential buyers before harvesting begins.",   color: "#A855F7", bg: "rgba(168,85,247,0.08)", border: "rgba(168,85,247,0.2)" },
];
const farmerAdvantages = [
  { icon: FaTruck,           title: "Efficient Collection & Logistics",  desc: "We collect produce directly from your farm, reducing transportation costs and dependence on middlemen.",        color: "#16A34A" },
  { icon: FaShieldAlt,       title: "Fair & Protected Returns",          desc: "Transparent pricing mechanisms protect farmers from market volatility and ensure fair compensation.",             color: "#F97316" },
  { icon: FaWallet,          title: "Secure & Flexible Payments",        desc: "Receive payments through your preferred method — cash, bank transfer, or mobile wallet.",                        color: "#3B82F6" },
  { icon: FaSeedling,        title: "Agronomy Support & Micro-Credits",  desc: "Access expert agricultural guidance, micro-credit programs, and farming supplies through JK Mall.",             color: "#A855F7" },
];

function FarmerSection() {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} className="py-20 bg-jeoBg">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`grid lg:grid-cols-2 gap-16 items-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="order-2 lg:order-1 grid grid-cols-2 gap-4">
            {[{ icon: FaSeedling, label: "Crop Registration", color: "#16A34A", bg: "rgba(22,163,74,0.08)" }, { icon: FaBell, label: "Collection Alerts", color: "#F97316", bg: "rgba(249,115,22,0.08)" }, { icon: FaWallet, label: "Digital Payments", color: "#3B82F6", bg: "rgba(59,130,246,0.08)" }, { icon: FaChartLine, label: "Demand Forecasting", color: "#A855F7", bg: "rgba(168,85,247,0.08)" }].map(({ icon: Icon, label, color, bg }) => (
              <div key={label} className="rounded-2xl p-5 border border-gray-100 bg-white flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: bg }}><Icon style={{ color, fontSize: 18 }} /></div>
                <p className="text-sm font-semibold text-jeoText">{label}</p>
              </div>
            ))}
          </div>
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-green-200 px-4 py-1.5 mb-5" style={{ background: "rgba(22,163,74,0.08)" }}>
              <FaTractor className="text-jeoGreen text-xs" />
              <span className="text-jeoGreen text-xs font-semibold tracking-wide uppercase">Farmer</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-extrabold text-jeoText mb-4">Empowering the <span className="text-jeoGreen">Roots of Our</span> Ecosystem</h3>
            <p className="text-gray-500 leading-relaxed mb-6">Farmers are the heart of JeoKissan. We built this ecosystem to protect your hard work, eliminate market exploitation, improve profitability, and connect you directly with buyers through a transparent digital supply chain.</p>
            <Link to="/register" className="inline-flex items-center gap-2 px-6 py-3 text-white font-bold rounded-xl text-sm transition-all hover:-translate-y-0.5" style={{ background: "linear-gradient(135deg, #16A34A, #15803d)", boxShadow: "0 6px 20px rgba(22,163,74,0.30)" }}>
              Join as Farmer <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {farmerResponsibilities.map(({ icon: Icon, title, desc, color, bg, border }, i) => (
            <div key={title} className={`rounded-2xl p-7 border bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-xl ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ borderColor: border, transitionDelay: `${i * 80}ms`, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: bg }}><Icon style={{ color, fontSize: 22 }} /></div>
              <h4 className="font-bold text-jeoText text-base mb-3 leading-snug">{title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {farmerAdvantages.map(({ icon: Icon, title, desc, color }, i) => (
            <div key={title} className={`rounded-2xl p-7 border border-gray-100 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-lg ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ transitionDelay: `${200 + i * 80}ms` }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: `${color}14` }}><Icon style={{ color, fontSize: 20 }} /></div>
              <h4 className="font-bold text-jeoText text-base mb-3 leading-snug">{title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Retailer ───────────────────────────────────────────────── */
const retailerResponsibilities = [
  { icon: MdStorefront,   title: "Digital Store Registration",       desc: "Register your retail store on JeoKissan and gain immediate access to a nationwide network of verified farmers, warehouses, and suppliers.", color: "#16A34A", bg: "rgba(22,163,74,0.08)", border: "rgba(22,163,74,0.2)" },
  { icon: FaEye,          title: "Live Inventory & Demand Generation", desc: "Browse real-time inventory availability, monitor supply trends, and create demand orders based on customer needs.",                   color: "#F97316", bg: "rgba(249,115,22,0.08)", border: "rgba(249,115,22,0.2)" },
  { icon: FaCheckCircle,  title: "Delivery Verification",            desc: "Verify the quality and quantity of incoming produce upon delivery to ensure all products meet your retail standards.",                       color: "#3B82F6", bg: "rgba(59,130,246,0.08)", border: "rgba(59,130,246,0.2)" },
  { icon: FaCreditCard,   title: "Streamlined Payments",             desc: "Complete secure digital transactions, manage delivery receipts, and process payments efficiently through the JeoKissan platform.",          color: "#A855F7", bg: "rgba(168,85,247,0.08)", border: "rgba(168,85,247,0.2)" },
];
const retailerAdvantages = [
  { icon: FaUnlink,     title: "Freedom from Traditional Markets",  desc: "Eliminate dependence on overcrowded wholesale markets, middlemen, and complex procurement processes.",          color: "#16A34A" },
  { icon: FaSeedling,   title: "Direct Farm-to-Retail Connectivity", desc: "Source fresh produce directly from verified farms, reducing supply chain layers and lowering procurement costs.", color: "#F97316" },
  { icon: FaBoxOpen,    title: "Reduced Spoilage & Longer Shelf Life", desc: "Faster logistics and optimized delivery routes ensure fresher products with longer shelf life.",               color: "#3B82F6" },
  { icon: FaWarehouse,  title: "Predictable Inventory Supply",      desc: "Access real-time inventory visibility and demand forecasting for better purchasing and stock planning.",           color: "#A855F7" },
  { icon: FaTags,       title: "Competitive Pricing",               desc: "Benefit from transparent pricing structures that reduce unnecessary markups and improve profit margins.",          color: "#14B8A6" },
  { icon: FaSmile,      title: "Consumer Trust & Satisfaction",     desc: "Deliver fresher products to customers while offering better pricing and consistent availability.",                 color: "#F59E0B" },
];

function RetailerSection() {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`grid lg:grid-cols-2 gap-16 items-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 px-4 py-1.5 mb-5" style={{ background: "rgba(168,85,247,0.08)" }}>
              <FaStore className="text-purple-500 text-xs" />
              <span className="text-purple-500 text-xs font-semibold tracking-wide uppercase">Retailer</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-extrabold text-jeoText mb-4">Connecting Fresh Produce <span className="text-jeoGreen">Directly to</span> Your Shelves</h3>
            <p className="text-gray-500 leading-relaxed mb-6">As a retailer, you are the bridge between agriculture and consumers. JeoKissan helps you overcome inventory uncertainty, pricing fluctuations, and supply chain inefficiencies through a transparent digital marketplace.</p>
            <Link to="/register" className="inline-flex items-center gap-2 px-6 py-3 text-white font-bold rounded-xl text-sm transition-all hover:-translate-y-0.5" style={{ background: "linear-gradient(135deg, #16A34A, #15803d)", boxShadow: "0 6px 20px rgba(22,163,74,0.30)" }}>
              Join as Retailer <FaArrowRight className="text-xs" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[{ icon: MdStorefront, label: "Digital Storefront", color: "#16A34A", bg: "rgba(22,163,74,0.08)" }, { icon: FaEye, label: "Live Inventory", color: "#F97316", bg: "rgba(249,115,22,0.08)" }, { icon: FaBolt, label: "Faster Deliveries", color: "#3B82F6", bg: "rgba(59,130,246,0.08)" }, { icon: FaTags, label: "Transparent Pricing", color: "#A855F7", bg: "rgba(168,85,247,0.08)" }].map(({ icon: Icon, label, color, bg }) => (
              <div key={label} className="rounded-2xl p-5 border border-gray-100 bg-jeoBg flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: bg }}><Icon style={{ color, fontSize: 18 }} /></div>
                <p className="text-sm font-semibold text-jeoText">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {retailerResponsibilities.map(({ icon: Icon, title, desc, color, bg, border }, i) => (
            <div key={title} className={`rounded-2xl p-7 border bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-xl ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ borderColor: border, transitionDelay: `${i * 80}ms`, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: bg }}><Icon style={{ color, fontSize: 22 }} /></div>
              <h4 className="font-bold text-jeoText text-base mb-3 leading-snug">{title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {retailerAdvantages.map(({ icon: Icon, title, desc, color }, i) => (
            <div key={title} className={`rounded-2xl p-7 border border-gray-100 bg-jeoBg transition-all duration-500 hover:-translate-y-1 hover:shadow-lg ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ transitionDelay: `${200 + i * 80}ms` }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-white shadow-sm"><Icon style={{ color, fontSize: 20 }} /></div>
              <h4 className="font-bold text-jeoText text-base mb-3 leading-snug">{title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Rider ──────────────────────────────────────────────────── */
const riderResponsibilities = [
  { icon: FaBell,           title: "Managing Assigned Orders",       desc: "Receive real-time notifications for collections and deliveries through the JeoKissan mobile platform and complete assigned routes on schedule.", color: "#16A34A", bg: "rgba(22,163,74,0.08)", border: "rgba(22,163,74,0.2)" },
  { icon: FaCheckCircle,    title: "Quality-Assured Collection",     desc: "Verify produce quality at farms and warehouses according to JeoKissan SOPs before collection and transportation.",                              color: "#F97316", bg: "rgba(249,115,22,0.08)", border: "rgba(249,115,22,0.2)" },
  { icon: FaDatabase,       title: "Digital Receipt Management",     desc: "Submit digital collection receipts immediately after pickup and finalize delivery documentation after successful drop-off.",                       color: "#3B82F6", bg: "rgba(59,130,246,0.08)", border: "rgba(59,130,246,0.2)" },
  { icon: FaTruck,          title: "Retailer & Consumer Delivery",   desc: "Deliver the correct quantity and quality of produce safely while following optimized route instructions and delivery schedules.",               color: "#A855F7", bg: "rgba(168,85,247,0.08)", border: "rgba(168,85,247,0.2)" },
];
const riderAdvantages = [
  { icon: FaGraduationCap,  title: "Professional Training",          desc: "Receive comprehensive training covering digital documentation, quality assurance procedures, and communication skills.", color: "#16A34A" },
  { icon: FaRoute,          title: "Smart Route Optimization",       desc: "Use intelligent route planning technology that reduces travel time, lowers fuel costs, and increases efficiency.",        color: "#F97316" },
  { icon: FaMoneyBillWave,  title: "Fair & Guaranteed Compensation", desc: "Submit transportation bills digitally and receive timely, transparent, and fair compensation.",                          color: "#3B82F6" },
  { icon: FaMobileAlt,      title: "Technology-Powered Operations",  desc: "Access real-time assignments, navigation support, delivery tracking, and communication tools on mobile.",               color: "#A855F7" },
  { icon: FaBriefcase,      title: "Consistent Work Opportunities",  desc: "Benefit from a growing logistics network that provides reliable delivery assignments throughout the ecosystem.",          color: "#14B8A6" },
  { icon: FaHeadset,        title: "Field Support & Assistance",     desc: "Receive support from the JeoKissan administration team whenever operational challenges arise.",                           color: "#F59E0B" },
];

function RiderSection() {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} className="py-20 bg-jeoBg">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`grid lg:grid-cols-2 gap-16 items-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="order-2 lg:order-1 grid grid-cols-2 gap-4">
            {[{ icon: FaBell, label: "Real-Time Assignments", color: "#16A34A", bg: "rgba(22,163,74,0.08)" }, { icon: FaRoute, label: "Smart Route Planning", color: "#F97316", bg: "rgba(249,115,22,0.08)" }, { icon: FaLock, label: "Secure Payments", color: "#3B82F6", bg: "rgba(59,130,246,0.08)" }, { icon: FaHeadset, label: "Professional Support", color: "#A855F7", bg: "rgba(168,85,247,0.08)" }].map(({ icon: Icon, label, color, bg }) => (
              <div key={label} className="rounded-2xl p-5 border border-gray-100 bg-white flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: bg }}><Icon style={{ color, fontSize: 18 }} /></div>
                <p className="text-sm font-semibold text-jeoText">{label}</p>
              </div>
            ))}
          </div>
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 px-4 py-1.5 mb-5" style={{ background: "rgba(59,130,246,0.08)" }}>
              <FaMotorcycle className="text-blue-500 text-xs" />
              <span className="text-blue-500 text-xs font-semibold tracking-wide uppercase">Rider</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-extrabold text-jeoText mb-4">The Engines of Our <span className="text-jeoGreen">Digital Supply</span> Chain</h3>
            <p className="text-gray-500 leading-relaxed mb-6">Riders are the vital connection between JeoKissan's digital platform and the physical world. They ensure fresh produce moves safely and efficiently between farms, warehouses, retailers, and consumers.</p>
            <Link to="/register" className="inline-flex items-center gap-2 px-6 py-3 text-white font-bold rounded-xl text-sm transition-all hover:-translate-y-0.5" style={{ background: "linear-gradient(135deg, #16A34A, #15803d)", boxShadow: "0 6px 20px rgba(22,163,74,0.30)" }}>
              Join as Rider <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {riderResponsibilities.map(({ icon: Icon, title, desc, color, bg, border }, i) => (
            <div key={title} className={`rounded-2xl p-7 border bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-xl ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ borderColor: border, transitionDelay: `${i * 80}ms`, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: bg }}><Icon style={{ color, fontSize: 22 }} /></div>
              <h4 className="font-bold text-jeoText text-base mb-3 leading-snug">{title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {riderAdvantages.map(({ icon: Icon, title, desc, color }, i) => (
            <div key={title} className={`rounded-2xl p-7 border border-gray-100 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-lg ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ transitionDelay: `${200 + i * 80}ms` }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: `${color}14` }}><Icon style={{ color, fontSize: 20 }} /></div>
              <h4 className="font-bold text-jeoText text-base mb-3 leading-snug">{title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Warehouse ──────────────────────────────────────────────── */
const warehouseResponsibilities = [
  { icon: FaWarehouse,  title: "Facility Registration & Integration", desc: "Register your warehouse within JeoKissan and become part of a nationwide supply chain capable of receiving and managing bulk produce.", color: "#16A34A", bg: "rgba(22,163,74,0.08)", border: "rgba(22,163,74,0.2)" },
  { icon: MdInventory,  title: "Precision Inventory Management",      desc: "Track incoming and outgoing inventory accurately using digital tools to ensure optimal stock levels and continuous availability.",       color: "#F97316", bg: "rgba(249,115,22,0.08)", border: "rgba(249,115,22,0.2)" },
  { icon: FaCheckCircle,title: "Quality Checks & Compliance",         desc: "Perform quality inspections before dispatching products to retailers and ensure all produce meets freshness and packaging standards.",      color: "#3B82F6", bg: "rgba(59,130,246,0.08)", border: "rgba(59,130,246,0.2)" },
  { icon: FaTruck,      title: "Dispatch & Delivery Scheduling",      desc: "Coordinate with riders and logistics teams to ensure timely dispatches and efficient fulfillment of retailer orders.",                     color: "#A855F7", bg: "rgba(168,85,247,0.08)", border: "rgba(168,85,247,0.2)" },
  { icon: FaChartBar,   title: "Comprehensive Digital Reporting",     desc: "Maintain real-time records of inventory levels, storage conditions, shipments, and warehouse operations through the JeoKissan dashboard.", color: "#14B8A6", bg: "rgba(20,184,166,0.08)", border: "rgba(20,184,166,0.2)" },
];
const warehouseAdvantages = [
  { icon: MdInventory,  title: "Smart Inventory Management",   desc: "Replace manual inventory tracking with a centralized digital system that provides complete stock visibility.",  color: "#16A34A" },
  { icon: FaChartLine,  title: "Predictable Supply & Demand",  desc: "Gain insights into incoming harvest volumes and retailer demand to optimize storage utilization.",              color: "#F97316" },
  { icon: FaBoxOpen,    title: "Reduced Product Loss",         desc: "Improve inventory turnover and reduce spoilage through better coordination, scheduling, and monitoring.",        color: "#3B82F6" },
  { icon: FaEye,        title: "Real-Time Warehouse Visibility", desc: "Access live inventory data, order status, dispatch schedules, and operational insights from a single dashboard.", color: "#A855F7" },
  { icon: FaCogs,       title: "Operational Efficiency",       desc: "Automate reporting, inventory updates, and dispatch management to save time and improve productivity.",          color: "#14B8A6" },
  { icon: FaDollarSign, title: "Increased Profitability",      desc: "Optimize warehouse capacity and generate greater revenue through better supply chain integration.",              color: "#F59E0B" },
];

function WarehouseSection() {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`grid lg:grid-cols-2 gap-16 items-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 px-4 py-1.5 mb-5" style={{ background: "rgba(245,158,11,0.08)" }}>
              <FaWarehouse className="text-amber-500 text-xs" />
              <span className="text-amber-500 text-xs font-semibold tracking-wide uppercase">Warehouse</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-extrabold text-jeoText mb-4">The Guardians of Quality, <span className="text-jeoGreen">Storage,</span> and Supply</h3>
            <p className="text-gray-500 leading-relaxed mb-6">Warehouses are a critical pillar of the JeoKissan ecosystem. They ensure safe storage, quality preservation, inventory control, and efficient distribution of agricultural products, creating stability throughout the supply chain.</p>
            <Link to="/register" className="inline-flex items-center gap-2 px-6 py-3 text-white font-bold rounded-xl text-sm transition-all hover:-translate-y-0.5" style={{ background: "linear-gradient(135deg, #16A34A, #15803d)", boxShadow: "0 6px 20px rgba(22,163,74,0.30)" }}>
              Join as Warehouse Manager <FaArrowRight className="text-xs" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[{ icon: MdInventory, label: "Digital Inventory", color: "#16A34A", bg: "rgba(22,163,74,0.08)" }, { icon: FaEye, label: "Stock Visibility", color: "#F97316", bg: "rgba(249,115,22,0.08)" }, { icon: MdQrCodeScanner, label: "Quality Assurance", color: "#3B82F6", bg: "rgba(59,130,246,0.08)" }, { icon: MdLocalShipping, label: "Fast Dispatch", color: "#A855F7", bg: "rgba(168,85,247,0.08)" }].map(({ icon: Icon, label, color, bg }) => (
              <div key={label} className="rounded-2xl p-5 border border-gray-100 bg-jeoBg flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: bg }}><Icon style={{ color, fontSize: 18 }} /></div>
                <p className="text-sm font-semibold text-jeoText">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {warehouseResponsibilities.map(({ icon: Icon, title, desc, color, bg, border }, i) => (
            <div key={title} className={`rounded-2xl p-7 border bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-xl ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ borderColor: border, transitionDelay: `${i * 80}ms`, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: bg }}><Icon style={{ color, fontSize: 22 }} /></div>
              <h4 className="font-bold text-jeoText text-base mb-3 leading-snug">{title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
          <div className={`rounded-2xl p-7 flex flex-col justify-between transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ background: "linear-gradient(135deg, #14532D 0%, #16A34A 100%)", transitionDelay: "400ms" }}>
            <div>
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-5"><FaWarehouse className="text-white text-xl" /></div>
              <h4 className="font-bold text-white text-base mb-3">Ready to Join?</h4>
              <p className="text-green-100 text-sm leading-relaxed">Register your warehouse and become a key node in Pakistan's digital agricultural supply chain.</p>
            </div>
            <Link to="/register" className="mt-6 inline-flex items-center gap-2 bg-white text-jeoGreen font-bold px-5 py-3 rounded-xl text-sm hover:bg-green-50 transition-colors w-fit">Get Started <FaArrowRight className="text-xs" /></Link>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {warehouseAdvantages.map(({ icon: Icon, title, desc, color }, i) => (
            <div key={title} className={`rounded-2xl p-7 border border-gray-100 bg-jeoBg transition-all duration-500 hover:-translate-y-1 hover:shadow-lg ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ transitionDelay: `${200 + i * 80}ms` }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-white shadow-sm"><Icon style={{ color, fontSize: 20 }} /></div>
              <h4 className="font-bold text-jeoText text-base mb-3 leading-snug">{title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Stakeholders Wrapper ───────────────────────────────────── */
const stakeholderTabs = [
  { id: "admin",     label: "Admin",     icon: FaShieldAlt,  color: "#EF4444" },
  { id: "farmer",    label: "Farmer",    icon: FaTractor,    color: "#16A34A" },
  { id: "retailer",  label: "Retailer",  icon: FaStore,      color: "#A855F7" },
  { id: "rider",     label: "Rider",     icon: FaMotorcycle, color: "#3B82F6" },
  { id: "warehouse", label: "Warehouse", icon: FaWarehouse,  color: "#F97316" },
];

const stakeholderCards = [
  {
    id: "admin",
    label: "Admin",
    icon: FaUserShield,
    color: "#EF4444",
    bg: "rgba(239,68,68,0.08)",
    border: "rgba(239,68,68,0.2)",
    badge: "bg-red-50 text-red-500 border-red-100",
    desc: "Central command managing the entire ecosystem — overseeing operations, finances, and all stakeholder activity.",
    points: ["Platform regulation", "Resource allocation", "Financial oversight", "Stakeholder support"],
  },
  {
    id: "farmer",
    label: "Farmer",
    icon: FaTractor,
    color: "#16A34A",
    bg: "rgba(22,163,74,0.08)",
    border: "rgba(22,163,74,0.2)",
    badge: "bg-green-50 text-green-600 border-green-100",
    desc: "The heart of JeoKissan — registering crops, transferring produce, and receiving fair transparent payments.",
    points: ["Crop registration", "Digital payments", "Demand forecasting", "Collection alerts"],
  },
  {
    id: "retailer",
    label: "Retailer",
    icon: FaStore,
    color: "#A855F7",
    bg: "rgba(168,85,247,0.08)",
    border: "rgba(168,85,247,0.2)",
    badge: "bg-purple-50 text-purple-600 border-purple-100",
    desc: "Bridging fresh produce to consumers — browsing live inventory, placing orders, and verifying deliveries.",
    points: ["Live inventory access", "Direct farm sourcing", "Demand orders", "Delivery verification"],
  },
  {
    id: "rider",
    label: "Rider",
    icon: FaMotorcycle,
    color: "#3B82F6",
    bg: "rgba(59,130,246,0.08)",
    border: "rgba(59,130,246,0.2)",
    badge: "bg-blue-50 text-blue-600 border-blue-100",
    desc: "The logistics engine — collecting from farms, delivering to retailers, and maintaining the supply chain's flow.",
    points: ["Real-time assignments", "Route optimisation", "Digital receipts", "Field support"],
  },
  {
    id: "warehouse",
    label: "Warehouse",
    icon: FaWarehouse,
    color: "#F97316",
    bg: "rgba(249,115,22,0.08)",
    border: "rgba(249,115,22,0.2)",
    badge: "bg-orange-50 text-orange-500 border-orange-100",
    desc: "Safe storage and smart dispatch — managing bulk inventory, quality checks, and efficient product distribution.",
    points: ["Inventory management", "Quality assurance", "Dispatch scheduling", "Digital reporting"],
  },
];

function Stakeholders() {
  const [ref, visible] = useInView();
  return (
    <section id="stakeholders">
      {/* ── Section header ── */}
      <div className="py-24 bg-white" ref={ref}>
        <div className="max-w-7xl mx-auto px-6">
          <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">Our Stakeholders</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText">
              Everyone Has a Role in the Ecosystem
            </h2>
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto leading-relaxed">
              Five stakeholder groups, one connected platform — each playing a vital role in
              Pakistan's digital agricultural supply chain.
            </p>
          </div>

          {/* ── Cards grid ── */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {stakeholderCards.map(({ id, label, icon: Icon, color, bg, border, badge, desc, points }, i) => (
              <div
                key={id}
                className={`group relative rounded-2xl bg-white border p-7 flex flex-col gap-5 cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                style={{ borderColor: border, transitionDelay: `${i * 90}ms`, boxShadow: "0 1px 6px rgba(0,0,0,0.06)" }}
                onClick={() => document.getElementById(`stakeholder-${id}`)?.scrollIntoView({ behavior: "smooth" })}
              >
                {/* Top accent bar */}
                <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl transition-all duration-300 group-hover:h-1.5" style={{ background: color }} />

                {/* Icon + badge */}
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: bg }}>
                    <Icon style={{ color, fontSize: 26 }} />
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${badge}`}>
                    {label}
                  </span>
                </div>

                {/* Title & desc */}
                <div>
                  <h3 className="font-extrabold text-jeoText text-lg mb-2 leading-snug">{label}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>

                {/* Key points */}
                <ul className="space-y-1.5 mt-auto">
                  {points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-xs text-gray-500">
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: color }} />
                      {p}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <div className="flex items-center gap-1.5 text-sm font-bold transition-all group-hover:gap-2.5" style={{ color }}>
                  Explore {label} <FaArrowRight className="text-xs" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div id="stakeholder-admin"><AdminSection /></div>
      <div id="stakeholder-farmer"><FarmerSection /></div>
      <div id="stakeholder-retailer"><RetailerSection /></div>
      <div id="stakeholder-rider"><RiderSection /></div>
      <div id="stakeholder-warehouse"><WarehouseSection /></div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   FAQ
═══════════════════════════════════════════════════════════════ */
const faqs = [
  { q: "What is JeoKissan?", a: "JeoKissan is a modern agricultural system that tackles problems in the supply chain, like inefficiencies and gaps. It uses advanced technology and smart management solutions to connect every stakeholder from farm to consumer." },
  { q: "What is the core mission of JeoKissan?", a: "Our mission is to boost profitability for everyone, especially farmers. We aim to cut out unnecessary steps and reduce reliance on middlemen. By doing this, we deliver greater value to the end consumer." },
  { q: "Who can join the JeoKissan platform?", a: "Our ecosystem is built for many stakeholders: Admins, Farmers, Retailers, Riders, Warehouse Managers, Bulk Break Distributors, Consumers, Agri Store Owners, and Microfinance Banks." },
  { q: "Where is JeoKissan headquartered?", a: "Our corporate office is on the 3rd Floor, Plaza No. 1 Acantilado Commercial, Bahria Town, Phase 7, Rawalpindi, Islamabad Capital Territory." },
  { q: "Is the JeoKissan app easy to use for people outside of cities?", a: "Yes, we offer a simple mobile interface specifically designed for rural areas. The platform supports regional languages to ensure accessibility for all users regardless of location." },
  { q: "Is my data and account secure?", a: "Absolutely. We offer secure dashboard access based on user roles using JSON Web Tokens (JWT) along with email and password authentication. All our endpoints are fully secured." },
  { q: "How much does it cost to use the platform?", a: "The system provides a free plan, controlled and managed by an admin. Users can get started at no cost and upgrade as their needs grow." },
  { q: "Are there premium features available?", a: "Yes. Premium plans let users create their own websites, connect with the JeoKissan app, and interact with other web stakeholders in the ecosystem." },
  { q: "Can I track produce as it moves through the supply chain?", a: "Yes, our system tracks the entire journey from farm to retailer and consumer. This ensures full accountability and maintains quality control at every step." },
  { q: "Does JeoKissan provide market trends and data?", a: "We give stakeholders real-time insights on demand and supply — including trends, availability, and pricing forecasts — so you can plan better without oversupplying or facing shortages." },
  { q: "How does JeoKissan help farmers make more money?", a: "We connect farmers directly with retailers online, cutting out middlemen. This direct connection helps farmers achieve better prices for their produce and increase their overall income." },
  { q: "How do farmers receive their payments?", a: "Farmers use our digital marketplace to sell their products and receive secure financial receipts. The administration manages the money flow to ensure fair and transparent transactions." },
];

function AccordionItem({ item, isOpen, onToggle }) {
  return (
    <div className={`border rounded-2xl overflow-hidden transition-all duration-200 ${isOpen ? "border-jeoGreen/40 shadow-md shadow-green-50" : "border-gray-100 hover:border-gray-200"} bg-white`}>
      <button className="w-full flex items-center justify-between px-6 py-5 text-left gap-4" onClick={onToggle}>
        <div className="flex items-center gap-3">
          <span className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold transition-colors ${isOpen ? "bg-jeoGreen text-white" : "bg-gray-100 text-gray-400"}`}>Q</span>
          <span className={`font-semibold text-[15px] leading-snug ${isOpen ? "text-jeoGreen" : "text-jeoText"}`}>{item.q}</span>
        </div>
        <FaChevronDown className={`flex-shrink-0 text-gray-400 transition-transform duration-300 ${isOpen ? "rotate-180 text-jeoGreen" : ""}`} />
      </button>
      <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
        <p className="px-6 pb-5 text-gray-500 leading-relaxed text-sm border-t border-gray-50 pt-4">{item.a}</p>
      </div>
    </div>
  );
}

function FAQ() {
  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState(null);

  const filtered = useMemo(() => {
    if (!search.trim()) return faqs;
    const q = search.toLowerCase();
    return faqs.filter((f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
  }, [search]);

  return (
    <section id="faq" className="py-24 bg-jeoBg">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="inline-block bg-green-50 text-jeoGreen text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4">Help Center</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-jeoText mb-4 leading-tight">
            Frequently Asked <span className="text-jeoGreen">Questions</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">Everything you need to know about the JeoKissan platform.</p>
        </div>

        <div className="relative mb-10">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setOpenIndex(null); }}
            placeholder="Search questions..."
            className="w-full pl-11 pr-10 py-4 rounded-2xl border border-gray-200 bg-white shadow-sm text-sm text-jeoText placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-jeoGreen/30 focus:border-jeoGreen transition"
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">✕</button>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="space-y-3">
            {filtered.map((item, i) => (
              <AccordionItem key={i} item={item} isOpen={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? null : i)} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-gray-400">
            <FaSearch className="mx-auto text-3xl mb-3 opacity-30" />
            <p className="font-medium">No questions match "{search}"</p>
            <p className="text-sm mt-1">Try different keywords</p>
          </div>
        )}

        {search && filtered.length > 0 && (
          <p className="text-center text-xs text-gray-400 mt-4">Showing {filtered.length} of {faqs.length} questions</p>
        )}

        <div className="mt-16 rounded-3xl p-10 text-center text-white" style={{ background: "linear-gradient(135deg, #14532D 0%, #16A34A 100%)" }}>
          <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-5"><FaHeadset className="text-2xl" /></div>
          <h3 className="text-2xl font-extrabold mb-2">Still have questions?</h3>
          <p className="text-green-200 mb-8 max-w-sm mx-auto text-sm">Our support team is here to help you find the answers you need.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href="mailto:hello@jeokissan.pk" className="flex items-center gap-2 px-6 py-3 bg-white text-jeoGreen font-bold rounded-xl hover:bg-green-50 transition-all text-sm shadow-lg">
              <FaHeadset /> Contact Support
            </a>
            <Link to="/register" className="flex items-center gap-2 px-6 py-3 bg-white/15 border border-white/30 text-white font-bold rounded-xl hover:bg-white/25 transition-all text-sm">
              <FaCalendarAlt /> Schedule a Demo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   CONTACT
═══════════════════════════════════════════════════════════════ */
const contactCards = [
  { icon: FaPhone,        label: "Call Us",      lines: ["+92 312 8887449"],                                                              sub: "Mon–Sat, 9am–6pm PKT",    color: "#16A34A", bg: "rgba(22,163,74,0.08)",    border: "rgba(22,163,74,0.18)",    href: "tel:+923128887449" },
  { icon: FaEnvelope,     label: "Email Us",     lines: ["Info@jeokissan.pk"],                                                            sub: "We reply within 24 hours", color: "#F97316", bg: "rgba(249,115,22,0.08)",  border: "rgba(249,115,22,0.18)",  href: "mailto:Info@jeokissan.pk" },
  { icon: FaMapMarkerAlt, label: "Visit Us",     lines: ["3rd Floor, Plaza No. 1", "Acantilado Commercial", "Bahria Town Phase 7, Rawalpindi"], sub: "Pakistan", color: "#3B82F6", bg: "rgba(59,130,246,0.08)",  border: "rgba(59,130,246,0.18)",  href: "https://maps.google.com/?q=Bahria+Town+Phase+7+Rawalpindi+Pakistan" },
  { icon: FaClock,        label: "Office Hours", lines: ["Monday – Friday: 9am – 6pm", "Saturday: 10am – 4pm"],                           sub: "Sunday: Closed",           color: "#A855F7", bg: "rgba(168,85,247,0.08)", border: "rgba(168,85,247,0.18)", href: null },
];

const departments = [
  { icon: FaHeadset,   title: "General Support",          desc: "For platform navigation, account issues, and general questions.",              email: "support@jeokissan.pk",  color: "#16A34A", bg: "rgba(22,163,74,0.08)",    border: "rgba(22,163,74,0.18)" },
  { icon: FaHandshake, title: "Partnerships & Onboarding", desc: "For farmers, retailers, warehouses, or riders who want to join the platform.", email: "partners@jeokissan.pk", color: "#F97316", bg: "rgba(249,115,22,0.08)",  border: "rgba(249,115,22,0.18)" },
  { icon: FaBriefcase, title: "Business & Investment",    desc: "For investors, corporate collaborations, and business development inquiries.",   email: "business@jeokissan.pk", color: "#3B82F6", bg: "rgba(59,130,246,0.08)",  border: "rgba(59,130,246,0.18)" },
  { icon: FaShieldAlt, title: "Technical & Admin",        desc: "For platform bugs, technical errors, or administrative escalation requests.",    email: "admin@jeokissan.pk",    color: "#A855F7", bg: "rgba(168,85,247,0.08)", border: "rgba(168,85,247,0.18)" },
];

function ContactSection() {
  const [ref1, visible1] = useInView();
  const [ref2, visible2] = useInView();
  const [ref3, visible3] = useInView();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", role: "", subject: "", message: "" });

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  const handleSubmit = (e) => { e.preventDefault(); setSent(true); };

  const inputCls = "w-full rounded-xl border border-gray-200 bg-jeoBg px-4 py-3 text-sm text-jeoText placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-jeoGreen/40 focus:border-jeoGreen transition-all";

  return (
    <section id="contact">
      {/* Contact Info Cards */}
      <div className="py-24 bg-white" ref={ref1}>
        <div className="max-w-7xl mx-auto px-6">
          <div className={`text-center mb-16 transition-all duration-700 ${visible1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">Contact Us</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText">Get in Touch With JeoKissan</h2>
            <p className="mt-4 text-gray-500 max-w-xl mx-auto">Multiple ways to connect with our team — choose what works best for you.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactCards.map(({ icon: Icon, label, lines, sub, color, bg, border, href }, i) => {
              const Wrap = href ? "a" : "div";
              return (
                <Wrap key={label} href={href || undefined} target={href?.startsWith("http") ? "_blank" : undefined} rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={`rounded-2xl p-7 bg-white border flex flex-col gap-4 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl ${href ? "cursor-pointer" : "cursor-default"} ${visible1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                  style={{ borderColor: border, transitionDelay: `${i * 90}ms`, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: bg }}><Icon style={{ color, fontSize: 20 }} /></div>
                  <div>
                    <p className="font-bold text-jeoText text-sm mb-2">{label}</p>
                    {lines.map((l) => <p key={l} className="text-gray-600 text-sm leading-snug">{l}</p>)}
                    <p className="text-xs text-gray-400 mt-1">{sub}</p>
                  </div>
                </Wrap>
              );
            })}
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div id="contact-form" className="py-24 bg-jeoBg" ref={ref2}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className={`transition-all duration-700 ${visible2 ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
              <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">Contact Form</span>
              <h3 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText mb-6">Send Us a Message</h3>
              <p className="text-gray-500 text-base leading-relaxed mb-8">Fill in the form and a member of our team will get back to you within 24 hours.</p>
              <div className="space-y-5 mb-8">
                {[{ icon: FaCheckCircle, text: "Personalised response from our team" }, { icon: FaCheckCircle, text: "Reply within 24 business hours" }, { icon: FaCheckCircle, text: "Secure & confidential communication" }, { icon: FaCheckCircle, text: "Available in Urdu & English" }].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3"><Icon className="text-jeoGreen flex-shrink-0" /><p className="text-gray-600 text-sm">{text}</p></div>
                ))}
              </div>
              <div className="rounded-2xl p-6" style={{ background: "linear-gradient(135deg, #14532D 0%, #16A34A 100%)" }}>
                <p className="text-white font-bold text-sm mb-1">Prefer to call?</p>
                <p className="text-green-100 text-sm mb-4">Our support team is available Monday–Saturday, 9am–6pm PKT.</p>
                <a href="tel:+923128887449" className="inline-flex items-center gap-2 bg-white text-jeoGreen font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-green-50 transition-colors">
                  <FaPhone className="text-xs" /> +92 312 8887449
                </a>
              </div>
            </div>
            <div className={`transition-all duration-700 delay-150 ${visible2 ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-10">
                {sent ? (
                  <div className="flex flex-col items-center justify-center text-center py-10 gap-4">
                    <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center"><FaCheckCircle className="text-jeoGreen text-3xl" /></div>
                    <h3 className="text-xl font-extrabold text-jeoText">Message Sent!</h3>
                    <p className="text-gray-500 text-sm max-w-xs">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                    <button onClick={() => { setSent(false); setForm({ name: "", email: "", phone: "", role: "", subject: "", message: "" }); }} className="mt-2 px-6 py-2.5 bg-jeoGreen text-white font-bold rounded-xl text-sm hover:bg-green-700 transition-colors">
                      Send Another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-jeoText mb-1.5">Full Name <span className="text-red-400">*</span></label>
                        <input required name="name" value={form.name} onChange={handleChange} placeholder="e.g. Ahmed Khan" className={inputCls} />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-jeoText mb-1.5">Email Address <span className="text-red-400">*</span></label>
                        <input required type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={inputCls} />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-jeoText mb-1.5">Phone Number <span className="text-gray-400 font-normal">(Optional)</span></label>
                        <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+92 300 0000000" className={inputCls} />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-jeoText mb-1.5">I am a <span className="text-red-400">*</span></label>
                        <select required name="role" value={form.role} onChange={handleChange} className={inputCls}>
                          <option value="">Select your role</option>
                          <option>Farmer</option><option>Retailer</option><option>Rider</option>
                          <option>Warehouse Manager</option><option>Consumer</option><option>Investor</option><option>Other</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-jeoText mb-1.5">Subject <span className="text-red-400">*</span></label>
                      <input required name="subject" value={form.subject} onChange={handleChange} placeholder="How can we help you?" className={inputCls} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-jeoText mb-1.5">Message <span className="text-red-400">*</span></label>
                      <textarea required name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Tell us more about your inquiry..." className={`${inputCls} resize-none`} />
                    </div>
                    <button type="submit" className="w-full group inline-flex items-center justify-center gap-2 py-4 text-white font-bold rounded-xl text-base transition-all hover:-translate-y-0.5" style={{ background: "linear-gradient(135deg, #16A34A, #15803d)", boxShadow: "0 8px 24px rgba(22,163,74,0.30)" }}>
                      <FaPaperPlane className="text-sm group-hover:translate-x-0.5 transition-transform" /> Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Departments */}
      <div className="py-24 bg-white" ref={ref3}>
        <div className="max-w-7xl mx-auto px-6">
          <div className={`text-center mb-16 transition-all duration-700 ${visible3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">Departments</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText">Departmental Inquiries</h2>
            <p className="mt-4 text-gray-500 max-w-xl mx-auto">Reach the right team directly for faster, more personalised responses.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {departments.map(({ icon: Icon, title, desc, email, color, bg, border }, i) => (
              <div key={title} className={`rounded-2xl p-7 bg-jeoBg border flex flex-col gap-4 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg ${visible3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ borderColor: border, transitionDelay: `${i * 90}ms` }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: bg }}><Icon style={{ color, fontSize: 20 }} /></div>
                <div>
                  <p className="font-bold text-jeoText text-sm mb-2">{title}</p>
                  <p className="text-gray-500 text-sm leading-relaxed mb-3">{desc}</p>
                  <a href={`mailto:${email}`} className="text-xs font-semibold hover:underline" style={{ color }}>{email}</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   FOOTER
═══════════════════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="bg-white text-gray-900 pt-16 pb-8 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-12 border-b border-gray-200">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-jeoGreen rounded-lg flex items-center justify-center"><FaLeaf className="text-white text-sm" /></div>
              <span className="font-bold text-xl text-gray-900">Jeo<span className="text-jeoGreen">Kissan</span></span>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed mb-5">Pakistan's leading AgriTech platform connecting the entire agricultural supply chain.</p>
            <div className="flex gap-3">
              {[FaTwitter, FaLinkedin, FaFacebook, FaInstagram].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-jeoGreen hover:text-white transition-colors text-gray-700"><Icon className="text-sm" /></a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              {[{ label: "Home", id: "home" }, { label: "Stakeholders", id: "stakeholders" }, { label: "FAQ", id: "faq" }, { label: "Contact Us", id: "contact" }].map(({ label, id }) => (
                <li key={label}><button onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })} className="hover:text-jeoGreen transition-colors text-left">{label}</button></li>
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

/* ═══════════════════════════════════════════════════════════════
   LANDING PAGE
═══════════════════════════════════════════════════════════════ */
export default function LandingPage() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Benefits />
      <Stakeholders />
      <FAQ />
      <ContactSection />
      <Footer />
    </div>
  );
}
