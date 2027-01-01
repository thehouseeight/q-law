import { Seo } from "../components/layout/Seo";
import { DISCIPLINES } from "../data/site";

export function ResearchPage() {
  return (
    <main>
      <Seo
        title="Research Divisions · Quantum Law Institute"
        description="Research divisions of Quantum Law Institute covering digital jurisprudence, AI governance, digital assets, and adaptive legal systems."
        path="/research"
      />
      <header className="grid-field border-b border-line">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <p className="eyebrow mb-6">Institute · Research</p>
          <h1 className="mb-6 font-display text-5xl font-light">Research divisions</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-mute">
            Each division maintains a living map of statutes, supervisory guidance, and institutional
            practice. The output is method, not a static opinion letter.
          </p>
        </div>
      </header>
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid border-l border-t border-line md:grid-cols-2">
          {DISCIPLINES.map((item) => (
            <article key={item.code} className="border-b border-r border-line p-8">
              <p className="mb-6 font-mono text-[11px] tracking-[0.2em] text-teal">{item.code}</p>
              <h2 className="mb-3 font-display text-3xl font-light">{item.title}</h2>
              <p className="leading-relaxed text-mute">{item.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
