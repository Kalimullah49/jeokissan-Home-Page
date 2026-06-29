import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  FaLeaf, FaMapMarkerAlt, FaEdit, FaBolt, FaCheckCircle,
  FaSearch, FaArrowLeft,
} from "react-icons/fa";
import { MdOutlineStorefront } from "react-icons/md";

/* ── Raw CSV data embedded ─────────────────────────────────── */
const RAW = [
  ["Aadu (Peach)",160,140,150,"Islamabad"],["Aadu Special",250,240,245,"Islamabad"],["Aloo Bukhara (Plum)",395,385,390,"Islamabad"],["Aam Anwar Ratol (Mango)",350,340,345,"Islamabad"],["Aam Chaunsa (Mango)",340,330,335,"Islamabad"],["Aam Dusehri (Mango)",235,225,230,"Islamabad"],["Aam Desi (Mango)",115,105,110,"Islamabad"],["Aam Sindhri (Mango)",250,230,240,"Islamabad"],["Aam Langra (Mango)",140,130,135,"Islamabad"],["Aam Malda (Mango)",120,110,115,"Islamabad"],["Papita (Papaya)",360,350,355,"Islamabad"],["Tarbooz (Watermelon)",46,42,44,"Islamabad"],["Jamun",310,300,305,"Islamabad"],["Kharbooza Safaid (Melon)",80,75,77.5,"Islamabad"],["Khubani Peeli (Apricot)",160,150,155,"Islamabad"],["Khubani Safaid (Apricot)",280,270,275,"Islamabad"],["Saib Irani (Apple)",420,410,415,"Islamabad"],["Saib Safaid Awal (Apple)",280,260,270,"Islamabad"],["Falsa",260,250,255,"Islamabad"],["Kela / Dozen (Banana)",215,205,210,"Islamabad"],["Khajoor Irani (Dates)",470,440,455,"Islamabad"],["Khajoor Aseel (Dates)",360,340,350,"Islamabad"],["Garma (Cantaloupe)",130,120,125,"Islamabad"],["Nariyal / Piece (Coconut)",500,480,490,"Islamabad"],["Chiku (Sapodilla)",230,220,225,"Islamabad"],
  ["Kela Darja Awal (Banana / Dozen)",129,148,138.5,"Karachi"],["Kela Darja Doem (Banana / Dozen)",105,121,113,"Karachi"],["Papeeta Darja Awal (Papaya)",116,133,124.5,"Karachi"],["Papeeta Darja Doem (Papaya)",100,115,107.5,"Karachi"],["Saib Kulu Darja Awal (Apple)",185,213,199,"Karachi"],["Saib Kulu Darja Doem (Apple)",165,190,177.5,"Karachi"],["Saib Golden Darja Awal (Apple)",238,274,256,"Karachi"],["Saib Golden Darja Doem (Apple)",210,242,226,"Karachi"],["Grape Fruit Darja Awal (per piece)",30,35,32.5,"Karachi"],["Grape Fruit Darja Doem (per piece)",25,29,27,"Karachi"],["Kharbooza Darja Awal (Melon)",106,122,114,"Karachi"],["Kharbooza Darja Doem (Melon)",100,115,107.5,"Karachi"],["Tarbooz Gol (Watermelon Round)",63,72,67.5,"Karachi"],["Tarbooz Lamba (Watermelon Long)",63,72,67.5,"Karachi"],["Aloo Bukhara (Plum)",240,276,258,"Karachi"],["Mosambi Darja Awal (Sweet Lime / Dozen)",180,207,193.5,"Karachi"],["Mosambi Darja Doem (Sweet Lime / Dozen)",160,184,172,"Karachi"],["Chiku Darja Awal (Sapodilla)",83,95,89,"Karachi"],["Chiku Darja Doem (Sapodilla)",55,63,59,"Karachi"],["Khajoor Irani Muzafati Awal (Dates)",580,667,623.5,"Karachi"],["Khajoor Irani Muzafati Doem (Dates)",500,575,537.5,"Karachi"],["Khajoor Zahidi Basra Awal (Dates)",500,575,537.5,"Karachi"],["Khajoor Zahidi Basra Doem (Dates)",450,518,484,"Karachi"],["Garma (Cantaloupe)",110,127,118.5,"Karachi"],["Gola Litchi",91,105,98,"Karachi"],["Khubani Darja Awal (Apricot)",170,196,183,"Karachi"],["Khubani Darja Doem (Apricot)",150,173,161.5,"Karachi"],["Aaru Darja Awal (Peach)",159,183,171,"Karachi"],["Aaru Darja Doem (Peach)",130,150,140,"Karachi"],["Aam Dusehri (Mango)",150,173,161.5,"Karachi"],["Aam Saroli (Mango)",140,161,150.5,"Karachi"],["Aam Sindhri (Mango)",140,161,150.5,"Karachi"],["Aam Langra (Mango)",165,190,177.5,"Karachi"],["Falsa",140,161,150.5,"Karachi"],["Jamun",200,230,215,"Karachi"],["Amrood (Guava)",120,138,129,"Karachi"],["Anar Darja Awal Irani (Pomegranate)",350,403,376.5,"Karachi"],["Aam Anwar Ratol (Mango)",160,184,172,"Karachi"],["Aam Chaunsa Awal (Mango)",160,184,172,"Karachi"],
  ["Aadu (Peach)",160,140,150,"Rawalpindi"],["Aadu Special",250,240,245,"Rawalpindi"],["Aloo Bukhara (Plum)",395,385,390,"Rawalpindi"],["Aam Anwar Ratol (Mango)",350,340,345,"Rawalpindi"],["Aam Chaunsa (Mango)",340,330,335,"Rawalpindi"],["Aam Dusehri (Mango)",235,225,230,"Rawalpindi"],["Aam Desi (Mango)",115,105,110,"Rawalpindi"],["Aam Sindhri (Mango)",250,230,240,"Rawalpindi"],["Aam Langra (Mango)",140,130,135,"Rawalpindi"],["Aam Malda (Mango)",120,110,115,"Rawalpindi"],["Papita (Papaya)",360,350,355,"Rawalpindi"],["Tarbooz (Watermelon)",46,42,44,"Rawalpindi"],["Jamun",310,300,305,"Rawalpindi"],["Kharbooza Safaid (Melon)",80,75,77.5,"Rawalpindi"],["Khubani Peeli (Apricot)",160,150,155,"Rawalpindi"],["Khubani Safaid (Apricot)",280,270,275,"Rawalpindi"],["Saib Irani (Apple)",420,410,415,"Rawalpindi"],["Saib Safaid Awal (Apple)",280,260,270,"Rawalpindi"],["Falsa",260,250,255,"Rawalpindi"],["Kela / Dozen (Banana)",215,205,210,"Rawalpindi"],["Khajoor Irani (Dates)",470,440,455,"Rawalpindi"],["Khajoor Aseel (Dates)",360,340,350,"Rawalpindi"],["Garma (Cantaloupe)",130,120,125,"Rawalpindi"],["Nariyal / Piece (Coconut)",500,480,490,"Rawalpindi"],["Chiku (Sapodilla)",230,220,225,"Rawalpindi"],
  ["Kela Darja Awal (Banana / Dozen)",129,148,138.5,"Lahore"],["Kela Darja Doem (Banana / Dozen)",105,121,113,"Lahore"],["Papeeta Darja Awal (Papaya)",116,133,124.5,"Lahore"],["Papeeta Darja Doem (Papaya)",100,115,107.5,"Lahore"],["Saib Kulu Darja Awal (Apple)",185,213,199,"Lahore"],["Saib Kulu Darja Doem (Apple)",165,190,177.5,"Lahore"],["Saib Golden Darja Awal (Apple)",238,274,256,"Lahore"],["Saib Golden Darja Doem (Apple)",210,242,226,"Lahore"],["Grape Fruit Darja Awal (per piece)",30,35,32.5,"Lahore"],["Grape Fruit Darja Doem (per piece)",25,29,27,"Lahore"],["Kharbooza Darja Awal (Melon)",106,122,114,"Lahore"],["Kharbooza Darja Doem (Melon)",100,115,107.5,"Lahore"],["Tarbooz Gol (Watermelon Round)",63,72,67.5,"Lahore"],["Tarbooz Lamba (Watermelon Long)",63,72,67.5,"Lahore"],["Aloo Bukhara (Plum)",240,276,258,"Lahore"],["Mosambi Darja Awal (Sweet Lime / Dozen)",180,207,193.5,"Lahore"],["Mosambi Darja Doem (Sweet Lime / Dozen)",160,184,172,"Lahore"],["Chiku Darja Awal (Sapodilla)",83,95,89,"Lahore"],["Chiku Darja Doem (Sapodilla)",55,63,59,"Lahore"],["Khajoor Irani Muzafati Awal (Dates)",580,667,623.5,"Lahore"],["Khajoor Irani Muzafati Doem (Dates)",500,575,537.5,"Lahore"],["Khajoor Zahidi Basra Awal (Dates)",500,575,537.5,"Lahore"],["Khajoor Zahidi Basra Doem (Dates)",450,518,484,"Lahore"],["Garma (Cantaloupe)",110,127,118.5,"Lahore"],["Gola Litchi",91,105,98,"Lahore"],["Khubani Darja Awal (Apricot)",170,196,183,"Lahore"],["Khubani Darja Doem (Apricot)",150,173,161.5,"Lahore"],["Aaru Darja Awal (Peach)",159,183,171,"Lahore"],["Aaru Darja Doem (Peach)",130,150,140,"Lahore"],["Aam Dusehri (Mango)",150,173,161.5,"Lahore"],["Aam Saroli (Mango)",140,161,150.5,"Lahore"],["Aam Sindhri (Mango)",140,161,150.5,"Lahore"],["Aam Langra (Mango)",165,190,177.5,"Lahore"],["Falsa",140,161,150.5,"Lahore"],["Jamun",200,230,215,"Lahore"],["Amrood (Guava)",120,138,129,"Lahore"],["Anar Darja Awal Irani (Pomegranate)",350,403,376.5,"Lahore"],["Aam Anwar Ratol (Mango)",160,184,172,"Lahore"],["Aam Chaunsa Awal (Mango)",160,184,172,"Lahore"],
  ["Aadu (Peach)",160,140,150,"Peshawar"],["Aadu Special",250,240,245,"Peshawar"],["Aloo Bukhara (Plum)",395,385,390,"Peshawar"],["Aam Anwar Ratol (Mango)",350,340,345,"Peshawar"],["Aam Chaunsa (Mango)",340,330,335,"Peshawar"],["Aam Dusehri (Mango)",235,225,230,"Peshawar"],["Aam Desi (Mango)",115,105,110,"Peshawar"],["Aam Sindhri (Mango)",250,230,240,"Peshawar"],["Aam Langra (Mango)",140,130,135,"Peshawar"],["Aam Malda (Mango)",120,110,115,"Peshawar"],["Papita (Papaya)",360,350,355,"Peshawar"],["Tarbooz (Watermelon)",46,42,44,"Peshawar"],["Jamun",310,300,305,"Peshawar"],["Kharbooza Safaid (Melon)",80,75,77.5,"Peshawar"],["Khubani Peeli (Apricot)",160,150,155,"Peshawar"],["Khubani Safaid (Apricot)",280,270,275,"Peshawar"],["Saib Irani (Apple)",420,410,415,"Peshawar"],["Saib Safaid Awal (Apple)",280,260,270,"Peshawar"],["Falsa",260,250,255,"Peshawar"],["Kela / Dozen (Banana)",215,205,210,"Peshawar"],["Khajoor Irani (Dates)",470,440,455,"Peshawar"],["Khajoor Aseel (Dates)",360,340,350,"Peshawar"],["Garma (Cantaloupe)",130,120,125,"Peshawar"],["Nariyal / Piece (Coconut)",500,480,490,"Peshawar"],["Chiku (Sapodilla)",230,220,225,"Peshawar"],
  ["Kela Darja Awal (Banana / Dozen)",129,148,138.5,"Quetta"],["Kela Darja Doem (Banana / Dozen)",105,121,113,"Quetta"],["Papeeta Darja Awal (Papaya)",116,133,124.5,"Quetta"],["Papeeta Darja Doem (Papaya)",100,115,107.5,"Quetta"],["Saib Kulu Darja Awal (Apple)",185,213,199,"Quetta"],["Saib Kulu Darja Doem (Apple)",165,190,177.5,"Quetta"],["Saib Golden Darja Awal (Apple)",238,274,256,"Quetta"],["Saib Golden Darja Doem (Apple)",210,242,226,"Quetta"],["Grape Fruit Darja Awal (per piece)",30,35,32.5,"Quetta"],["Grape Fruit Darja Doem (per piece)",25,29,27,"Quetta"],["Kharbooza Darja Awal (Melon)",106,122,114,"Quetta"],["Kharbooza Darja Doem (Melon)",100,115,107.5,"Quetta"],["Tarbooz Gol (Watermelon Round)",63,72,67.5,"Quetta"],["Tarbooz Lamba (Watermelon Long)",63,72,67.5,"Quetta"],["Aloo Bukhara (Plum)",240,276,258,"Quetta"],["Mosambi Darja Awal (Sweet Lime / Dozen)",180,207,193.5,"Quetta"],["Mosambi Darja Doem (Sweet Lime / Dozen)",160,184,172,"Quetta"],["Chiku Darja Awal (Sapodilla)",83,95,89,"Quetta"],["Chiku Darja Doem (Sapodilla)",55,63,59,"Quetta"],["Khajoor Irani Muzafati Awal (Dates)",580,667,623.5,"Quetta"],["Khajoor Irani Muzafati Doem (Dates)",500,575,537.5,"Quetta"],["Khajoor Zahidi Basra Awal (Dates)",500,575,537.5,"Quetta"],["Khajoor Zahidi Basra Doem (Dates)",450,518,484,"Quetta"],["Garma (Cantaloupe)",110,127,118.5,"Quetta"],["Gola Litchi",91,105,98,"Quetta"],["Khubani Darja Awal (Apricot)",170,196,183,"Quetta"],["Khubani Darja Doem (Apricot)",150,173,161.5,"Quetta"],["Aaru Darja Awal (Peach)",159,183,171,"Quetta"],["Aaru Darja Doem (Peach)",130,150,140,"Quetta"],["Aam Dusehri (Mango)",150,173,161.5,"Quetta"],["Aam Saroli (Mango)",140,161,150.5,"Quetta"],["Aam Sindhri (Mango)",140,161,150.5,"Quetta"],["Aam Langra (Mango)",165,190,177.5,"Quetta"],["Falsa",140,161,150.5,"Quetta"],["Jamun",200,230,215,"Quetta"],["Amrood (Guava)",120,138,129,"Quetta"],["Anar Darja Awal Irani (Pomegranate)",350,403,376.5,"Quetta"],["Aam Anwar Ratol (Mango)",160,184,172,"Quetta"],["Aam Chaunsa Awal (Mango)",160,184,172,"Quetta"],
];

