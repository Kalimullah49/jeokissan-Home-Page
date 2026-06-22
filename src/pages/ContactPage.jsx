import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaLeaf, FaArrowRight, FaPhone, FaEnvelope, FaMapMarkerAlt,
  FaClock, FaTwitter, FaLinkedin, FaFacebook, FaInstagram,
  FaHeadset, FaHandshake, FaBriefcase, FaShieldAlt, FaPaperPlane,
  FaCheckCircle, FaUserTie,
} from "react-icons/fa";
import { MdSupportAgent } from "react-icons/md";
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
    <section className="relative min-h-[72vh] flex items-center overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
          style={{ backgroundImage: `url('${slide.src}')`, opacity: i === current ? 1 : 0 }}
        />
      ))}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, rgba(20,83,45,0.96) 0%, rgba(20,83,45,0.85) 45%, rgba(15,60,35,0.80) 100%)" }}
      />
      <div
        className="absolute inset-0 opacity-5"
        style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)", backgroundSize: "32px 32px" }}
      />

      <div
        className="relative max-w-7xl mx-auto px-6 pt-28 pb-16 w-full"
        style={{ opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(16px)", transition: "opacity 0.7s ease, transform 0.7s ease" }}
      >
        <div className="max-w-3xl">
          <div
            className="inline-flex items-center gap-2 rounded-full border border-green-400/30 px-4 py-1.5 mb-7"
            style={{ background: "rgba(22,163,74,0.15)" }}
          >
            <FaHeadset className="text-green-400 text-xs" />
            <span className="text-green-300 text-xs font-semibold tracking-wide">We're Here to Help — JeoKissan Support</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-extrabold leading-[1.12] tracking-tight text-white mb-6">
            Get in Touch With{" "}
            <span style={{ color: "#4ADE80" }}>JeoKissan</span>
          </h1>

          <p className="text-base md:text-lg leading-relaxed mb-8 max-w-2xl" style={{ color: "rgba(255,255,255,0.75)" }}>
            Whether you're a farmer, retailer, warehouse partner, or investor — our team is ready to assist you. Reach out and let's build Pakistan's agricultural future together.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#contact-form"
              className="group inline-flex items-center gap-2 px-8 py-4 text-white font-bold rounded-xl text-base transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: "linear-gradient(135deg, #16A34A, #15803d)", boxShadow: "0 8px 32px rgba(22,163,74,0.35)" }}
            >
              Send a Message <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="tel:+923128887449"
              className="inline-flex items-center gap-2 px-8 py-4 font-bold rounded-xl text-base border border-white/25 backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:-translate-y-0.5"
              style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.9)" }}
            >
              <FaPhone className="text-sm" /> Call Us Now
            </a>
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

/* ─── Contact Info Cards ────────────────────────────────────── */
const contactCards = [
  {
    icon: FaPhone,
    label: "Call Us",
    lines: ["+92 312 8887449"],
    sub: "Mon–Sat, 9am–6pm PKT",
    color: "#16A34A",
    bg: "rgba(22,163,74,0.08)",
    border: "rgba(22,163,74,0.18)",
    href: "tel:+923128887449",
  },
  {
    icon: FaEnvelope,
    label: "Email Us",
    lines: ["Info@jeokissan.pk"],
    sub: "We reply within 24 hours",
    color: "#F97316",
    bg: "rgba(249,115,22,0.08)",
    border: "rgba(249,115,22,0.18)",
    href: "mailto:Info@jeokissan.pk",
  },
  {
    icon: FaMapMarkerAlt,
    label: "Visit Us",
    lines: ["3rd Floor, Plaza No. 1", "Acantilado Commercial", "Bahria Town Phase 7, Rawalpindi"],
    sub: "Pakistan",
    color: "#3B82F6",
    bg: "rgba(59,130,246,0.08)",
    border: "rgba(59,130,246,0.18)",
    href: "https://maps.google.com/?q=Bahria+Town+Phase+7+Rawalpindi+Pakistan",
  },
  {
    icon: FaClock,
    label: "Office Hours",
    lines: ["Monday – Friday: 9am – 6pm", "Saturday: 10am – 4pm"],
    sub: "Sunday: Closed",
    color: "#A855F7",
    bg: "rgba(168,85,247,0.08)",
    border: "rgba(168,85,247,0.18)",
    href: null,
  },
];

function ContactInfo() {
  const [ref, visible] = useInView();
  return (
    <section className="py-24 bg-jeoBg" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">Reach Out</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText">Contact Information</h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">Multiple ways to connect with our team — choose what works best for you.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactCards.map(({ icon: Icon, label, lines, sub, color, bg, border, href }, i) => {
            const Wrap = href ? "a" : "div";
            return (
              <Wrap
                key={label}
                href={href || undefined}
                target={href?.startsWith("http") ? "_blank" : undefined}
                rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`rounded-2xl p-7 bg-white border flex flex-col gap-4 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl ${href ? "cursor-pointer" : "cursor-default"} ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                style={{ borderColor: border, transitionDelay: `${i * 90}ms`, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: bg }}>
                  <Icon style={{ color, fontSize: 20 }} />
                </div>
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
    </section>
  );
}

/* ─── Departmental Inquiries ────────────────────────────────── */
const departments = [
  {
    icon: MdSupportAgent,
    title: "General Support",
    desc: "For platform navigation, account issues, and general questions about JeoKissan.",
    email: "support@jeokissan.pk",
    color: "#16A34A", bg: "rgba(22,163,74,0.08)", border: "rgba(22,163,74,0.18)",
  },
  {
    icon: FaHandshake,
    title: "Partnerships & Onboarding",
    desc: "For farmers, retailers, warehouses, or riders who want to join the platform.",
    email: "partners@jeokissan.pk",
    color: "#F97316", bg: "rgba(249,115,22,0.08)", border: "rgba(249,115,22,0.18)",
  },
  {
    icon: FaBriefcase,
    title: "Business & Investment",
    desc: "For investors, corporate collaborations, and business development inquiries.",
    email: "business@jeokissan.pk",
    color: "#3B82F6", bg: "rgba(59,130,246,0.08)", border: "rgba(59,130,246,0.18)",
  },
  {
    icon: FaShieldAlt,
    title: "Technical & Admin",
    desc: "For platform bugs, technical errors, or administrative escalation requests.",
    email: "admin@jeokissan.pk",
    color: "#A855F7", bg: "rgba(168,85,247,0.08)", border: "rgba(168,85,247,0.18)",
  },
];

function Departments() {
  const [ref, visible] = useInView();
  return (
    <section className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">Departments</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText">Departmental Inquiries</h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">Reach the right team directly for faster, more personalised responses.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {departments.map(({ icon: Icon, title, desc, email, color, bg, border }, i) => (
            <div
              key={title}
              className={`rounded-2xl p-7 bg-jeoBg border flex flex-col gap-4 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg cursor-default ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ borderColor: border, transitionDelay: `${i * 90}ms` }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: bg }}>
                <Icon style={{ color, fontSize: 20 }} />
              </div>
              <div>
                <p className="font-bold text-jeoText text-sm mb-2">{title}</p>
                <p className="text-gray-500 text-sm leading-relaxed mb-3">{desc}</p>
                <a href={`mailto:${email}`} className="text-xs font-semibold hover:underline" style={{ color }}>{email}</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Contact Form ──────────────────────────────────────────── */
function ContactForm() {
  const [ref, visible] = useInView();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", role: "", subject: "", message: "" });

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const inputCls = "w-full rounded-xl border border-gray-200 bg-jeoBg px-4 py-3 text-sm text-jeoText placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-jeoGreen/40 focus:border-jeoGreen transition-all";

  return (
    <section id="contact-form" className="py-24 bg-jeoBg" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — intro */}
          <div className={`transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
            <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">Contact Form</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText mb-6">Send Us a Message</h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8">
              Fill in the form and a member of our team will get back to you within 24 hours. We'd love to hear from you.
            </p>

            <div className="space-y-5">
              {[
                { icon: FaCheckCircle, text: "Personalised response from our team" },
                { icon: FaCheckCircle, text: "Reply within 24 business hours" },
                { icon: FaCheckCircle, text: "Secure & confidential communication" },
                { icon: FaCheckCircle, text: "Available in Urdu & English" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <Icon className="text-jeoGreen flex-shrink-0" />
                  <p className="text-gray-600 text-sm">{text}</p>
                </div>
              ))}
            </div>

            <div
              className="mt-10 rounded-2xl p-6"
              style={{ background: "linear-gradient(135deg, #14532D 0%, #16A34A 100%)" }}
            >
              <p className="text-white font-bold text-sm mb-1">Prefer to call?</p>
              <p className="text-green-100 text-sm mb-4">Our support team is available Monday–Saturday, 9am–6pm PKT.</p>
              <a
                href="tel:+923128887449"
                className="inline-flex items-center gap-2 bg-white text-jeoGreen font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-green-50 transition-colors"
              >
                <FaPhone className="text-xs" /> +92 312 8887449
              </a>
            </div>
          </div>

          {/* Right — form */}
          <div className={`transition-all duration-700 delay-150 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-10">
              {sent ? (
                <div className="flex flex-col items-center justify-center text-center py-10 gap-4">
                  <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
                    <FaCheckCircle className="text-jeoGreen text-3xl" />
                  </div>
                  <h3 className="text-xl font-extrabold text-jeoText">Message Sent!</h3>
                  <p className="text-gray-500 text-sm max-w-xs">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                  <button
                    onClick={() => { setSent(false); setForm({ name: "", email: "", phone: "", role: "", subject: "", message: "" }); }}
                    className="mt-2 px-6 py-2.5 bg-jeoGreen text-white font-bold rounded-xl text-sm hover:bg-green-700 transition-colors"
                  >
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
                        <option>Farmer</option>
                        <option>Retailer</option>
                        <option>Rider</option>
                        <option>Warehouse Manager</option>
                        <option>Consumer</option>
                        <option>Investor</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-jeoText mb-1.5">Subject <span className="text-red-400">*</span></label>
                    <input required name="subject" value={form.subject} onChange={handleChange} placeholder="How can we help you?" className={inputCls} />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-jeoText mb-1.5">Message <span className="text-red-400">*</span></label>
                    <textarea
                      required name="message" value={form.message} onChange={handleChange}
                      rows={5} placeholder="Tell us more about your inquiry..."
                      className={`${inputCls} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full group inline-flex items-center justify-center gap-2 py-4 text-white font-bold rounded-xl text-base transition-all hover:-translate-y-0.5"
                    style={{ background: "linear-gradient(135deg, #16A34A, #15803d)", boxShadow: "0 8px 24px rgba(22,163,74,0.30)" }}
                  >
                    <FaPaperPlane className="text-sm group-hover:translate-x-0.5 transition-transform" /> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Map ───────────────────────────────────────────────────── */
function MapSection() {
  const [ref, visible] = useInView(0.1);
  return (
    <section className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-jeoGreen font-semibold text-sm uppercase tracking-widest">Find Us</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-jeoText">Headquarters Location</h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            3rd Floor, Plaza No. 1, Acantilado Commercial, Bahria Town Phase 7, Rawalpindi, Pakistan
          </p>
        </div>

        <div
          className={`rounded-3xl overflow-hidden border border-gray-100 shadow-xl transition-all duration-700 delay-150 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          style={{ height: "460px" }}
        >
          <iframe
            title="JeoKissan Headquarters"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3318.2!2d73.1000!3d33.5100!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df94f9f6c25c1b%3A0x7b3d5e6e4c8f7a2d!2sBahria%20Town%20Phase%207%2C%20Rawalpindi%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
          />
        </div>

        <div className={`mt-8 grid sm:grid-cols-3 gap-6 transition-all duration-700 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {[
            { icon: FaMapMarkerAlt, label: "Address", value: "3rd Floor, Plaza No. 1, Acantilado Commercial, Bahria Town Phase 7, Rawalpindi", color: "#16A34A" },
            { icon: FaPhone, label: "Phone", value: "+92 312 8887449", color: "#F97316" },
            { icon: FaEnvelope, label: "Email", value: "Info@jeokissan.pk", color: "#3B82F6" },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="flex items-start gap-4 bg-jeoBg rounded-2xl p-5 border border-gray-100">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${color}14` }}>
                <Icon style={{ color, fontSize: 16 }} />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">{label}</p>
                <p className="text-sm font-semibold text-jeoText leading-snug">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA ───────────────────────────────────────────────────── */
function CTA() {
  const [ref, visible] = useInView();
  return (
    <section className="py-24 bg-jeoBg" ref={ref}>
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div
          className={`rounded-3xl p-12 md:p-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ background: "linear-gradient(135deg, #14532D 0%, #16A34A 100%)" }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 mb-6" style={{ background: "rgba(255,255,255,0.10)" }}>
            <FaUserTie className="text-green-300 text-xs" />
            <span className="text-green-200 text-xs font-semibold tracking-wide">Join JeoKissan Today</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Ready to Grow with JeoKissan?
          </h2>
          <p className="text-green-100 text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Register on the platform today and become part of Pakistan's most connected agricultural supply chain ecosystem.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/register"
              className="group inline-flex items-center gap-2 bg-white text-jeoGreen font-bold px-8 py-4 rounded-xl text-base hover:bg-green-50 transition-all hover:-translate-y-0.5 shadow-lg"
            >
              Get Started <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="mailto:Info@jeokissan.pk"
              className="inline-flex items-center gap-2 border border-white/30 text-white font-bold px-8 py-4 rounded-xl text-base hover:bg-white/10 transition-all hover:-translate-y-0.5"
              style={{ background: "rgba(255,255,255,0.08)" }}
            >
              Email Us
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
              <li className="flex items-center gap-2"><FaMapMarkerAlt className="text-jeoGreen flex-shrink-0" /><span>Bahria Town Phase 7, Rawalpindi</span></li>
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
export default function ContactPage() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <ContactInfo />
      <Departments />
      <ContactForm />
      <MapSection />
      <CTA />
      <Footer />
    </div>
  );
}
