import { Link, useLocation } from "react-router-dom";
import { Shield } from "lucide-react";
import { clsx } from "clsx";

export function Header() {
  const location = useLocation();

  const navLinks = [
    { name: "Institute", path: "/institute" },
    { name: "Law Lab", path: "/law-lab" },
    { name: "Scanner", path: "/scanner" },
    { name: "Research", path: "/research" },
    { name: "Publications", path: "/publications" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-institutional-navy bg-institutional-dark/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-4">
          <div className="w-10 h-10 border-2 border-institutional-teal flex items-center justify-center">
            <div className="w-4 h-4 bg-institutional-teal rotate-45 animate-pulse"></div>
          </div>
          <div className="flex flex-col">
            <span className="font-sans font-bold tracking-tighter text-institutional-metallic text-lg leading-none">QUANTUM LAW</span>
            <span className="font-secondary text-[10px] tracking-[0.3em] uppercase text-institutional-teal leading-tight">Institute</span>
          </div>
        </Link>

        <nav className="hidden md:flex gap-8 text-[11px] font-medium tracking-widest uppercase">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={clsx(
                "transition-colors hover:text-white",
                location.pathname === link.path ? "text-institutional-teal border-b border-institutional-teal pb-1" : "text-institutional-metallic/70"
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-3 font-secondary text-[11px] font-medium tracking-widest uppercase text-institutional-metallic/50 border-r border-institutional-navy pr-4">
            <Link to="/en" className="text-institutional-teal">EN</Link>
            <Link to="/ba" className="opacity-30 hover:opacity-100 transition-opacity">BA</Link>
          </div>
          <Link
            to="/contact"
            className="inline-flex h-10 items-center justify-center bg-institutional-teal px-6 py-2 font-secondary text-xs uppercase font-bold tracking-widest text-institutional-dark transition-all hover:bg-[#00e2c4] focus:outline-none"
          >
            INQUIRY
          </Link>
        </div>
      </div>
    </header>
  );
}