const INITIAL_DATA = RAW.map(([commodityName, price1, price2, averagePrice, city], i) => ({
  id: i + 1,
  commodityName,
  systemName: "",
  pricePerKg: "",
  price1,
  price2,
  averagePrice,
  city,
}));

const CITIES = ["Islamabad", "Rawalpindi", "Lahore", "Karachi", "Peshawar", "Quetta"];

const CITY_COLORS = {
  Islamabad:  { bg: "bg-blue-50",   active: "bg-blue-600",   text: "text-blue-600",   border: "border-blue-200",   activeBorder: "border-blue-600"   },
  Rawalpindi: { bg: "bg-orange-50", active: "bg-orange-500", text: "text-orange-500", border: "border-orange-200", activeBorder: "border-orange-500" },
  Lahore:     { bg: "bg-purple-50", active: "bg-purple-600", text: "text-purple-600", border: "border-purple-200", activeBorder: "border-purple-600" },
  Karachi:    { bg: "bg-teal-50",   active: "bg-teal-600",   text: "text-teal-600",   border: "border-teal-200",   activeBorder: "border-teal-600"   },
  Peshawar:   { bg: "bg-rose-50",   active: "bg-rose-600",   text: "text-rose-600",   border: "border-rose-200",   activeBorder: "border-rose-600"   },
  Quetta:     { bg: "bg-amber-50",  active: "bg-amber-500",  text: "text-amber-500",  border: "border-amber-200",  activeBorder: "border-amber-500"  },
};

