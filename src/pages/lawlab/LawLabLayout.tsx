import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Seo } from "../../components/layout/Seo";

const MODULES = [
  { to: "/law-lab", label: "Overview", end: true },
  { to: "/law-lab/dashboard", label: "Command Center" },
  { to: "/law-lab/chat", label: "Ninja AI Lawyer" },
  { to: "/law-lab/lawsuit", label: "Auto-Litigation" },
  { to: "/law-lab/financial", label: "Financial Intel" },
];

export function LawLabLayout() {
  const location = useLocation();
  const titles: Record<string, string> = {
    "/law-lab": "The Law Lab · Ninja AI Lawyers",
    "/law-lab/dashboard": "Command Center · The Law Lab",
    "/law-lab/chat": "Ninja AI Lawyer · The Law Lab",
    "/law-lab/lawsuit": "Auto-Litigation · The Law Lab",
    "/law-lab/financial": "Financial Intelligence · The Law Lab",
  };

  return (
    <main>
      <Seo
        title={titles[location.pathname] || "The Law Lab · Quantum Law Institute"}
        description="Ninja AI Lawyers: lawyer chat, lawsuit generator, compliance dashboard, and financial intelligence from Quantum Law Institute."
        path={location.pathname}
      />
      <div className="border-b border-line bg-matte">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-6 py-3">
          <span className="mr-3 font-mono text-[10px] uppercase tracking-[0.2em] text-teal">Law Lab modules</span>
          {MODULES.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] ${
                  isActive ? "bg-teal text-void" : "text-mute hover:text-ink"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
      <Outlet />
    </main>
  );
}
