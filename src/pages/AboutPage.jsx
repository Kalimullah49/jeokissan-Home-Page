import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaLeaf, FaTractor, FaWarehouse, FaMotorcycle, FaStore,
  FaCheckCircle, FaBoxOpen, FaLightbulb, FaShieldAlt,
  FaChartLine, FaTruck, FaExclamationTriangle, FaBars, FaTimes,
} from "react-icons/fa";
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

/* ─── Hero ──────────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/slide1.png')" }}
      />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(20,83,45,0.93) 0%, rgba(20,83,45,0.75) 50%, rgba(20,83,45,0.2) 100%)" }} />

      <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-20 w-full">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm font-medium text-green-200 mb-6">
            <FaLeaf className="text-green-400" /> About JeoKissan
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-5">
            Transforming Agriculture{" "}
            <span className="text-green-400">Through Technology</span>
          </h1>
          <p className="text-lg text-gray-200 leading-relaxed">
            JeoKissan is building a connected agricultural ecosystem that empowers
            farmers, retailers, warehouses, logistics providers, and consumers
            through digitization and smart supply chain management.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─── Who We Are ─────────────────────────────────────────────── */
function WhoWeAre() {
  const [ref, visible] = useInView();
  return (
    <section className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div
            className={`transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">Who We Are</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText mb-5">
              An Ecosystem Built for Agriculture
            </h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              JeoKissan is an innovative agricultural ecosystem designed to solve
              critical supply chain challenges using advanced technology and modern
              management systems.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Our platform digitally connects farmers, retailers, warehouses,
              transporters, and consumers, creating a more transparent, efficient,
              and profitable agricultural network.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: FaTractor, label: "Farmers" },
                { icon: FaWarehouse, label: "Warehouses" },
                { icon: FaMotorcycle, label: "Riders" },
                { icon: FaStore, label: "Retailers" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm font-medium text-jeoText">
                  <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                    <Icon className="text-jeoGreen" />
                  </div>
                  {label}
                </div>
              ))}
            </div>
          </div>

          <div
            className={`transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img src="/slide2.png" alt="Modern farming" className="w-full h-80 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-jeoDark/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4">
                  <p className="text-white font-bold text-lg">Pakistan's Digital Agri Platform</p>
                  <p className="text-green-200 text-sm mt-1">Connecting the entire supply chain</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Vision & Mission ───────────────────────────────────────── */
function VisionMission() {
  const [ref, visible] = useInView();
  return (
    <section className="py-24 bg-jeoBg" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">Our Direction</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText">Vision & Mission</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              icon: FaLightbulb,
              title: "Our Vision",
              color: "text-amber-500 bg-amber-50",
              border: "border-amber-100",
              accent: "#F97316",
              text: "We envision a technology-driven agricultural ecosystem that transforms traditional supply chains by directly connecting producers, retailers, and consumers while increasing efficiency and profitability across Pakistan.",
            },
            {
              icon: FaCheckCircle,
              title: "Our Mission",
              color: "text-jeoGreen bg-green-50",
              border: "border-green-100",
              accent: "#16A34A",
              text: "Our mission is to improve profitability for all stakeholders, especially farmers, by reducing dependency on middlemen, eliminating inefficiencies, and creating a transparent marketplace that empowers every participant.",
            },
          ].map(({ icon: Icon, title, color, border, accent, text }, i) => (
            <div
              key={title}
              className={`bg-white rounded-2xl p-8 border-2 ${border} shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${color}`}>
                <Icon className="text-2xl" />
              </div>
              <div className="w-10 h-1 rounded-full mb-4" style={{ backgroundColor: accent }} />
              <h3 className="text-xl font-bold text-jeoText mb-3">{title}</h3>
              <p className="text-gray-500 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Problems ───────────────────────────────────────────────── */
const problems = [
  "Multiple intermediaries reduce farmer profits.",
  "Long and expensive supply chains.",
  "No direct farmer-to-retailer connection.",
  "Unstable supply and pricing.",
  "Lack of transparency across the chain.",
  "Poor coordination among stakeholders.",
  "Manual processes and outdated systems.",
  "Limited visibility into inventory and demand.",
];

function Problems() {
  const [ref, visible] = useInView();
  return (
    <section className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-red-500 font-semibold text-sm uppercase tracking-widest">The Problem</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText">
            Challenges in Traditional Agriculture
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            Pakistan's agricultural supply chain is burdened by systemic inefficiencies that hurt every stakeholder.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((p, i) => (
            <div
              key={i}
              className={`group bg-white border-2 border-gray-100 rounded-2xl p-6 shadow-sm hover:border-red-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="w-12 h-12 bg-red-50 border border-red-100 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-red-100 transition-colors">
                <FaExclamationTriangle className="text-red-500 text-lg" />
              </div>
              <p className="text-sm font-semibold text-jeoText leading-snug">{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Solutions ──────────────────────────────────────────────── */
const solutions = [
  {
    icon: FaStore,
    title: "Digital Marketplace",
    desc: "Farmers can list produce and retailers can order through live inventory visibility — no middlemen needed.",
    color: "text-jeoGreen bg-green-50",
  },
  {
    icon: FaChartLine,
    title: "Real-Time Insights",
    desc: "Demand forecasting, availability trends, and pricing intelligence so stakeholders can plan smarter.",
    color: "text-blue-600 bg-blue-50",
  },
  {
    icon: FaShieldAlt,
    title: "Traceability & Trust",
    desc: "Track products from farm to retailer and consumer ensuring full accountability and quality control.",
    color: "text-purple-600 bg-purple-50",
  },
  {
    icon: FaTruck,
    title: "Transportation Management",
    desc: "Real-time transport tracking, route optimization, and delivery management to minimize delays.",
    color: "text-amber-600 bg-amber-50",
  },
];

function Solutions() {
  const [ref, visible] = useInView();
  return (
    <section className="py-24 bg-jeoBg" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">The Solution</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText">
            How JeoKissan Solves These Challenges
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {solutions.map(({ icon: Icon, title, desc, color }, i) => (
            <div
              key={title}
              className={`bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${color}`}>
                <Icon className="text-xl" />
              </div>
              <h3 className="font-bold text-jeoText mb-2">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Impact ─────────────────────────────────────────────────── */
const metrics = [
  { value: 5000, suffix: "+", label: "Farmers Connected", icon: FaTractor },
  { value: 50, suffix: "+", label: "Warehouses", icon: FaWarehouse },
  { value: 10000, suffix: "+", label: "Orders Processed", icon: FaBoxOpen },
  { value: 95, suffix: "%", label: "On-Time Deliveries", icon: FaCheckCircle },
];

function Impact() {
  const [ref, visible] = useInView();
  return (
    <section className="py-24 bg-jeoDark" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-green-400 font-semibold text-sm uppercase tracking-widest">Our Impact</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-white">
            Numbers That Tell Our Story
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map(({ value, suffix, label, icon: Icon }, i) => (
            <div
              key={label}
              className={`text-center transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="w-16 h-16 bg-jeoGreen/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Icon className="text-jeoGreen text-2xl" />
              </div>
              <p className="text-4xl md:text-5xl font-extrabold text-white">
                <AnimatedCounter end={value} suffix={suffix} />
              </p>
              <p className="mt-2 text-green-300 font-medium">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Final CTA ──────────────────────────────────────────────── */
function FinalCTA() {
  const [ref, visible] = useInView();
  return (
    <section
      className="py-24"
      style={{ background: "linear-gradient(135deg, #14532D 0%, #16A34A 100%)" }}
      ref={ref}
    >
      <div className={`max-w-3xl mx-auto px-6 text-center transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <FaLeaf className="text-white text-2xl" />
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
          Join the Future of Agriculture
        </h2>
        <p className="text-green-200 text-lg mb-10 max-w-xl mx-auto">
          Become part of Pakistan's growing digital agriculture ecosystem.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to="/register"
            className="px-8 py-4 bg-white text-jeoDark font-extrabold rounded-xl hover:bg-green-50 transition-all shadow-xl hover:-translate-y-0.5"
          >
            Join the Ecosystem
          </Link>
          <a
            href="mailto:hello@jeokissan.pk"
            className="px-8 py-4 bg-transparent border-2 border-white/40 text-white font-bold rounded-xl hover:bg-white/10 transition-all"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <WhoWeAre />
      <VisionMission />
      <Problems />
      <Solutions />
      <Impact />
      <FinalCTA />
    </div>
  );
}
