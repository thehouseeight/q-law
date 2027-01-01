import { Link } from "react-router-dom";
import { Seo } from "../components/layout/Seo";

export function NinjaOSPage() {
  return (
    <main>
      <Seo
        title="Ninja Legal OS · Quantum Law Institute"
        description="The global infrastructure for automated jurisprudence: legal frameworks, AI lawsuit engine, mathematical assessments, and global compliance."
        path="/ninja-os"
      />
      <header className="grid-field border-b border-line">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <p className="eyebrow mb-6">Systems · Ninja Legal OS</p>
          <h1 className="mb-6 font-display text-5xl font-light leading-[1.08] sm:text-6xl">
            The global standard for algorithmic justice.
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-mute">
            Integrating multidisciplinary legal intelligence with mathematical precision to serve
            individuals, corporations, and states.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/law-lab/lawsuit" className="btn-primary">
              Start AI case analysis <span aria-hidden="true">→</span>
            </Link>
            <Link to="/law-lab" className="btn-ghost">
              Enter the Law Lab
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="eyebrow mb-4">Core capabilities</p>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Automated Litigation",
              body: "Drafting, filing, and cross-border management. Intelligent orchestration of multiparty suits utilizing precedent-aware generative algorithms.",
            },
            {
              title: "Global Compliance",
              body: "EU, international, and emerging tech law alignment. Real-time scanning against jurisdictional databases for immediate risk detection.",
            },
            {
              title: "Predictive Intelligence",
              body: "Outcome forecasting based on global precedents. Models evaluating historical data and jurisprudential shifts.",
            },
          ].map((item) => (
            <article key={item.title} className="border border-line bg-matte p-8">
              <h2 className="mb-3 font-display text-2xl font-light">{item.title}</h2>
              <p className="text-sm leading-relaxed text-mute">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-matte">
        <div className="mx-auto grid max-w-7xl md:grid-cols-2">
          <div className="border-line p-10 md:border-r lg:p-14">
            <p className="eyebrow mb-4">Infrastructure analysis</p>
            <h2 className="mb-4 font-display text-3xl font-light">Structural and restoration topology</h2>
            <p className="mb-8 text-sm leading-relaxed text-mute">
              Calculating structural damages and long-horizon restoration flows. Digital twins and BIM
              integrations map physical conditions onto legal liability.
            </p>
            <div className="border border-line bg-void/70 p-6 font-mono text-sm">
              <div className="flex justify-between border-b border-line pb-3 text-mute">
                <span>Degradation factor</span>
                <span className="text-teal">δ = 0.043v</span>
              </div>
              <div className="mt-6 h-1 overflow-hidden bg-navy">
                <div className="h-full w-[43%] bg-teal" />
              </div>
            </div>
          </div>
          <div className="p-10 lg:p-14">
            <p className="eyebrow mb-4">Financial subsystem</p>
            <h2 className="mb-4 font-display text-3xl font-light">Algorithmic liability ticker</h2>
            <p className="mb-8 text-sm leading-relaxed text-mute">
              Predicting losses through Monte Carlo simulations and interest-rate volatility. Dynamic
              estimation of class-action impacts and sovereign penalties.
            </p>
            <div className="space-y-3 font-mono text-[11px]">
              {[
                ["USD_RATE_VOLATILITY", "+1.42%", "simulating"],
                ["MONTE_CARLO_RISK_IDX", "84.22", "locked"],
                ["ASSET_DEPRECIATION_FX", "-0.91%", "calculating"],
              ].map(([name, value, status]) => (
                <div key={name} className="flex items-center justify-between border-l-2 border-teal bg-void/60 p-3">
                  <span className="text-mute">{name}</span>
                  <span className="flex items-center gap-4">
                    <span>{value}</span>
                    <span className="uppercase text-teal">{status}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
