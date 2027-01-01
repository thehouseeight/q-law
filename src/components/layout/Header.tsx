import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Logo } from "../brand/Logo";
import { NAV_PRIMARY } from "../../data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-2 py-1 font-mono text-[11px] uppercase tracking-[0.18em] transition hover:text-ink ${
      isActive ? "text-teal" : "text-mute"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-void/80 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-teal focus:px-4 focus:py-2 focus:text-void"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Logo />
          <span className="leading-tight">
            <span className="block font-mono text-sm font-semibold tracking-[0.2em]">Q-LAW</span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-mute sm:block">
              Quantum Law Institute
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex xl:gap-4">
          {NAV_PRIMARY.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={linkClass}
            >
              {item.name}
            </NavLink>
          ))}
          <Link
            to="/#consult"
            className="ml-2 hidden border border-teal/60 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-teal transition hover:bg-teal hover:text-void md:inline-block"
          >
            Engage the Lab
          </Link>
        </nav>

        <div className="flex items-center gap-3 xl:hidden">
          <Link
            to="/#consult"
            className="border border-teal/60 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-teal"
          >
            Engage
          </Link>
          <button
            type="button"
            className="border border-line p-2 text-ink"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="border-t border-line px-6 py-4 xl:hidden">
          <div className="flex flex-col gap-2">
            {NAV_PRIMARY.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {item.name}
              </NavLink>
            ))}
            <NavLink to="/contact" className={linkClass} onClick={() => setOpen(false)}>
              Contact
            </NavLink>
            <NavLink to="/ninja-os" className={linkClass} onClick={() => setOpen(false)}>
              Ninja Legal OS
            </NavLink>
          </div>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
            {location.pathname}
          </p>
        </nav>
      )}
    </header>
  );
}
