import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes, FaLeaf } from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "How It Works", href: "#how-it-works" },
    { label: "Benefits", href: "#benefits" },
    { label: "Commodities", href: "#commodities" },
    { label: "Dashboard", href: "#dashboard" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-jeoGreen rounded-lg flex items-center justify-center">
            <FaLeaf className="text-white text-sm" />
          </div>
          <span className="font-bold text-xl text-jeoDark">
            Jeo<span className="text-jeoGreen">Kissan</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-jeoText hover:text-jeoGreen font-medium transition-colors"
            >
              {l.label}
            </a>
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

      {open && (
        <div className="md:hidden bg-white border-t px-6 py-4 flex flex-col gap-4 shadow-lg">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-jeoText hover:text-jeoGreen font-medium"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <div className="flex flex-col gap-2 pt-2 border-t">
            <Link to="/login" className="text-center py-2 text-jeoGreen font-semibold">
              Sign In
            </Link>
            <Link
              to="/register"
              className="text-center py-2 bg-jeoGreen text-white font-semibold rounded-lg"
            >
              Join Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
