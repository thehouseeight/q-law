import { Link } from "react-router-dom";
import { Seo } from "../components/layout/Seo";
import { IDENTITY_PILLARS } from "../data/site";

export function VisionPage() {
  return (
    <main>
      <Seo
        title="The Evolution of Jurisprudence · Quantum Law Institute"
        description="From tradition to quantum intelligence: why Quantum Law Institute is moving beyond the static to Adaptive Legal Systems."
        path="/vision"
      />
      <header className="grid-field border-b border-line">
        <div className="mx-auto max-w-4xl px-6 py-20 lg:py-28">
          <p className="eyebrow mb-6">Vision · Essay</p>
          <h1 className="mb-6 font-display text-5xl font-light leading-[1.08] sm:text-6xl">
            The Evolution of Jurisprudence
          </h1>
          <p className="font-display text-2xl font-light italic text-teal">
            From Tradition to Quantum Intelligence
          </p>
        </div>
      </header>
      <article className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
        <div className="prose-lab">
          <p className="!text-2xl font-display font-light !leading-snug !text-ink">
            For centuries, the practice of law has been defined by the weight of stone pillars and the
            balance of brass scales. While these symbols represent stability, the digital era demands
            something more: <strong>agility, precision, and predictive intelligence.</strong>
          </p>
          <p>
            At <strong>Quantum Law Institute</strong>, we are moving beyond the static. We are
            transitioning from the traditional legal model to a paradigm of{" "}
            <strong>Adaptive Legal Systems.</strong>
          </p>
        </div>
        <h2 className="mb-6 mt-14 font-display text-3xl font-light">Our New Visual Identity: The Law Lab</h2>
        <div className="prose-lab">
          <p>
            Our new digital interface is more than an aesthetic choice; it is a reflection of our
            methodology. We have abandoned the light, passive colors of the past in favor of a{" "}
            <strong>Dark-Mode Governmental UI</strong>. This design serves a purpose:
          </p>
        </div>
        <ul className="mb-10 space-y-4">
          {IDENTITY_PILLARS.map((item) => (
            <li key={item.label} className="border-l-2 border-teal/60 bg-matte px-6 py-5">
              <p className="mb-1 font-medium">{item.label}</p>
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-teal">{item.swatch}</p>
              <p className="text-mute">{item.body}</p>
            </li>
          ))}
        </ul>
        <h2 className="mb-6 mt-14 font-display text-3xl font-light">The Future of Governance</h2>
        <div className="prose-lab">
          <p>
            Q-LAW is no longer just a firm; it is a <strong>Law Laboratory</strong>. We are engineering
            the frameworks that will govern the next generation of AI, digital assets, and global
            regulatory compliance.
          </p>
        </div>
        <blockquote className="my-14 border-y border-line py-10 text-center">
          <p className="mb-4 font-display text-3xl font-light leading-snug">
            The era of reactive law is over. The era of adaptive intelligence has begun.
          </p>
          <p className="eyebrow">Welcome to The Law Lab</p>
        </blockquote>
        <div className="flex flex-wrap gap-4">
          <Link className="btn-primary" to="/#consult">
            Engage the Lab <span aria-hidden="true">→</span>
          </Link>
          <Link className="btn-ghost" to="/news">
            Read the announcement
          </Link>
        </div>
      </article>
    </main>
  );
}
