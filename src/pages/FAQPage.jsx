import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  FaLeaf, FaChevronDown, FaSearch, FaHeadset, FaCalendarAlt,
  FaBars, FaTimes,
} from "react-icons/fa";

const faqs = [
  {
    q: "What is JeoKissan?",
    a: "JeoKissan is a modern agricultural system that tackles problems in the supply chain, like inefficiencies and gaps. It uses advanced technology and smart management solutions to connect every stakeholder from farm to consumer.",
  },
  {
    q: "What is the core mission of JeoKissan?",
    a: "Our mission is to boost profitability for everyone, especially farmers. We aim to cut out unnecessary steps and reduce reliance on middlemen. By doing this, we deliver greater value to the end consumer.",
  },
  {
    q: "Who can join the JeoKissan platform?",
    a: "Our ecosystem is built for many stakeholders: Admins, Farmers, Retailers, Riders, Warehouse Managers, Bulk Break Distributors, Consumers, Agri Store Owners, and Microfinance Banks.",
  },
  {
    q: "Where is JeoKissan headquartered?",
    a: "Our corporate office is on the 3rd Floor, Plaza No. 1 Acantilado Commercial, Bahria Town, Phase 7, Rawalpindi, Islamabad Capital Territory.",
  },
  {
    q: "Is the JeoKissan app easy to use for people outside of cities?",
    a: "Yes, we offer a simple mobile interface specifically designed for rural areas. The platform supports regional languages to ensure accessibility for all users regardless of location.",
  },
  {
    q: "Is my data and account secure?",
    a: "Absolutely. We offer secure dashboard access based on user roles using JSON Web Tokens (JWT) along with email and password authentication. All our endpoints are fully secured.",
  },
  {
    q: "How much does it cost to use the platform?",
    a: "The system provides a free plan, controlled and managed by an admin. Users can get started at no cost and upgrade as their needs grow.",
  },
  {
    q: "Are there premium features available?",
    a: "Yes. Premium plans let users create their own websites, connect with the JeoKissan app, and interact with other web stakeholders in the ecosystem.",
  },
  {
    q: "Can I track produce as it moves through the supply chain?",
    a: "Yes, our system tracks the entire journey from farm to retailer and consumer. This ensures full accountability and maintains quality control at every step.",
  },
  {
    q: "Does JeoKissan provide market trends and data?",
    a: "We give stakeholders real-time insights on demand and supply — including trends, availability, and pricing forecasts — so you can plan better without oversupplying or facing shortages.",
  },
  {
    q: "How does JeoKissan help farmers make more money?",
    a: "We connect farmers directly with retailers online, cutting out middlemen. This direct connection helps farmers achieve better prices for their produce and increase their overall income.",
  },
  {
    q: "How do farmers receive their payments?",
    a: "Farmers use our digital marketplace to sell their products and receive secure financial receipts. The administration manages the money flow to ensure fair and transparent transactions.",
  },
  {
    q: "Does JeoKissan offer financial assistance to farmers?",
    a: "Yes, JeoKissan will launch a microfinance system specifically designed to address farmers' financial needs, giving them access to capital when they need it most.",
  },
  {
    q: "Where can farmers buy seeds, fertilizers, and tools?",
    a: "Farmers can use JK Mall, which offers agricultural tools and supplies at competitive prices. This marketplace is designed to help boost farm productivity.",
  },
  {
    q: "How do retailers order inventory?",
    a: "Retailers sign up on our platform to browse available inventory, create demand orders, and receive goods with clear financial receipts — all in one streamlined digital process.",
  },
  {
    q: "What guarantees a stable supply for retailers?",
    a: "We use live inventory from our digital marketplace and optimize delivery routes to provide a steady supply for retailers, helping cut delays and reduce spoilage.",
  },
  {
    q: "How can retailers buy directly from JeoKissan?",
    a: "Retailers can purchase commodities directly on our platform. We also operate JK Express Vans — mobile shops that deliver fresh produce directly to consumers.",
  },
  {
    q: "How does JeoKissan manage transportation?",
    a: "We offer a complete transportation management system that lets you assign and track transport in real time, significantly cutting down on logistical delays.",
  },
  {
    q: "How do riders receive their daily tasks?",
    a: "Riders use their secure dashboard to view assigned orders, check quality, pick up goods from farms or warehouses, and deliver them to retailers — all tracked in real time.",
  },
  {
    q: "What is the role of the Warehouse Manager?",
    a: "Warehouse Managers monitor inventory levels, meet current demand, manage incoming and outgoing supplies, and handle payment reconciliation for their warehouse operations.",
  },
];

