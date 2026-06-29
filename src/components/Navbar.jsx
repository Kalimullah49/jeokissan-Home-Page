import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaBars, FaTimes, FaLeaf,
  FaShieldAlt, FaTractor, FaStore, FaMotorcycle, FaWarehouse,
  FaChevronDown, FaListAlt,
} from "react-icons/fa";

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
  const [open, setOpen]             = useState(false);
  const [adminOpen, setAdminOpen]   = useState(false);
  const [mobileAdminOpen, setMobileAdminOpen] = useState(false);
  const [scrolled, setScrolled]     = useState(false);
  const [active, setActive]         = useState("home");
  const adminRef                    = useRef(null);
  const navigate                    = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (adminRef.current && !adminRef.current.contains(e.target)) {
        setAdminOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const handleNav = (id) => {
    setOpen(false);
    setActive(id);
    scrollTo(id);
  };

  const handleAdminScroll = () => {
    setAdminOpen(false);
    setOpen(false);
    setActive("stakeholder-admin");
    scrollTo("stakeholder-admin");
  };

  const handleMandiRate = () => {
    setAdminOpen(false);
    setOpen(false);
    navigate("/admin/mandi-rates");
  };

  const stakeholderLinks = [
    { label: "Farmer",    id: "stakeholder-farmer",    icon: FaTractor,    color: "#16A34A" },
    { label: "Retailer",  id: "stakeholder-retailer",  icon: FaStore,      color: "#A855F7" },
    { label: "Rider",     id: "stakeholder-rider",     icon: FaMotorcycle, color: "#3B82F6" },
    { label: "Warehouse", id: "stakeholder-warehouse",  icon: FaWarehouse,  color: "#F97316" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? "shadow-md" : "shadow-sm"}`}>
      <div className="max-w-7xl mx-auto px-4 py-3.5 flex items-center justify-between gap-4">

        {/* Logo */}
        <button onClick={() => handleNav("home")} className="flex items-center gap-2 focus:outline-none flex-shrink-0">
          <div className="w-8 h-8 bg-jeoGreen rounded-lg flex items-center justify-center">
            <FaLeaf className="text-white text-sm" />
          </div>
          <span className="font-bold text-lg text-jeoDark">
            Jeo<span className="text-jeoGreen">Kissan</span>
          </span>
        </button>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">

          {/* Home */}
          <button
            onClick={() => handleNav("home")}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all focus:outline-none whitespace-nowrap ${
              active === "home" ? "bg-green-50 text-jeoGreen" : "text-jeoText hover:text-jeoGreen hover:bg-gray-50"
            }`}
          >
            Home
          </button>

          {/* Admin dropdown */}
          <div className="relative" ref={adminRef}>
            <button
              onClick={() => setAdminOpen(!adminOpen)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all focus:outline-none whitespace-nowrap ${
                active === "stakeholder-admin" || adminOpen
                  ? "bg-red-50 text-red-500"
                  : "text-jeoText hover:text-red-500 hover:bg-red-50"
              }`}
            >
              <FaShieldAlt className="text-xs" style={{ color: active === "stakeholder-admin" || adminOpen ? "#EF4444" : "#EF4444" }} />
              Admin
              <FaChevronDown className={`text-[10px] transition-transform duration-200 ${adminOpen ? "rotate-180" : ""}`} />
            </button>

            {adminOpen && (
              <div className="absolute top-full left-0 mt-2 w-52 bg-white rounded-2xl border border-gray-100 shadow-xl py-2 z-50">
                <div className="px-3 pb-1.5 pt-1">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Admin Panel</p>
                </div>
                <button
                  onClick={handleAdminScroll}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-jeoText hover:bg-gray-50 transition-colors"
                >
                  <span className="w-7 h-7 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
                    <FaShieldAlt className="text-red-500 text-xs" />
                  </span>
                  Admin Overview
                </button>
                <button
                  onClick={handleMandiRate}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-jeoText hover:bg-green-50 transition-colors"
                >
                  <span className="w-7 h-7 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
                    <FaListAlt className="text-jeoGreen text-xs" />
                  </span>
                  <span>
                    Daily Mandi Rate List
                    <span className="block text-[10px] text-gray-400 font-normal leading-tight">Commodity market prices</span>
                  </span>
                </button>
              </div>
            )}
          </div>

          {/* Farmer, Retailer, Rider, Warehouse */}
          {stakeholderLinks.map(({ label, id, icon: Icon, color }) => (
            <button
              key={id}
              onClick={() => handleNav(id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all focus:outline-none whitespace-nowrap ${
                active === id ? "bg-green-50 text-jeoGreen" : "text-jeoText hover:text-jeoGreen hover:bg-gray-50"
              }`}
            >
              <Icon className="text-xs flex-shrink-0" style={{ color: active === id ? "#16A34A" : color }} />
              {label}
            </button>
          ))}

          {/* Contact Us */}
          <button
            onClick={() => handleNav("contact")}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all focus:outline-none whitespace-nowrap ${
              active === "contact" ? "bg-green-50 text-jeoGreen" : "text-jeoText hover:text-jeoGreen hover:bg-gray-50"
            }`}
          >
            Contact Us
          </button>
        </div>

        {/* CTA buttons */}
        <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
          <Link to="/login" className="px-4 py-2 text-jeoGreen font-semibold text-sm rounded-lg hover:bg-green-50 transition-colors">
            Sign In
          </Link>
          <Link to="/register" className="px-4 py-2 text-white font-semibold text-sm rounded-lg transition-colors shadow-sm hover:opacity-90" style={{ background: "#16A34A" }}>
            Join Now
          </Link>
        </div>

        {/* Hamburger */}
        <button className="lg:hidden text-jeoText focus:outline-none" onClick={() => setOpen(!open)}>
          {open ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t px-5 py-4 flex flex-col gap-1 shadow-lg max-h-[80vh] overflow-y-auto">
          {/* Home */}
          <button
            onClick={() => handleNav("home")}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-left text-jeoText hover:bg-gray-50 focus:outline-none"
          >
            Home
          </button>

          {/* Admin with expand */}
          <div>
            <button
              onClick={() => setMobileAdminOpen(!mobileAdminOpen)}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-left text-jeoText hover:bg-red-50 focus:outline-none"
            >
              <span className="w-7 h-7 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
                <FaShieldAlt style={{ color: "#EF4444", fontSize: 13 }} />
              </span>
              Admin
              <FaChevronDown className={`ml-auto text-xs text-gray-400 transition-transform ${mobileAdminOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileAdminOpen && (
              <div className="ml-4 mt-1 space-y-1 border-l-2 border-red-100 pl-3">
                <button onClick={handleAdminScroll} className="flex items-center gap-2 w-full px-3 py-2.5 rounded-xl text-sm text-jeoText hover:bg-gray-50">
                  <FaShieldAlt className="text-red-400 text-xs" /> Admin Overview
                </button>
                <button onClick={handleMandiRate} className="flex items-center gap-2 w-full px-3 py-2.5 rounded-xl text-sm text-jeoText hover:bg-green-50">
                  <FaListAlt className="text-jeoGreen text-xs" /> Daily Mandi Rate List
                </button>
              </div>
            )}
          </div>

          {/* Other stakeholders */}
          {stakeholderLinks.map(({ label, id, icon: Icon, color }) => (
            <button
              key={id}
              onClick={() => handleNav(id)}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-left text-jeoText hover:bg-gray-50 focus:outline-none"
            >
              <span className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${color}18` }}>
                <Icon style={{ color, fontSize: 13 }} />
              </span>
              {label}
            </button>
          ))}

          <button
            onClick={() => handleNav("contact")}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-left text-jeoText hover:bg-gray-50 focus:outline-none"
          >
            Contact Us
          </button>

          <div className="flex gap-2 pt-3 mt-1 border-t">
            <Link to="/login" className="flex-1 text-center py-2.5 text-jeoGreen font-semibold text-sm border border-jeoGreen rounded-xl" onClick={() => setOpen(false)}>
              Sign In
            </Link>
            <Link to="/register" className="flex-1 text-center py-2.5 bg-jeoGreen text-white font-semibold text-sm rounded-xl" onClick={() => setOpen(false)}>
              Join Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
