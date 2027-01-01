import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { HomePage } from "./pages/HomePage";
import { VisionPage } from "./pages/VisionPage";
import { NewsPage } from "./pages/NewsPage";
import { InstitutePage } from "./pages/InstitutePage";
import { ScannerPage } from "./pages/ScannerPage";
import { ResearchPage } from "./pages/ResearchPage";
import { PublicationsPage } from "./pages/PublicationsPage";
import { ContactPage } from "./pages/ContactPage";
import { NinjaOSPage } from "./pages/NinjaOSPage";
import { BaPage } from "./pages/BaPage";
import { NotFoundPage, PrivacyPage, TermsPage } from "./pages/LegalPages";
import { LawLabLayout } from "./pages/lawlab/LawLabLayout";
import { LawLabLanding } from "./pages/lawlab/LawLabLanding";
import { DashboardPage } from "./pages/lawlab/DashboardPage";
import { ChatPage } from "./pages/lawlab/ChatPage";
import { LawsuitPage } from "./pages/lawlab/LawsuitPage";
import { FinancialPage } from "./pages/lawlab/FinancialPage";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/vision" element={<VisionPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/institute" element={<InstitutePage />} />
          <Route path="/institute/about" element={<Navigate to="/institute" replace />} />
          <Route path="/scanner" element={<ScannerPage />} />
          <Route path="/research" element={<ResearchPage />} />
          <Route path="/publications" element={<PublicationsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/ninja-os" element={<NinjaOSPage />} />
          <Route path="/ba" element={<BaPage />} />
          <Route path="/en" element={<Navigate to="/" replace />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/law-lab" element={<LawLabLayout />}>
            <Route index element={<LawLabLanding />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="chat" element={<ChatPage />} />
            <Route path="lawsuit" element={<LawsuitPage />} />
            <Route path="financial" element={<FinancialPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
