import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Registration from "./Registration";
import Login from "./Login";
import HomePage from "./pages/HomePage";
import FAQPage from "./pages/FAQPage";
import AboutPage from "./pages/AboutPage";
import AdminPage from "./pages/AdminPage";
import FarmerPage from "./pages/FarmerPage";
import RetailerPage from "./pages/RetailerPage";
import RiderPage from "./pages/RiderPage";
import WarehousePage from "./pages/WarehousePage";
import ContactPage from "./pages/ContactPage";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/stakeholders/admin" element={<AdminPage />} />
        <Route path="/stakeholders/farmer" element={<FarmerPage />} />
        <Route path="/stakeholders/retailer" element={<RetailerPage />} />
        <Route path="/stakeholders/rider" element={<RiderPage />} />
        <Route path="/stakeholders/warehouse" element={<WarehousePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
