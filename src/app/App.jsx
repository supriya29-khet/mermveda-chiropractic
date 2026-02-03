import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header } from "@/app/components/Header";
import { Footer } from "@/app/components/Footer";
import { WhatsAppWidget } from "@/app/components/WhatsAppWidget";

import HomePage from "@/app/pages/HomePage";
import { TreatmentsPage } from "@/app/pages/TreatmentsPage";
import TreatmentDetailPage from "@/app/pages/TreatmentDetailPage";
import { AboutPage } from "@/app/pages/AboutPage";
import { ConditionPage } from "@/app/pages/ConditionPage";
import { ClinicsPage } from "@/app/pages/ClinicsPage";
import { PatientSuccessPage } from "@/app/pages/PatientSuccessPage";
import { ProcessSection } from "@/app/pages/ProcessSection";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/treatments" element={<TreatmentsPage />} />
            <Route path="/treatments/:slug" element={<TreatmentDetailPage />} />
            <Route path="/conditions/:id" element={<ConditionPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/process" element={<ProcessSection />} />
            <Route path="/clinics" element={<ClinicsPage />} />
            <Route path="/success-stories" element={<PatientSuccessPage />} />
            {/* Catch-all redirect to home */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>

        <Footer />
        <WhatsAppWidget />
      </div>
    </Router>
  );
}
