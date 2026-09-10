import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Globe, Scale, TrendingUp, ShieldAlert, Cpu, Activity } from "lucide-react";

export function NinjaOSPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F8F9FA]/90 backdrop-blur-sm text-[#002147] font-sans selection:bg-[#00F2FF] selection:text-[#002147]">
      <Helmet>
        <title>NINJA LEGAL OS | The Global Infrastructure for Automated Jurisprudence</title>
      </Helmet>

      {/* Sub-System Authority Bar */}
      <div className="sticky top-16 z-40 w-full border-b border-[#002147]/10 bg-white/90 backdrop-blur-md shadow-sm">
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-[#D4AF37]" />
            <span className="font-serif text-sm font-bold tracking-widest uppercase text-[#002147]" style={{ fontFamily: '"Playfair Display", serif' }}>
              NINJA OS
            </span>
          </div>
          <nav className="hidden md:flex gap-6 text-[10px] font-bold tracking-widest uppercase text-[#002147]/70">
            <a href="#frameworks" className="hover:text-[#002147] transition-colors relative group">
              Legal Frameworks
              <span className="absolute -bottom-4 left-0 w-full h-[2px] bg-[#D4AF37] scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
            </a>
            <a href="#engine" className="hover:text-[#002147] transition-colors relative group">
              AI Lawsuit Engine
              <span className="absolute -bottom-4 left-0 w-full h-[2px] bg-[#00F2FF] scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
            </a>
            <a href="#math" className="hover:text-[#002147] transition-colors relative group">
              Mathematical Assessments
              <span className="absolute -bottom-4 left-0 w-full h-[2px] bg-[#D4AF37] scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
            </a>
            <a href="#compliance" className="hover:text-[#002147] transition-colors relative group">
              Global Compliance
              <span className="absolute -bottom-4 left-0 w-full h-[2px] bg-[#D4AF37] scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
            </a>
          </nav>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-[#002147]/60 text-xs">
              <Globe className="h-4 w-4" />
              <span>GLOBAL</span>
            </div>
            <button className="bg-[#002147] text-white px-4 py-1.5 text-[10px] font-bold tracking-widest uppercase hover:bg-[#003366] transition-colors">
              Secure Login
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#002147]/80 backdrop-blur-sm text-white pt-24 pb-32">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(#D4AF37 1px, transparent 1px), linear-gradient(90deg, #D4AF37 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#001529]/80"></div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3 py-1 border border-[#00F2FF]/30 rounded-full text-[10px] uppercase tracking-widest text-[#00F2FF] mb-8 bg-[#00F2FF]/5"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-[#00F2FF] animate-pulse"></div>
            Jurisdiction: Verified Active
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-5xl md:text-7xl mb-6 max-w-4xl mx-auto leading-tight" style={{ fontFamily: '"Playfair Display", serif' }}
          >
            The Global Standard for <span className="text-[#D4AF37] italic">Algorithmic Justice.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-white/80 max-w-2xl mx-auto mb-12 font-light"
          >
            Integrating multidisciplinary legal intelligence with mathematical precision to serve individuals, corporations, and states.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <button className="bg-[#002147] border border-[#00F2FF] text-[#00F2FF] px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-[#00F2FF] hover:text-[#002147] transition-all flex items-center justify-center gap-3 shadow-[0_0_15px_rgba(0,242,255,0.3)]">
              <Cpu className="h-4 w-4" />
              Start AI Case Analysis
            </button>
            <button className="border border-[#D4AF37] text-[#D4AF37] px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#002147] transition-all flex items-center justify-center gap-3">
              <Globe className="h-4 w-4" />
              Explore Global Standards
            </button>
          </motion.div>
        </div>
      </section>

      {/* Core Capabilities Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-[#002147] mb-4" style={{ fontFamily: '"Playfair Display", serif' }}>Core Capabilities</h2>
          <div className="h-1 w-12 bg-[#D4AF37] mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 cursor-default">
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-10 border-t-4 border-[#002147] shadow-lg hover:border-[#D4AF37] transition-all group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Scale className="h-24 w-24 text-[#002147]" />
            </div>
            <div className="w-12 h-12 bg-[#002147]/5 flex items-center justify-center rounded-full mb-6 group-hover:bg-[#D4AF37]/10 transition-colors">
              <Scale className="h-6 w-6 text-[#002147] group-hover:text-[#D4AF37] transition-colors" />
            </div>
            <h3 className="font-serif text-xl font-bold mb-3" style={{ fontFamily: '"Playfair Display", serif' }}>Automated Litigation</h3>
            <p className="text-sm text-[#002147]/70 leading-relaxed">
              Drafting, filing, and cross-border management. Intelligent orchestration of multiparty suits utilizing precedent-aware generative algorithms.
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-10 border-t-4 border-[#002147] shadow-lg hover:border-[#D4AF37] transition-all group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <ShieldAlert className="h-24 w-24 text-[#002147]" />
            </div>
            <div className="w-12 h-12 bg-[#002147]/5 flex items-center justify-center rounded-full mb-6 group-hover:bg-[#D4AF37]/10 transition-colors">
              <ShieldAlert className="h-6 w-6 text-[#002147] group-hover:text-[#D4AF37] transition-colors" />
            </div>
            <h3 className="font-serif text-xl font-bold mb-3" style={{ fontFamily: '"Playfair Display", serif' }}>Global Compliance</h3>
            <p className="text-sm text-[#002147]/70 leading-relaxed">
              EU, International, and Emerging Tech law alignment. Real-time scanning against 140+ jurisdictional databases for immediate risk detection.
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-10 border-t-4 border-[#002147] shadow-lg hover:border-[#D4AF37] transition-all group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <TrendingUp className="h-24 w-24 text-[#002147]" />
            </div>
            <div className="w-12 h-12 bg-[#002147]/5 flex items-center justify-center rounded-full mb-6 group-hover:bg-[#D4AF37]/10 transition-colors">
              <TrendingUp className="h-6 w-6 text-[#002147] group-hover:text-[#D4AF37] transition-colors" />
            </div>
            <h3 className="font-serif text-xl font-bold mb-3" style={{ fontFamily: '"Playfair Display", serif' }}>Predictive Intelligence</h3>
            <p className="text-sm text-[#002147]/70 leading-relaxed">
              Outcome forecasting based on global precedents. Machine learning models evaluating judge tendencies, historical data, and jurisprudential shifts.
            </p>
          </motion.div>
        </div>
      </section>

      {/* The Mathematical Precision Section */}
      <section id="math" className="bg-[#001529] text-white py-0 border-y border-[#00F2FF]/20 flex flex-col md:flex-row">
        {/* Left: Infrastructure Blueprint */}
        <div className="flex-1 p-12 md:p-24 border-b md:border-b-0 md:border-r border-[#00F2FF]/10 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#00F2FF 1px, transparent 1px), linear-gradient(90deg, #00F2FF 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
          <div className="relative z-10">
            <h4 className="font-secondary tracking-widest text-[#00F2FF] text-[10px] uppercase mb-4 opacity-80">Infrastructure Analysis</h4>
            <h3 className="font-serif text-3xl mb-6" style={{ fontFamily: '"Playfair Display", serif' }}>Structural & Restoration Topology</h3>
            <p className="text-[#F8F9FA]/60 text-sm leading-relaxed mb-8 max-w-md">
              Calculating structural damages and 120-year restoration flows. Utilizing Digital Twins and BIM integrations for physical-to-legal liability mapping.
            </p>
            <div className="bg-[#002147]/50 p-6 border border-[#00F2FF]/20 rounded backdrop-blur-sm">
              <div className="flex justify-between items-end border-b border-[#00F2FF]/20 pb-3 mb-3">
                <span className="text-[10px] font-mono text-[#F8F9FA]/50 uppercase">Degradation Factor</span>
                <span className="font-mono text-[#00F2FF]">δ = 0.043v</span>
              </div>
              <div className="w-full h-1 bg-[#002147] mt-8 rounded overflow-hidden">
                <motion.div 
                  className="h-full bg-[#00F2FF]"
                  animate={{ width: ["0%", "100%", "43%"] }}
                  transition={{ duration: 3, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Financial Ledger */}
        <div className="flex-1 p-12 md:p-24 relative overflow-hidden bg-[#001020]">
          <div className="relative z-10">
            <h4 className="font-secondary tracking-widest text-[#D4AF37] text-[10px] uppercase mb-4 opacity-80">Financial Subsystem</h4>
            <h3 className="font-serif text-3xl mb-6" style={{ fontFamily: '"Playfair Display", serif' }}>Algorithmic Liability Ticker</h3>
            <p className="text-[#F8F9FA]/60 text-sm leading-relaxed mb-8 max-w-md">
              Predicting losses through Monte Carlo simulations and interest-rate volatility. Dynamic real-time estimation of class-action impacts and sovereign penalties.
            </p>
            
            <div className="space-y-4 font-mono text-[11px]">
              {[
                { name: "USD_RATE_VOLATILITY", val: "+1.42%", status: "simulating" },
                { name: "MONTE_CARLO_RISK_IDX", val: "84.22", status: "locked" },
                { name: "ASSET_DEPRECIATION_FX", val: "-0.91%", status: "calculating" }
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center bg-[#002147]/30 p-3 border-l-2 border-[#D4AF37]">
                  <span className="text-white/70">{item.name}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-[#F8F9FA]">{item.val}</span>
                    <span className={`text-[8px] uppercase px-2 py-0.5 rounded ${item.status === 'locked' ? 'bg-[#D4AF37]/20 text-[#D4AF37]' : 'bg-[#00F2FF]/20 text-[#00F2FF] animate-pulse'}`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
