import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { requestFinancialAnalysis } from "../../services/geminiClient";
import { AiStatusBanner } from "./AiStatusBanner";

const complianceData = [
  { name: "GDPR", score: 92 },
  { name: "PSD2", score: 85 },
  { name: "AML/CFT", score: 78 },
  { name: "FATCA", score: 88 },
  { name: "Basel III", score: 95 },
];

const sectorRiskData = [
  { name: "Virtual Casinos", value: 45, color: "#f2b84b" },
  { name: "Offshore Banks", value: 30, color: "#2de1c2" },
  { name: "DeFi Platforms", value: 15, color: "#8a97ad" },
  { name: "Trad. Banking", value: 10, color: "#e7ecf3" },
];

export function FinancialPage() {
  const [scenario, setScenario] = useState("");
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function analyze() {
    if (!scenario) return;
    setBusy(true);
    try {
      setAnalysis(await requestFinancialAnalysis(scenario));
    } catch (error) {
      setAnalysis(error instanceof Error ? error.message : "Error retrieving financial intelligence.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-6 py-10">
      <AiStatusBanner />
      <div className="grid gap-6 md:grid-cols-3">
        {[
          ["Global risk index", "High", "Driven by virtual assets and cross-border volatility."],
          ["Active jurisdictions", "142", "Monitoring OFCs and major financial hubs."],
          ["Open banking APIs", "98.4%", "Uptime for PSD2 compliant interfaces."],
        ].map(([label, value, note]) => (
          <div key={label} className="border border-line bg-matte p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute">{label}</p>
            <p className="mt-2 text-3xl font-light">{value}</p>
            <p className="mt-3 text-xs text-mute">{note}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="border border-line bg-matte p-6">
          <h2 className="mb-6 font-mono text-xs uppercase tracking-[0.18em]">Regulatory adherence metrics</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={complianceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1c2a44" />
                <XAxis dataKey="name" stroke="#8a97ad" tick={{ fontSize: 12 }} />
                <YAxis stroke="#8a97ad" />
                <Tooltip contentStyle={{ backgroundColor: "#0a0d13", borderColor: "#1c2a44" }} />
                <Bar dataKey="score" fill="#2de1c2" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="border border-line bg-matte p-6">
          <h2 className="mb-6 font-mono text-xs uppercase tracking-[0.18em]">Sector risk allocation</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={sectorRiskData} dataKey="value" innerRadius={60} outerRadius={80} paddingAngle={5}>
                  {sectorRiskData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: "#0a0d13", borderColor: "#1c2a44" }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="border border-line bg-matte p-6">
        <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-teal">Ninja AI risk assessment</h2>
        <div className="flex flex-col gap-4 md:flex-row">
          <textarea
            className="form-input min-h-[120px] flex-1"
            value={scenario}
            onChange={(event) => setScenario(event.target.value)}
            placeholder="Paste financial scenario here..."
          />
          <button type="button" className="btn-primary md:w-48" onClick={analyze} disabled={busy || !scenario}>
            {busy ? "Analyzing…" : "Run analysis"}
          </button>
        </div>
        {analysis && (
          <div className="mt-6 border-l-2 border-teal bg-void/50 p-4">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">Analysis output</p>
            <p className="whitespace-pre-wrap text-sm leading-relaxed">{analysis}</p>
          </div>
        )}
      </div>
    </div>
  );
}
