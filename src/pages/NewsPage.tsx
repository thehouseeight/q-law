import { Link } from "react-router-dom";
import { Seo } from "../components/layout/Seo";

const TAGS = [
  "QuantumLaw",
  "LegalTech",
  "AI",
  "Governance",
  "Innovation",
  "TheLawLab",
  "DigitalJurisprudence",
];

export function NewsPage() {
  return (
    <main>
      <Seo
        title="Quantum Law Institute Announces Transition to Adaptive Legal Systems Architecture · Q-LAW"
        description="Quantum Law Institute (Q-LAW) launches THE LAW LAB, its new digital institutional platform for regulatory intelligence engineering."
        path="/news"
      />
      <header className="grid-field border-b border-line">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <p className="eyebrow mb-6">Newsroom · For immediate release</p>
          <h1 className="font-display text-4xl font-light leading-[1.1] sm:text-5xl">
            Quantum Law Institute Announces Transition to Adaptive Legal Systems Architecture
          </h1>
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl gap-14 px-6 py-16 lg:grid-cols-[1fr_280px] lg:py-20">
        <article className="prose-lab">
          <p>
            Quantum Law Institute (Q-LAW) today announced the official launch of its new digital
            institutional platform, <strong>THE LAW LAB</strong>, marking a significant pivot from
            traditional legal consulting to advanced regulatory intelligence engineering.
          </p>
          <p>
            The new platform introduces a proprietary <strong>“Quantum Scanner”</strong> interface,
            designed to visualize complex jurisdictional mappings and regulatory inconsistencies.
            Moving away from traditional white-label legal aesthetics, Q-LAW has implemented a
            sophisticated, dark-mode governmental UI designed to provide a high-focus environment for
            institutional clients.
          </p>
          <blockquote className="my-10 border-l-2 border-teal pl-6 font-display text-2xl font-light leading-snug text-ink">
            “The legal landscape is undergoing a radical digital transformation. By moving toward a
            ‘Law Lab’ model, we are providing our clients with more than just advice; we are providing
            the technological architecture necessary to navigate a world of algorithmic law and rapid
            regulatory shifts.”
            <footer className="mt-4 font-mono text-[11px] not-italic uppercase tracking-[0.18em] text-mute">
              — Quantum Law Institute
            </footer>
          </blockquote>
          <h2 className="mb-4 mt-12 font-display text-2xl font-light">About Quantum Law Institute</h2>
          <p>
            Quantum Law Institute is a research-driven organization dedicated to the engineering of
            adaptive legal systems, digital jurisprudence, and future governance architecture.
          </p>
        </article>
        <aside className="space-y-6 self-start lg:sticky lg:top-24">
          <div className="border border-line bg-matte p-6">
            <p className="eyebrow mb-3">Media contact</p>
            <p className="mb-4 text-sm text-mute">
              Press and media enquiries are handled through the Institute's request channel.
            </p>
            <Link className="text-sm text-teal underline underline-offset-4" to="/#consult">
              Contact the Institute
            </Link>
          </div>
          <div className="border border-line bg-matte p-6">
            <p className="eyebrow mb-3">Tags</p>
            <ul className="flex flex-wrap gap-2 font-mono text-[11px] text-mute">
              {TAGS.map((tag) => (
                <li key={tag} className="border border-line px-2 py-1">
                  #{tag}
                </li>
              ))}
            </ul>
          </div>
          <Link className="btn-ghost w-full justify-center" to="/vision">
            Read the vision essay
          </Link>
        </aside>
      </div>
    </main>
  );
}
