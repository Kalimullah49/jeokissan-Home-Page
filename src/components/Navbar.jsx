import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaBars, FaTimes, FaLeaf,
  FaShieldAlt, FaTractor, FaStore, FaMotorcycle, FaWarehouse,
} from "react-icons/fa";

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

const navLinks = [
  { label: "Home",      id: "home",                icon: null },
  { label: "Admin",     id: "stakeholder-admin",   icon: FaShieldAlt,  color: "#EF4444" },
  { label: "Farmer",    id: "stakeholder-farmer",  icon: FaTractor,    color: "#16A34A" },
  { label: "Retailer",  id: "stakeholder-retailer",icon: FaStore,      color: "#A855F7" },
  { label: "Rider",     id: "stakeholder-rider",   icon: FaMotorcycle, color: "#3B82F6" },
  { label: "Warehouse", id: "stakeholder-warehouse",icon: FaWarehouse, color: "#F97316" },
  { label: "Contact Us",id: "contact",             icon: null },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id) => {
    setOpen(false);
    setActive(id);
    scrollTo(id);
  };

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
          {navLinks.map(({ label, id, icon: Icon, color }) => (
            <button
              key={id}
              onClick={() => handleNav(id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all focus:outline-none whitespace-nowrap ${
                active === id
                  ? "bg-green-50 text-jeoGreen"
                  : "text-jeoText hover:text-jeoGreen hover:bg-gray-50"
              }`}
            >
              {Icon && <Icon className="text-xs flex-shrink-0" style={{ color: active === id ? "#16A34A" : color }} />}
              {label}
            </button>
          ))}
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
        <div className="lg:hidden bg-white border-t px-5 py-4 flex flex-col gap-1 shadow-lg">
          {navLinks.map(({ label, id, icon: Icon, color }) => (
            <button
              key={id}
              onClick={() => handleNav(id)}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-left transition-all focus:outline-none ${
                active === id ? "bg-green-50 text-jeoGreen" : "text-jeoText hover:bg-gray-50"
              }`}
            >
              {Icon && (
                <span className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${color}18` }}>
                  <Icon style={{ color, fontSize: 13 }} />
                </span>
              )}
              {label}
            </button>
          ))}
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
