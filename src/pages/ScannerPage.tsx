import { Seo } from "../components/layout/Seo";
import { QuantumScanner } from "../components/scanner/QuantumScanner";

const FEEDS = [
  { regime: "US-FED", status: "Delta flagged", note: "Federal financial rulemaking vs. model inventory guidance." },
  { regime: "EU-AIA", status: "Mapped", note: "AI Act obligations aligned to deployment and documentation duties." },
  { regime: "UK-FCA", status: "Mapped", note: "Consumer duty and operational resilience crosswalk complete." },
  { regime: "SG-MAS", status: "Delta flagged", note: "Digital token custody notice diverges from EU MiCA custody." },
  { regime: "JP-FSA", status: "Mapped", note: "Crypto-asset exchange rules indexed against FATF travel rule." },
  { regime: "CH-FINMA", status: "Mapped", note: "DLT licensing perimeter recorded for institutional custody." },
];

export function ScannerPage() {
  return (
    <main>
      <Seo
        title="Quantum Scanner · Quantum Law Institute"
        description="Live jurisdictional matrix for regulatory mapping, inconsistency detection, and cross-regime compliance."
        path="/scanner"
      />
      <header className="grid-field border-b border-line">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <p className="eyebrow mb-6">Division · Scanner</p>
          <h1 className="mb-6 font-display text-5xl font-light">The Quantum Scanner</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-mute">
            A grid-based interface that parses regulatory datasets, flags jurisdictional deltas, and
            keeps institutional clients ahead of the next static memo.
          </p>
        </div>
      </header>
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.1fr_1fr]">
        <QuantumScanner />
        <div className="space-y-4">
          {FEEDS.map((item) => (
            <article key={item.regime} className="border border-line bg-matte p-5">
              <div className="mb-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em]">
                <span className="text-teal">{item.regime}</span>
                <span className={item.status === "Delta flagged" ? "text-signal" : "text-mute"}>{item.status}</span>
              </div>
              <p className="text-sm text-mute">{item.note}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