export default function MandiRatePage() {
  const [data, setData]             = useState(INITIAL_DATA);
  const [city, setCity]             = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [customPrice, setCustomPrice] = useState("");
  const [search, setSearch]         = useState("");
  const [feedback, setFeedback]     = useState(null);

  const cityRows = useMemo(() =>
    city ? data.filter((r) => r.city === city) : [],
    [data, city]
  );

  const filteredRows = useMemo(() => {
    if (!search.trim()) return cityRows;
    const q = search.toLowerCase();
    return cityRows.filter((r) => r.commodityName.toLowerCase().includes(q));
  }, [cityRows, search]);

  const selectedRow = data.find((r) => r.id === selectedId) ?? null;

  const showFeedback = (msg, type = "success") => {
    setFeedback({ msg, type });
    setTimeout(() => setFeedback(null), 2500);
  };

  const handleCityClick = (c) => {
    setCity(c);
    setSelectedId(null);
    setSearch("");
    setCustomPrice("");
  };

  const handleAutoUpdate = () => {
    if (!selectedRow) return showFeedback("Please select a row first.", "error");
    setData((prev) =>
      prev.map((r) => r.id === selectedId ? { ...r, pricePerKg: r.price1 } : r)
    );
    showFeedback(`Price Per Kg auto-set to Rs ${selectedRow.price1} for "${selectedRow.commodityName}".`);
  };

  const handleManualInsert = () => {
    if (!selectedRow) return showFeedback("Please select a row first.", "error");
    const val = parseFloat(customPrice);
    if (isNaN(val) || val < 0) return showFeedback("Enter a valid numeric price.", "error");
    setData((prev) =>
      prev.map((r) => r.id === selectedId ? { ...r, pricePerKg: val } : r)
    );
    showFeedback(`Price Per Kg manually set to Rs ${val} for "${selectedRow.commodityName}".`);
    setCustomPrice("");
  };

  const colors = city ? CITY_COLORS[city] : CITY_COLORS.Islamabad;

  return (
    <div className="min-h-screen bg-jeoBg">
      {/* ── Top bar ── */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-jeoGreen transition-colors font-medium">
              <FaArrowLeft className="text-xs" /> Back to Home
            </Link>
            <span className="text-gray-200">|</span>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-jeoGreen rounded-lg flex items-center justify-center">
                <FaLeaf className="text-white text-sm" />
              </div>
              <span className="font-bold text-jeoDark text-lg">Jeo<span className="text-jeoGreen">Kissan</span></span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <MdOutlineStorefront className="text-jeoGreen text-xl" />
            <span className="font-bold text-jeoText text-lg">Daily Mandi Rate List</span>
          </div>
          <div className="text-sm text-gray-400">
            {new Date().toLocaleDateString("en-PK", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">

        {/* ── City selector ── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Select City to View Rates</p>
          <div className="flex flex-wrap gap-3">
            {CITIES.map((c) => {
              const col = CITY_COLORS[c];
              const isActive = city === c;
              return (
                <button
                  key={c}
                  onClick={() => handleCityClick(c)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl border-2 font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                    isActive
                      ? `${col.active} text-white ${col.activeBorder} shadow-md`
                      : `${col.bg} ${col.text} ${col.border} hover:shadow-sm`
                  }`}
                >
                  <FaMapMarkerAlt className="text-xs" />
                  {c}
                  <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${isActive ? "bg-white/25 text-white" : "bg-white text-gray-500"}`}>
                    {data.filter((r) => r.city === c).length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Show content only when a city is selected ── */}
        {city && (
          <>
            {/* ── Admin action panel ── */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-jeoGreen/10 flex items-center justify-center">
                  <FaEdit className="text-jeoGreen text-sm" />
                </div>
                <div>
                  <p className="font-bold text-jeoText text-sm">Admin Action Panel</p>
                  <p className="text-xs text-gray-400">
                    {selectedRow ? `Selected: "${selectedRow.commodityName}"` : "Select a row from the table below to edit its price"}
                  </p>
                </div>
                {selectedRow && (
                  <span className="ml-auto text-xs font-bold px-3 py-1.5 rounded-full bg-green-50 text-jeoGreen border border-green-100">
                    Row #{selectedRow.id} selected
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-end gap-4">
                {/* Custom price input */}
                <div className="flex-1 min-w-[200px]">
                  <label className="block text-xs font-semibold text-jeoText mb-1.5">
                    Custom Price <span className="text-gray-400 font-normal">(Rs per Kg)</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={customPrice}
                    onChange={(e) => setCustomPrice(e.target.value)}
                    placeholder="e.g. 250"
                    className="w-full rounded-xl border border-gray-200 bg-jeoBg px-4 py-3 text-sm text-jeoText placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-jeoGreen/30 focus:border-jeoGreen transition-all"
                  />
                </div>

                {/* Insert Manually */}
                <button
                  onClick={handleManualInsert}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all hover:-translate-y-0.5 ${
                    selectedRow
                      ? "bg-jeoGreen text-white shadow-md hover:bg-green-700"
                      : "bg-gray-100 text-gray-400 cursor-not-allowed"
                  }`}
                  disabled={!selectedRow}
                >
                  <FaEdit className="text-xs" /> Insert Manually
                </button>

                {/* Update Auto */}
                <button
                  onClick={handleAutoUpdate}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all hover:-translate-y-0.5 ${
                    selectedRow
                      ? "bg-jeoOrange text-white shadow-md hover:opacity-90"
                      : "bg-gray-100 text-gray-400 cursor-not-allowed"
                  }`}
                  disabled={!selectedRow}
                >
                  <FaBolt className="text-xs" /> Update Price (Auto)
                </button>
              </div>

              {/* Feedback */}
              {feedback && (
                <div className={`mt-4 flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  feedback.type === "error"
                    ? "bg-red-50 text-red-600 border border-red-100"
                    : "bg-green-50 text-jeoGreen border border-green-100"
                }`}>
                  <FaCheckCircle className="flex-shrink-0" />
                  {feedback.msg}
                </div>
              )}
            </div>

            {/* ── Table ── */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              {/* Table header bar */}
              <div className={`px-6 py-4 flex items-center justify-between gap-4 flex-wrap border-b border-gray-100`}>
                <div className="flex items-center gap-3">
                  <div className={`w-2.5 h-2.5 rounded-full ${colors.active}`} />
                  <h3 className="font-bold text-jeoText">{city} — Commodity Rates</h3>
                  <span className="text-xs bg-gray-100 text-gray-500 px-2.5 py-1 rounded-full font-semibold">
                    {filteredRows.length} items
                  </span>
                </div>
                <div className="relative">
                  <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => { setSearch(e.target.value); setSelectedId(null); }}
                    placeholder="Search commodity..."
                    className="pl-8 pr-4 py-2 text-sm rounded-xl border border-gray-200 bg-jeoBg text-jeoText placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-jeoGreen/20 focus:border-jeoGreen transition-all w-56"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      {["#", "Commodity Name", "System Name", "Price Per Kg", "Price 1 (Darja Awal)", "Price 2 (Darja Doem)", "Avg Price", "City"].map((h) => (
                        <th key={h} className="px-4 py-3.5 text-left text-xs font-bold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredRows.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="text-center py-12 text-gray-400">
                          <FaSearch className="mx-auto text-2xl mb-2 opacity-30" />
                          <p>No commodities match "{search}"</p>
                        </td>
                      </tr>
                    ) : (
                      filteredRows.map((row) => {
                        const isSelected = row.id === selectedId;
                        return (
                          <tr
                            key={row.id}
                            onClick={() => { setSelectedId(isSelected ? null : row.id); setCustomPrice(""); }}
                            className={`cursor-pointer transition-all duration-150 ${
                              isSelected
                                ? "bg-green-50 border-l-4 border-jeoGreen"
                                : "hover:bg-gray-50 border-l-4 border-transparent"
                            }`}
                          >
                            <td className="px-4 py-3.5 text-gray-400 font-medium">{row.id}</td>
                            <td className="px-4 py-3.5 font-semibold text-jeoText whitespace-nowrap">{row.commodityName}</td>
                            <td className="px-4 py-3.5 text-gray-400 italic">{row.systemName || "—"}</td>
                            <td className="px-4 py-3.5">
                              {row.pricePerKg !== "" ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-green-50 text-jeoGreen font-bold text-xs border border-green-100">
                                  Rs {row.pricePerKg}
                                </span>
                              ) : (
                                <span className="text-gray-300 text-xs">Not set</span>
                              )}
                            </td>
                            <td className="px-4 py-3.5 font-semibold text-jeoText">Rs {row.price1}</td>
                            <td className="px-4 py-3.5 text-gray-500">Rs {row.price2}</td>
                            <td className="px-4 py-3.5 text-gray-500">Rs {row.averagePrice}</td>
                            <td className="px-4 py-3.5">
                              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${CITY_COLORS[row.city].bg} ${CITY_COLORS[row.city].text} ${CITY_COLORS[row.city].border}`}>
                                {row.city}
                              </span>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* ── Empty state when no city selected ── */}
        {!city && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 rounded-3xl bg-jeoGreen/10 flex items-center justify-center mb-6">
              <MdOutlineStorefront className="text-jeoGreen text-4xl" />
            </div>
            <h3 className="text-xl font-extrabold text-jeoText mb-2">Select a City to Begin</h3>
            <p className="text-gray-400 text-sm max-w-xs">Choose one of the 6 cities above to view and manage the daily mandi commodity rate list.</p>
          </div>
        )}
      </div>
    </div>
  );
}
