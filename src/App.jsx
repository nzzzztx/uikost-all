import { Routes, Route } from "react-router-dom";

import MarketingLayout from "./layouts/MarketingLayout";
import KosLayout from "./layouts/KosLayout";

import MarketingPage from "./pages/MarketingPage";
import LandingPage from "./pages/LandingPage";
import RentalRequestPage from "./pages/RentalRequestPage";
import DemoKosDashboard from "./pages/DemoKosDashboard";

export default function App() {
  return (
    <Routes>

      {/* MARKETING */}
      <Route element={<MarketingLayout />}>
        <Route path="/" element={<MarketingPage />} />
      </Route>

      {/* KOS */}
      <Route element={<KosLayout />}>
        <Route path="/kos/:slug" element={<LandingPage />} />
        <Route path="/sewa/:roomId" element={<RentalRequestPage />} />
      </Route>

      <Route path="/kos/demo-dashboard" element={<DemoKosDashboard />} />
    </Routes>
  );
}
