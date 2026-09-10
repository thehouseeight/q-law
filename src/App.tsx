import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import type { ReactNode } from "react";
import { Header } from "./components/navigation/Header";
import { Footer } from "./components/footer/Footer";
import { Hero } from "./components/hero/Hero";
import { LegalScanner } from "./components/scanner/LegalScanner";
import { ContactPage } from "./pages/ContactPage";
import { LoadingScreen } from "./components/loading/LoadingScreen";
import { NinjaOSPage } from "./pages/NinjaOSPage";
import { AnimatedBackground } from "./components/background/AnimatedBackground";

/**
 * Root Layout Component
 * Provides global SEO via Helmet and common structure (Header, Main, Footer)
 */
function Layout({ children }: { children: ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Quantum Law Institute",
    "url": "https://q-law.us",
    "logo": "https://q-law.us/logo.svg",
    "description": "Advanced legal systems architecture and regulatory intelligence institute",
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-institutional-teal selection:text-institutional-dark relative">
      <AnimatedBackground />
      <Helmet>
        <title>Quantum Law Institute | THE LAW LAB</title>
        <meta name="description" content="Advanced legal systems architecture, regulatory intelligence, digital jurisprudence, constitutional engineering, and institutional governance research." />
        <meta name="keywords" content="Digital Law, AI Governance, Regulatory Intelligence, Constitutional Engineering, Financial Regulation, Law Laboratory, Legal Systems Research" />
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      </Helmet>
      
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}

/**
 * Home Page Component
 */
function HomePage() {
  return (
    <div className="flex flex-col">
      <section className="flex flex-col lg:flex-row min-h-[calc(100vh-5rem)] border-b border-institutional-navy bg-institutional-dark/40 backdrop-blur-sm">
        <div className="w-full lg:w-1/2 p-8 sm:p-16 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-institutional-navy relative overflow-hidden">
          <Hero />
        </div>
        
        <div className="w-full lg:w-1/2 flex flex-col bg-[#03070C]/80 p-1 min-h-[600px] lg:min-h-0 backdrop-blur-md">
          <div className="flex-1 relative border border-institutional-navy overflow-hidden">
            <LegalScanner />
            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-institutional-teal to-transparent shadow-[0_0_15px_#00C2A8] opacity-40"></div>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto w-full py-24">
        <div className="mb-12 border-b border-institutional-navy pb-4">
          <h2 className="font-secondary text-xs tracking-[0.2em] text-institutional-teal mb-2">DIVISION I</h2>
          <h3 className="font-serif text-3xl text-white">Digital Law Scanner Module</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
        <div className="glass-panel p-8 rounded-lg">
          <div className="h-10 w-10 bg-institutional-navy flex items-center justify-center rounded-sm mb-6 border border-institutional-teal/30">
            <span className="font-secondary text-xs text-institutional-teal">01</span>
          </div>
          <h4 className="font-serif text-xl text-white mb-4">Legal Mapping</h4>
          <p className="font-sans text-sm text-institutional-metallic/80 leading-relaxed mb-6">
            Cross-jurisdiction analysis, EU acquis alignment, and regulatory inconsistency detection.
          </p>
          <ul className="space-y-2 font-secondary text-[10px] tracking-widest text-institutional-teal">
            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-institutional-teal" /> RISK DETECTION</li>
            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-institutional-teal" /> ACQUIS ALIGNMENT</li>
          </ul>
        </div>
        
        <div className="glass-panel p-8 rounded-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 font-secondary text-[8px] tracking-[0.3em] text-institutional-teal/30">AI_ACTIVE</div>
          <div className="h-10 w-10 bg-institutional-navy flex items-center justify-center rounded-sm mb-6 border border-institutional-teal/30">
            <span className="font-secondary text-xs text-institutional-teal">02</span>
          </div>
          <h4 className="font-serif text-xl text-white mb-4">AI Intelligence</h4>
          <p className="font-sans text-sm text-institutional-metallic/80 leading-relaxed mb-6">
            Legislative summarization, compliance forecasting, and semantic law comparison.
          </p>
          <ul className="space-y-2 font-secondary text-[10px] tracking-widest text-institutional-teal">
            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-institutional-teal" /> FORECASTING ENGINE</li>
            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-institutional-teal" /> SEMANTIC COMPARISON</li>
          </ul>
        </div>

        <div className="glass-panel p-8 rounded-lg">
          <div className="h-10 w-10 bg-institutional-navy flex items-center justify-center rounded-sm mb-6 border border-institutional-teal/30">
            <span className="font-secondary text-xs text-institutional-teal">03</span>
          </div>
          <h4 className="font-serif text-xl text-white mb-4">Publications</h4>
          <p className="font-sans text-sm text-institutional-metallic/80 leading-relaxed mb-6">
            White papers, research briefs, institutional reports, and legislative drafts.
          </p>
          <ul className="space-y-2 font-secondary text-[10px] tracking-widest text-institutional-teal">
            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-institutional-teal" /> AI GOVERNANCE PAPERS</li>
            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-institutional-teal" /> LEGISLATIVE DRAFTS</li>
          </ul>
        </div>
        </div>
      </section>
    </div>
  );
}

/**
 * Placeholder component for other routes
 */
function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] text-center px-4">
      <h1 className="font-serif text-4xl text-white mb-4">{title}</h1>
      <p className="font-sans text-institutional-metallic/70 max-w-md mx-auto">
        This division is currently under development. Institutional access will be granted upon completion of the security audit.
      </p>
    </div>
  );
}

export default function App() {
  const [initialLoad, setInitialLoad] = useState(true);

  return (
    <BrowserRouter>
      <AnimatePresence>
        {initialLoad && <LoadingScreen key="loading" onComplete={() => setInitialLoad(false)} />}
      </AnimatePresence>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/institute" element={<PlaceholderPage title="Institute Architecture" />} />
          <Route path="/law-lab" element={<PlaceholderPage title="The Law Lab" />} />
          <Route path="/scanner" element={<div className="p-8 max-w-7xl mx-auto"><LegalScanner /></div>} />
          <Route path="/research" element={<PlaceholderPage title="Research Divisions" />} />
          <Route path="/publications" element={<PlaceholderPage title="Publications" />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/ninja-os" element={<NinjaOSPage />} />
          <Route path="*" element={<PlaceholderPage title="System Path Not Found" />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
