import { Link } from "react-router-dom";
import { Seo } from "../components/layout/Seo";
import { DISCIPLINES } from "../data/site";

export function InstitutePage() {
  return (
    <main>
      <Seo
        title="Institute Architecture · Quantum Law Institute"
        description="How Quantum Law Institute is organized: research divisions, the Law Lab, and institutional governance for adaptive legal systems."
        path="/institute"
      />
      <header className="grid-field border-b border-line">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <p className="eyebrow mb-6">Institute · Architecture</p>
          <h1 className="mb-6 font-display text-5xl font-light">A laboratory for adaptive law.</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-mute">
            Quantum Law Institute is the research body behind Q-Law Inc. It designs the frameworks,
            scanners, and operating systems that institutions use when regulation moves faster than
            traditional counsel.
          </p>
        </div>
      </header>
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Research divisions",
              body: "Six disciplines, from Digital Jurisprudence to Adaptive Legal Systems, produce the Institute's methods and publications.",
              to: "/research",
            },
            {
              title: "The Law Lab",
              body: "Ninja AI Lawyers, automated litigation drafts, compliance dashboards, and financial intelligence for institutional operators.",
              to: "/law-lab",
            },
            {
              title: "Ninja Legal OS",
              body: "The operating layer for algorithmic justice: frameworks, lawsuit engines, mathematical assessments, and global compliance.",
              to: "/ninja-os",
            },
          ].map((card) => (
            <Link key={card.title} to={card.to} className="border border-line bg-matte p-8 transition hover:border-teal/50">
              <h2 className="mb-3 font-display text-2xl font-light">{card.title}</h2>
              <p className="text-sm leading-relaxed text-mute">{card.body}</p>
            </Link>
          ))}
        </div>
        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-4">Mandate</p>
            <p className="leading-relaxed text-mute">
              The Institute maps jurisdictional deltas, engineers machine-readable governance, and
              publishes the methods behind the Quantum Scanner. Client work is conducted through
              Q-Law Inc. Information on this site is not legal advice.
            </p>
          </div>
          <div>
            <p className="eyebrow mb-4">Disciplines</p>
            <ul className="space-y-3 text-sm text-mute">
              {DISCIPLINES.map((item) => (
                <li key={item.code}>
                  <span className="font-mono text-teal">{item.code}</span> · {item.title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
