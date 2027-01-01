import { Link } from "react-router-dom";
import { Seo } from "../components/layout/Seo";
import { QuantumScanner } from "../components/scanner/QuantumScanner";
import { ConsultationForm } from "../components/forms/ConsultationForm";
import { DISCIPLINES, IDENTITY_PILLARS } from "../data/site";

export function HomePage() {
  return (
    <main>
      <Seo
        title="Quantum Law Institute · The Law Lab"
        path="/"
      />
      <section className="grid-field relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-navy-2 blur-[140px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-[1.1fr_1fr] lg:py-28">
          <div>
            <p className="eyebrow mb-6">Quantum Law Institute · The Law Lab</p>
            <h1 className="mb-8 font-display text-5xl font-light leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              The era of reactive law is over. <em className="text-teal">Adaptive intelligence</em> has begun.
            </h1>
            <p className="mb-10 max-w-xl text-lg leading-relaxed text-mute">
              Q-LAW is no longer just a firm. It is a Law Laboratory — engineering the frameworks that
              will govern the next generation of AI, digital assets, and global regulatory compliance.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#consult" className="btn-primary">
                Engage the Lab <span aria-hidden="true">→</span>
              </a>
              <Link className="btn-ghost" to="/vision">
                Read our vision
              </Link>
            </div>
          </div>
          <QuantumScanner />
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-7xl md:grid-cols-2">
          <div className="border-line p-10 md:border-r lg:p-14">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-mute">Then · Tradition</p>
            <p className="font-display text-3xl font-light leading-snug text-ink/60">
              Stone pillars and brass scales. Precedent and paper. Advice delivered as a static document.
            </p>
          </div>
          <div className="border-t border-line bg-navy/40 p-10 md:border-t-0 lg:p-14">
            <p className="eyebrow mb-4">Now · Quantum Intelligence</p>
            <p className="font-display text-3xl font-light leading-snug">
              Agility, precision, and predictive intelligence. Legal systems that adapt as fast as the
              regulation they govern.
            </p>
          </div>
        </div>
      </section>

      <section id="disciplines" className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-4">Research disciplines</p>
              <h2 className="max-w-2xl font-display text-4xl font-light sm:text-5xl">
                Navigating the intersection of law and technology.
              </h2>
            </div>
            <p className="max-w-sm text-mute">
              From Digital Jurisprudence to Constitutional Engineering, we build the tools institutions
              need for a world of algorithmic law.
            </p>
          </div>
          <div className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {DISCIPLINES.map((item) => (
              <article key={item.code} className="group relative border-b border-r border-line p-8 transition hover:bg-navy/50">
                <span className="absolute left-0 top-0 h-px w-0 bg-teal transition-all duration-500 group-hover:w-full" />
                <p className="mb-8 font-mono text-[11px] tracking-[0.2em] text-teal">{item.code}</p>
                <h3 className="mb-3 text-xl font-medium">{item.title}</h3>
                <p className="text-sm leading-relaxed text-mute">{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="grid-field border-b border-line bg-matte">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
          <p className="eyebrow mb-4">Our visual identity</p>
          <h2 className="mb-14 max-w-3xl font-display text-4xl font-light sm:text-5xl">
            The interface is the methodology.
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {IDENTITY_PILLARS.map((item, index) => (
              <div key={item.label} className="border border-line bg-void/70 p-8">
                <p className="mb-6 font-mono text-xs text-mute">0{index + 1}</p>
                <h3 className="mb-2 text-xl font-medium">{item.label}</h3>
                <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.16em] text-teal">{item.swatch}</p>
                <p className="leading-relaxed text-mute">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow mb-3">Press release</p>
            <p className="max-w-3xl font-display text-2xl font-light sm:text-3xl">
              Quantum Law Institute announces transition to Adaptive Legal Systems Architecture.
            </p>
          </div>
          <Link className="btn-ghost shrink-0" to="/news">
            Read the release
          </Link>
        </div>
      </section>

      <section id="consult" className="scroll-mt-20">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-20 lg:grid-cols-[1fr_1.2fr] lg:py-28">
          <div>
            <p className="eyebrow mb-4">Engage the Lab</p>
            <h2 className="mb-6 font-display text-4xl font-light sm:text-5xl">
              Bring us the regulatory problem no one has mapped yet.
            </h2>
            <p className="mb-8 leading-relaxed text-mute">
              We work with institutional clients operating in high-security, high-precision environments
              — on AI governance, digital asset regulation, and cross-jurisdictional compliance.
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-mute">
              Welcome to <span className="text-teal">The Law Lab</span>.
            </p>
          </div>
          <ConsultationForm />
        </div>
      </section>
    </main>
  );
}
