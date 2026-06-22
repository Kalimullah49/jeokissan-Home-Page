import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes, FaLeaf, FaChevronDown, FaShieldAlt, FaTractor, FaStore, FaMotorcycle, FaWarehouse } from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [stakeholderOpen, setStakeholderOpen] = useState(false);
  const [mobileStakeholderOpen, setMobileStakeholderOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setStakeholderOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const links = [
    { label: "How It Works", href: "#how-it-works" },
    { label: "Benefits", href: "#benefits" },
    { label: "About Us", href: "/about" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact Us", href: "/contact" },
  ];

  const stakeholders = [
    { label: "Admin",    href: "/stakeholders/admin",    icon: FaShieldAlt,  desc: "Platform management" },
    { label: "Farmer",   href: "/stakeholders/farmer",   icon: FaTractor,    desc: "Crop & harvest portal" },
    { label: "Retailer", href: "/stakeholders/retailer", icon: FaStore,      desc: "Fresh produce sourcing" },
    { label: "Rider",    href: "/stakeholders/rider",    icon: FaMotorcycle, desc: "Delivery & logistics" },
    { label: "Warehouse", href: "/stakeholders/warehouse", icon: FaWarehouse, desc: "Storage & distribution" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-jeoGreen rounded-lg flex items-center justify-center">
            <FaLeaf className="text-white text-sm" />
          </div>
          <span className="font-bold text-xl text-jeoDark">
            Jeo<span className="text-jeoGreen">Kissan</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            l.href.startsWith("/") ? (
              <Link
                key={l.label}
                to={l.href}
                className="text-jeoText hover:text-jeoGreen font-medium transition-colors"
              >
                {l.label}
              </Link>
            ) : (
              <a
                key={l.label}
                href={l.href}
                className="text-jeoText hover:text-jeoGreen font-medium transition-colors"
              >
                {l.label}
              </a>
            )
          ))}

          {/* Stakeholders dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setStakeholderOpen((v) => !v)}
              className="flex items-center gap-1.5 text-jeoText hover:text-jeoGreen font-medium transition-colors focus:outline-none"
            >
              Stakeholders
              <FaChevronDown
                className={`text-xs transition-transform duration-200 ${stakeholderOpen ? "rotate-180" : ""}`}
              />
            </button>

            {stakeholderOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 overflow-hidden">
                <div className="px-3 pb-1">
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest px-2 py-1">Roles</p>
                </div>
                {stakeholders.map(({ label, href, icon: Icon, desc }) => (
                  <Link
                    key={label}
                    to={href}
                    onClick={() => setStakeholderOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-green-50 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-jeoGreen/10 flex items-center justify-center flex-shrink-0 group-hover:bg-jeoGreen/20 transition-colors">
                      <Icon className="text-jeoGreen text-sm" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-jeoText group-hover:text-jeoGreen transition-colors">{label}</p>
                      <p className="text-[11px] text-gray-400">{desc}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/login"
            className="px-4 py-2 text-jeoGreen font-semibold rounded-lg hover:bg-green-50 transition-colors"
          >
            Sign In
          </Link>
          <Link
            to="/register"
            className="px-5 py-2 bg-jeoGreen text-white font-semibold rounded-lg hover:bg-green-700 transition-colors shadow-sm"
          >
            Join Now
          </Link>
        </div>

        <button
          className="md:hidden text-jeoText"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t px-6 py-4 flex flex-col gap-4 shadow-lg">
          {links.map((l) => (
            l.href.startsWith("/") ? (
              <Link
                key={l.label}
                to={l.href}
                className="text-jeoText hover:text-jeoGreen font-medium"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ) : (
              <a
                key={l.label}
                href={l.href}
                className="text-jeoText hover:text-jeoGreen font-medium"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            )
          ))}

          {/* Mobile Stakeholders */}
          <div>
            <button
              onClick={() => setMobileStakeholderOpen((v) => !v)}
              className="flex items-center gap-1.5 text-jeoText hover:text-jeoGreen font-medium w-full"
            >
              Stakeholders
              <FaChevronDown className={`text-xs transition-transform duration-200 ${mobileStakeholderOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileStakeholderOpen && (
              <div className="mt-2 ml-3 flex flex-col gap-2">
                {stakeholders.map(({ label, href, icon: Icon }) => (
                  <Link
                    key={label}
                    to={href}
                    onClick={() => { setOpen(false); setMobileStakeholderOpen(false); }}
                    className="flex items-center gap-2 text-sm text-jeoText hover:text-jeoGreen font-medium py-1"
                  >
                    <Icon className="text-jeoGreen text-xs" />
                    {label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2 pt-2 border-t">
            <Link to="/login" className="text-center py-2 text-jeoGreen font-semibold" onClick={() => setOpen(false)}>
              Sign In
            </Link>
            <Link
              to="/register"
              className="text-center py-2 bg-jeoGreen text-white font-semibold rounded-lg"
              onClick={() => setOpen(false)}
            >
              Join Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
