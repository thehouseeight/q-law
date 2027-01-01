import { useState } from "react";
import { requestLawsuitDraft } from "../../services/geminiClient";
import { AiStatusBanner } from "./AiStatusBanner";

const JURISDICTIONS = [
  "International Court of Arbitration",
  "United States District Court (SDNY)",
  "High Court of Justice (UK)",
  "European Court of Justice",
  "Singapore International Commercial Court",
  "Mars Colony Legal Outpost 1",
];

export function LawsuitPage() {
  const [plaintiff, setPlaintiff] = useState("");
  const [defendant, setDefendant] = useState("");
  const [jurisdiction, setJurisdiction] = useState(JURISDICTIONS[0]);
  const [claim, setClaim] = useState("");
  const [draft, setDraft] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function generate() {
    if (!plaintiff || !defendant || !claim) {
      setError("All fields are required to initiate legal protocol.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const result = await requestLawsuitDraft({
        plaintiff,
        defendant,
        jurisdiction,
        claimDetails: claim,
      });
      setDraft(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to connect to Legal Core.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <AiStatusBanner />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4 border border-line bg-matte p-6">
          <h1 className="font-display text-3xl font-light">Case initialization</h1>
          <label className="form-label">Plaintiff identity</label>
          <input className="form-input" value={plaintiff} onChange={(e) => setPlaintiff(e.target.value)} placeholder="e.g. Quantum Industries Ltd." />
          <label className="form-label">Defendant identity</label>
          <input className="form-input" value={defendant} onChange={(e) => setDefendant(e.target.value)} placeholder="e.g. Global Tech Corp." />
          <label className="form-label">Jurisdiction</label>
          <select className="form-input" value={jurisdiction} onChange={(e) => setJurisdiction(e.target.value)}>
            {JURISDICTIONS.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <label className="form-label">Cause of action / claim details</label>
          <textarea className="form-input" rows={5} value={claim} onChange={(e) => setClaim(e.target.value)} placeholder="Describe the breach of contract, damages, or infringement..." />
          {error && <p className="border-l-2 border-signal pl-3 text-sm text-signal">{error}</p>}
          <button type="button" className="btn-primary" onClick={generate} disabled={loading}>
            {loading ? "Processing precedents..." : "Initiate lawsuit protocol"}
          </button>
        </div>
        <div className="min-h-[420px] border border-line bg-void/70 p-6">
          <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.18em]">Document preview</h2>
          {loading ? (
            <p className="text-mute">Accessing Global Precedents Database...</p>
          ) : draft ? (
            <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-mute">{draft}</pre>
          ) : (
            <p className="italic text-mute">Awaiting input parameters for draft generation...</p>
          )}
        </div>
      </div>
    </div>
  );
}
