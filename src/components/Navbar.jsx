import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes, FaLeaf } from "react-icons/fa";

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "Home",         id: "home" },
    { label: "Stakeholders", id: "stakeholders" },
    { label: "FAQ",          id: "faq" },
    { label: "Contact Us",   id: "contact" },
  ];

  const handleNav = (id) => {
    setOpen(false);
    scrollTo(id);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? "shadow-md" : "shadow-sm"}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => handleNav("home")}
          className="flex items-center gap-2 focus:outline-none"
        >
          <div className="w-8 h-8 bg-jeoGreen rounded-lg flex items-center justify-center">
            <FaLeaf className="text-white text-sm" />
          </div>
          <span className="font-bold text-xl text-jeoDark">
            Jeo<span className="text-jeoGreen">Kissan</span>
          </span>
        </button>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => handleNav(id)}
              className="text-jeoText hover:text-jeoGreen font-medium transition-colors focus:outline-none"
            >
              {label}
            </button>
          ))}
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
            className="px-5 py-2 text-white font-semibold rounded-lg transition-colors shadow-sm hover:opacity-90"
            style={{ background: "#16A34A" }}
          >
            Join Now
          </Link>
        </div>

        <button
          className="md:hidden text-jeoText focus:outline-none"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t px-6 py-4 flex flex-col gap-4 shadow-lg">
          {navLinks.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => handleNav(id)}
              className="text-left text-jeoText hover:text-jeoGreen font-medium focus:outline-none"
            >
              {label}
            </button>
          ))}
          <div className="flex flex-col gap-2 pt-2 border-t">
            <Link
              to="/login"
              className="text-center py-2 text-jeoGreen font-semibold"
              onClick={() => setOpen(false)}
            >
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
