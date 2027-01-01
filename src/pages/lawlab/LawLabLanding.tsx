import { Link } from "react-router-dom";
import { AiStatusBanner } from "./AiStatusBanner";

export function LawLabLanding() {
  return (
    <div>
      <header className="grid-field border-b border-line">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <p className="eyebrow mb-6">Quantum Law Institute</p>
          <h1 className="mb-6 font-display text-5xl font-light sm:text-6xl">
            The Law Lab
            <span className="mt-3 block text-teal">Future legal systems</span>
          </h1>
          <p className="mx-auto mb-10 max-w-3xl text-lg leading-relaxed text-mute">
            Legal research and productivity in the modern landscape are intertwining with AI. Welcome
            to the premier platform for automated litigation and compliance.
          </p>
          <Link to="/law-lab/dashboard" className="btn-primary">
            Enter system <span aria-hidden="true">→</span>
          </Link>
        </div>
      </header>
      <section className="mx-auto max-w-7xl px-6 py-16">
        <AiStatusBanner />
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-display text-3xl font-light">Strategic intelligence briefing</h2>
          <p className="mx-auto max-w-2xl text-mute">
            Executive summary of productivity shifts, AI adoption, and workflow optimization for the
            2025-2026 legal calendar.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "AI-Driven Research",
              body: "Attorneys now sift through data using natural language processing rather than keywords. Analysis, prediction, and custom relevance sourcing sit in one workflow.",
            },
            {
              title: "Workflow & Productivity",
              body: "Firms reduce administrative burden through contract review, e-discovery, evidence analysis, and document automation.",
            },
            {
              title: "Metrics & Tools",
              body: "Billable hours, cases per lawyer, and time-to-value auditing, alongside the current legal-tech toolkit.",
            },
          ].map((card) => (
            <article key={card.title} className="border border-line bg-matte p-8">
              <h3 className="mb-3 font-display text-2xl font-light">{card.title}</h3>
              <p className="text-sm leading-relaxed text-mute">{card.body}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 border border-line bg-navy/40 p-8">
          <h3 className="mb-3 font-display text-2xl font-light">Strategic implementation advice</h3>
          <p className="mb-6 text-mute">71% of top UK firms use legal tech to boost productivity. To remain competitive:</p>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["Embrace Technology", "Adoption is rapidly increasing."],
              ["Prioritize Focus", "Set interruption-free time blocks for high-value tasks."],
              ["Outsource Non-Core", "Utilize LPO for document review to free up strategic time."],
            ].map(([title, body]) => (
              <div key={title} className="border-t-2 border-teal bg-void/60 p-4">
                <p className="mb-1 font-medium">{title}</p>
                <p className="text-sm text-mute">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
