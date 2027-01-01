import { Seo } from "../components/layout/Seo";

export function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <Seo
        title="Privacy · Quantum Law Institute"
        description="Privacy notice for q-law.us consultation requests and institutional communications."
        path="/privacy"
      />
      <p className="eyebrow mb-4">Legal</p>
      <h1 className="mb-8 font-display text-4xl font-light">Privacy</h1>
      <div className="prose-lab">
        <p>
          Consultation requests submitted through this site are used only to respond to the inquiry.
          Do not include confidential or privileged material in a first message.
        </p>
        <p>
          Directory emails on the contact page are institutional addresses of Q-Law Inc. Submitting a
          form does not create an attorney–client relationship.
        </p>
      </div>
    </main>
  );
}

export function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <Seo
        title="Terms · Quantum Law Institute"
        description="Terms of use for the Quantum Law Institute website. Information on this site is not legal advice."
        path="/terms"
      />
      <p className="eyebrow mb-4">Legal</p>
      <h1 className="mb-8 font-display text-4xl font-light">Terms</h1>
      <div className="prose-lab">
        <p>Information on this site is not legal advice and does not create an attorney–client relationship.</p>
        <p>
          Ninja AI outputs in the Law Lab are draft research aids. They require human verification
          before any filing, advice, or reliance.
        </p>
      </div>
    </main>
  );
}

export function NotFoundPage() {
  return (
    <main className="grid-field mx-auto flex min-h-[60vh] max-w-7xl flex-col justify-center px-6 py-24">
      <Seo
        title="No record found · Quantum Law Institute"
        description="This page is outside our jurisdiction."
        path="/404"
      />
      <p className="eyebrow mb-4">Error 404 · No record found</p>
      <h1 className="mb-6 font-display text-5xl font-light">This page is outside our jurisdiction.</h1>
      <a className="btn-ghost self-start" href="/">
        Return to the Institute
      </a>
    </main>
  );
}
