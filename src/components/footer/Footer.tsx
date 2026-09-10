import { Link } from "react-router-dom";
import { Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-institutional-navy bg-institutional-slate mt-24">
      <div className="mx-auto flex flex-col px-10 py-16 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8 border-b border-institutional-navy pb-16">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-4 mb-6">
              <div className="w-8 h-8 border border-institutional-teal flex items-center justify-center">
                <div className="w-3 h-3 bg-institutional-teal rotate-45 opacity-50"></div>
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-bold tracking-tighter text-institutional-metallic text-sm leading-none">QUANTUM LAW</span>
                <span className="font-secondary text-[8px] tracking-[0.3em] uppercase text-institutional-teal leading-tight mt-1">Institute</span>
              </div>
            </Link>
            <p className="font-secondary text-[11px] text-institutional-metallic/60 leading-relaxed max-w-xs tracking-wider mb-8">
              Systematic research and development of advanced digital jurisprudence and regulatory intelligence frameworks.
            </p>
            <div className="flex items-center gap-6">
              <Link to="/social/linkedin" className="font-secondary text-[10px] uppercase tracking-[0.2em] text-institutional-teal hover:text-white transition-colors">
                LinkedIn
              </Link>
              <Link to="/social/twitter" className="font-secondary text-[10px] uppercase tracking-[0.2em] text-institutional-teal hover:text-white transition-colors">
                X/Twitter
              </Link>
            </div>
          </div>
          
          <div>
            <h3 className="font-secondary text-[10px] font-bold tracking-[0.2em] text-institutional-teal mb-6 uppercase">Divisions</h3>
            <ul className="space-y-4">
              <li><Link to="/law-lab" className="font-secondary tracking-widest text-[11px] uppercase text-institutional-metallic/70 hover:text-white transition-colors">The Law Lab</Link></li>
              <li><Link to="/scanner" className="font-secondary tracking-widest text-[11px] uppercase text-institutional-metallic/70 hover:text-white transition-colors">Scanner Engine</Link></li>
              <li><Link to="/research" className="font-secondary tracking-widest text-[11px] uppercase text-institutional-metallic/70 hover:text-white transition-colors">Regulatory Research</Link></li>
              <li><Link to="/publications" className="font-secondary tracking-widest text-[11px] uppercase text-institutional-metallic/70 hover:text-white transition-colors">Academic Press</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-secondary text-[10px] font-bold tracking-[0.2em] text-institutional-teal mb-6 uppercase">Institute</h3>
            <ul className="space-y-4">
              <li><Link to="/institute/about" className="font-secondary tracking-widest text-[11px] uppercase text-institutional-metallic/70 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/institute/partners" className="font-secondary tracking-widest text-[11px] uppercase text-institutional-metallic/70 hover:text-white transition-colors">Strategic Partners</Link></li>
              <li><Link to="/institute/governance" className="font-secondary tracking-widest text-[11px] uppercase text-institutional-metallic/70 hover:text-white transition-colors">Governance</Link></li>
              <li><Link to="/contact" className="font-secondary tracking-widest text-[11px] uppercase text-institutional-metallic/70 hover:text-white transition-colors">Institutional Inquiry</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-secondary text-[10px] font-bold tracking-[0.2em] text-institutional-teal mb-6 uppercase">Systems</h3>
            <ul className="space-y-4">
              <li><Link to="/portal" className="font-secondary tracking-widest text-[11px] uppercase text-institutional-metallic/70 hover:text-white transition-colors">Member Portal</Link></li>
              <li><Link to="/dashboard" className="font-secondary tracking-widest text-[11px] uppercase text-institutional-metallic/70 hover:text-white transition-colors">Regulatory Dashboard</Link></li>
              <li><Link to="/simulator" className="font-secondary tracking-widest text-[11px] uppercase text-institutional-metallic/70 hover:text-white transition-colors">Constitutional Simulator</Link></li>
              <li><Link to="/ninja-os" className="font-secondary tracking-widest text-[11px] uppercase text-institutional-teal hover:text-white transition-colors border-l-2 border-institutional-teal pl-2">Ninja Legal OS</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-secondary tracking-widest uppercase">
          <div className="flex gap-8 items-center">
            <span className="opacity-40 tracking-[0.3em]">System Status: <span className="text-institutional-teal opacity-100 uppercase">Operational</span></span>
            <span className="opacity-40 tracking-[0.3em] hidden sm:block">Geo-Deployment: <span className="text-institutional-metallic opacity-100 underline decoration-institutional-navy">EU.NORTH.V1</span></span>
          </div>
          <div className="flex gap-6 items-center opacity-50">
            <span>&copy; {new Date().getFullYear()} Q-LAW INSTITUTE</span>
            <div className="hidden sm:block w-1 h-1 bg-institutional-navy rounded-full"></div>
            <Link to="/privacy" className="hover:text-institutional-teal transition-colors">PRIVACY</Link>
            <Link to="/terms" className="hover:text-institutional-teal transition-colors">TERMS</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
