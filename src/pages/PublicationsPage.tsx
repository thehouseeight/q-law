import { Link } from "react-router-dom";
import { Seo } from "../components/layout/Seo";

const PAPERS = [
  {
    code: "QLI-WP-01",
    title: "Adaptive Legal Systems Architecture",
    kind: "White paper",
    summary: "Why institutional clients need living legal intelligence rather than static advice documents.",
  },
  {
    code: "QLI-RB-02",
    title: "Quantum Scanner: Jurisdictional Delta Method",
    kind: "Research brief",
    summary: "How the scanner flags inconsistencies across US, EU, UK, Singapore, Japan, and Swiss regimes.",
  },
  {
    code: "QLI-IR-03",
    title: "AI Governance for Deployed Models",
    kind: "Institutional report",
    summary: "Accountability, documentation, and oversight structures for organizations operating AI at scale.",
  },
  {
    code: "QLI-LD-04",
    title: "Machine-Readable Statute Drafting Notes",
    kind: "Legislative draft",
    summary: "Working notes on digital jurisprudence and evidentiary questions in algorithmic decision-making.",
  },
];

export function PublicationsPage() {
  return (
    <main>
      <Seo
        title="Publications · Quantum Law Institute"
        description="White papers, research briefs, institutional reports, and legislative drafts from Quantum Law Institute."
        path="/publications"
      />
      <header className="grid-field border-b border-line">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <p className="eyebrow mb-6">Institute · Publications</p>
          <h1 className="mb-6 font-display text-5xl font-light">Publications</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-mute">
            White papers, research briefs, institutional reports, and legislative drafts. Full texts
            are released through the Institute request channel.
          </p>
        </div>
      </header>
      <section className="mx-auto max-w-5xl space-y-4 px-6 py-16">
        {PAPERS.map((paper) => (
          <article key={paper.code} className="border border-line bg-matte p-8">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-teal">
              {paper.code} · {paper.kind}
            </p>
            <h2 className="mb-3 font-display text-3xl font-light">{paper.title}</h2>
            <p className="mb-6 text-mute">{paper.summary}</p>
            <Link to="/#consult" className="font-mono text-[11px] uppercase tracking-[0.18em] text-teal hover:text-ink">
              Request the text →
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