function AccordionItem({ item, isOpen, onToggle }) {
  return (
    <div
      className={`border rounded-2xl overflow-hidden transition-all duration-200 ${
        isOpen ? "border-jeoGreen/40 shadow-md shadow-green-50" : "border-gray-100 hover:border-gray-200"
      } bg-white`}
    >
      <button
        className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
        onClick={onToggle}
      >
        <div className="flex items-center gap-3">
          <span
            className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold transition-colors ${
              isOpen ? "bg-jeoGreen text-white" : "bg-gray-100 text-gray-400"
            }`}
          >
            Q
          </span>
          <span className={`font-semibold text-[15px] leading-snug ${isOpen ? "text-jeoGreen" : "text-jeoText"}`}>
            {item.q}
          </span>
        </div>
        <FaChevronDown
          className={`flex-shrink-0 text-gray-400 transition-transform duration-300 ${isOpen ? "rotate-180 text-jeoGreen" : ""}`}
        />
      </button>

      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <p className="px-6 pb-5 text-gray-500 leading-relaxed text-sm border-t border-gray-50 pt-4">
          {item.a}
        </p>
      </div>
    </div>
  );
}

function FAQNavbar() {
  const [open, setOpen] = useState(false);
  const links = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Commodities", href: "/#commodities" },
    { label: "Services", href: "#" },
    { label: "Contact Us", href: "#" },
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

        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.href}
              className="text-jeoText hover:text-jeoGreen font-medium text-sm transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:block">
          <Link
            to="/register"
            className="px-5 py-2.5 bg-jeoGreen text-white font-semibold rounded-lg hover:bg-green-700 transition-colors shadow-sm text-sm"
          >
            Join the Ecosystem
          </Link>
        </div>

        <button className="md:hidden text-jeoText" onClick={() => setOpen(!open)}>
          {open ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t px-6 py-4 flex flex-col gap-4 shadow-lg">
          {links.map((l) => (
            <Link key={l.label} to={l.href} className="text-jeoText hover:text-jeoGreen font-medium" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link to="/register" className="text-center py-2.5 bg-jeoGreen text-white font-semibold rounded-lg text-sm" onClick={() => setOpen(false)}>
            Join the Ecosystem
          </Link>
        </div>
      )}
    </nav>
  );
}

export default function FAQPage() {
  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState(null);

  const filtered = useMemo(() => {
    if (!search.trim()) return faqs;
    const q = search.toLowerCase();
    return faqs.filter(
      (f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)
    );
  }, [search]);

  const handleToggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <div className="min-h-screen bg-jeoBg font-sans">
      <FAQNavbar />

      <div className="pt-24 pb-20">
        <div className="max-w-3xl mx-auto px-6">

          <div className="text-center mb-12">
            <span className="inline-block bg-green-50 text-jeoGreen text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4">
              Help Center
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-jeoText mb-4 leading-tight">
              Frequently Asked <span className="text-jeoGreen">Questions</span>
            </h1>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Everything you need to know about the JeoKissan platform.
            </p>
          </div>

          <div className="relative mb-10">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setOpenIndex(null); }}
              placeholder="Search questions..."
              className="w-full pl-11 pr-5 py-4 rounded-2xl border border-gray-200 bg-white shadow-sm text-sm text-jeoText placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-jeoGreen/30 focus:border-jeoGreen transition"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <FaTimes size={14} />
              </button>
            )}
          </div>

          {filtered.length > 0 ? (
            <div className="space-y-3">
              {filtered.map((item, i) => (
                <AccordionItem
                  key={i}
                  item={item}
                  isOpen={openIndex === i}
                  onToggle={() => handleToggle(i)}
                />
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
            <p className="text-center text-xs text-gray-400 mt-4">
              Showing {filtered.length} of {faqs.length} questions
            </p>
          )}

          <div className="mt-16 rounded-3xl p-10 text-center text-white" style={{ background: "linear-gradient(135deg, #14532D 0%, #16A34A 100%)" }}>
            <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <FaHeadset className="text-2xl" />
            </div>
            <h2 className="text-2xl font-extrabold mb-2">Still have questions?</h2>
            <p className="text-green-200 mb-8 max-w-sm mx-auto text-sm">
              Our support team is here to help you find the answers you need.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href="mailto:hello@jeokissan.pk"
                className="flex items-center gap-2 px-6 py-3 bg-white text-jeoDark font-bold rounded-xl hover:bg-green-50 transition-all text-sm shadow-lg"
              >
                <FaHeadset /> Contact Support
              </a>
              <Link
                to="/register"
                className="flex items-center gap-2 px-6 py-3 bg-white/15 border border-white/30 text-white font-bold rounded-xl hover:bg-white/25 transition-all text-sm"
              >
                <FaCalendarAlt /> Schedule a Demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
