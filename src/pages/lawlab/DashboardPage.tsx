import { Link } from "react-router-dom";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AiStatusBanner } from "./AiStatusBanner";

const activityData = [
  { time: "08:00", cases: 12 },
  { time: "10:00", cases: 35 },
  { time: "12:00", cases: 88 },
  { time: "14:00", cases: 65 },
  { time: "16:00", cases: 92 },
  { time: "18:00", cases: 45 },
];

export function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-6 py-10">
      <AiStatusBanner />
      <div className="border border-line bg-matte p-8">
        <h1 className="mb-2 font-display text-4xl font-light">Welcome to THE LAW LAB</h1>
        <p className="mb-8 max-w-2xl text-mute">
          The Quantum Law Institute's advanced interface for AI-driven legal processes. Initiate Ninja
          AI Lawyers for multidisciplinary analysis and automated filing.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link to="/law-lab/lawsuit" className="btn-primary">Start new case</Link>
          <Link to="/law-lab/chat" className="btn-ghost">AI consultation</Link>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          ["Active Lawsuits", "1,284", "+12% this week"],
          ["Compliance Rate", "99.8%", "Global Standards"],
          ["Jurisdictions", "194", "Cross-border active"],
          ["AI Accuracy", "98.2%", "Legal Predictions"],
        ].map(([label, value, sub]) => (
          <div key={label} className="border border-line bg-matte p-6">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-teal">Live</p>
            <p className="text-3xl font-light">{value}</p>
            <p className="text-sm text-mute">{label}</p>
            <p className="mt-2 text-xs text-mute">{sub}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="border border-line bg-matte p-6 lg:col-span-2">
          <h2 className="mb-6 font-mono text-xs uppercase tracking-[0.18em]">Case processing volume</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1c2a44" />
                <XAxis dataKey="time" stroke="#8a97ad" tick={{ fontSize: 12 }} />
                <YAxis stroke="#8a97ad" tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ backgroundColor: "#0a0d13", borderColor: "#1c2a44", color: "#e7ecf3" }} />
                <Area type="monotone" dataKey="cases" stroke="#2de1c2" fill="#2de1c233" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="border border-line bg-matte p-6">
          <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.18em]">Legal intelligence feed</h2>
          <div className="space-y-3">
            {[
              ["New AML Regulations in EU", "2m ago", "Critical"],
              ["Offshore Account Freeze: Cayman", "14m ago", "High"],
              ["Space Law Amendment Ratified", "1h ago", "Medium"],
              ["Virtual Casino Licensure Update", "3h ago", "Low"],
            ].map(([title, time, level]) => (
              <div key={title} className="border-l-2 border-teal bg-void/50 p-3">
                <div className="mb-1 flex justify-between font-mono text-[10px] text-mute">
                  <span>{time}</span>
                  <span className={level === "Critical" ? "text-signal" : "text-teal"}>{level}</span>
                </div>
                <p className="text-sm">{title}</p>
              </div>
            ))}
          </div>
          <Link to="/law-lab/financial" className="btn-ghost mt-4 w-full justify-center">
            View full report
          </Link>
        </div>
      </div>
    </div>
  );
}
