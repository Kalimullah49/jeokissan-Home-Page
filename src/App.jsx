import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Login from "./Login";
import Registration from "./Registration";
import MandiRatePage from "./pages/MandiRatePage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/admin/mandi-rates" element={<MandiRatePage />} />
      </Routes>
    </Router>
  );
}

export default App;
