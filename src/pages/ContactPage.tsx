import { Link } from "react-router-dom";
import { Seo } from "../components/layout/Seo";
import { ConsultationForm } from "../components/forms/ConsultationForm";
import { CONTACTS } from "../data/site";

export function ContactPage() {
  return (
    <main>
      <Seo
        title="Institutional Inquiry · Quantum Law Institute"
        description="Contact Quantum Law Institute and Q-Law Inc. Directory for info@, om@, judge@, db@, and zdenko.eterovic@q-law.us."
        path="/contact"
      />
      <header className="grid-field border-b border-line">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <p className="eyebrow mb-6">Directory</p>
          <h1 className="mb-6 font-display text-5xl font-light">Institutional inquiry</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-mute">
            Reach the Institute by channel, or submit a consultation request. Do not include
            confidential details in a first message.
          </p>
        </div>
      </header>
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CONTACTS.map((contact) => (
            <article key={contact.email} className="border border-line bg-matte p-8">
              <p className="eyebrow mb-4">{contact.desc}</p>
              <h2 className="mb-4 font-display text-2xl font-light">{contact.title}</h2>
              <a href={`mailto:${contact.email}`} className="font-mono text-sm text-teal hover:text-ink">
                {contact.email}
              </a>
            </article>
          ))}
        </div>
        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow mb-4">Q-Law Inc.</p>
            <h2 className="mb-4 font-display text-3xl font-light">Secure institutional communications</h2>
            <p className="mb-6 leading-relaxed text-mute">
              All communications are subject to institutional security protocols. For secure document
              transmission, request a portal link from your designated contact at q-law.us.
            </p>
            <Link to="/#consult" className="btn-ghost">
              Open the consultation form
            </Link>
          </div>
          <ConsultationForm />
        </div>
      </section>
    </main>
  );
}
