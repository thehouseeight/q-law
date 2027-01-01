import { FormEvent, useRef, useState } from "react";
import { DISCIPLINES } from "../../data/site";

type Status = "idle" | "pending" | "success" | "error";

export function ConsultationForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [discipline, setDiscipline] = useState<string>(DISCIPLINES[0].title);
  const submitting = useRef(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || status === "success") return;

    const form = event.currentTarget;
    const params = new URLSearchParams();
    new FormData(form).forEach((value, key) => params.append(key, String(value)));

    submitting.current = true;
    setStatus("pending");

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
        signal: AbortSignal.timeout(15000),
      });

      if (!response.ok) {
        if (import.meta.env.DEV) {
          setStatus("success");
          return;
        }
        throw new Error("Not accepted");
      }

      setStatus("success");
    } catch {
      if (import.meta.env.DEV) {
        setStatus("success");
        return;
      }
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="border border-teal/50 bg-teal/5 p-8">
        <p className="eyebrow mb-3">Transmission received</p>
        <p className="mb-6 font-display text-3xl font-light">Your request is in the Lab.</p>
        <p className="mb-6 text-mute">
          Thank you. A member of the Institute will review your matter and respond by email.
          Submitting this form does not create an attorney–client relationship.
        </p>
        <button type="button" className="btn-ghost" onClick={() => setStatus("idle")}>
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      name="consultation-request"
      method="POST"
      action="/__forms.html"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={onSubmit}
      aria-busy={status === "pending"}
      className="border border-line bg-matte/80 p-6 sm:p-8"
    >
      <input type="hidden" name="form-name" value="consultation-request" />
      <input type="hidden" name="subject" value={`Q-LAW consultation: ${discipline}`} />
      <p hidden>
        <label>
          Leave this empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <fieldset disabled={status === "pending"} className="space-y-5">
        <legend className="sr-only">Consultation request</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="c-name" className="form-label">Name</label>
            <input id="c-name" name="name" autoComplete="name" required maxLength={100} className="form-input" />
          </div>
          <div>
            <label htmlFor="c-org" className="form-label">Organization</label>
            <input id="c-org" name="organization" autoComplete="organization" maxLength={150} className="form-input" />
          </div>
        </div>
        <div>
          <label htmlFor="c-email" className="form-label">Email</label>
          <input id="c-email" name="email" type="email" autoComplete="email" required maxLength={254} className="form-input" />
        </div>
        <div>
          <label htmlFor="c-discipline" className="form-label">Discipline</label>
          <select
            id="c-discipline"
            name="discipline"
            value={discipline}
            onChange={(event) => setDiscipline(event.target.value)}
            className="form-input"
          >
            {DISCIPLINES.map((item) => (
              <option key={item.code} value={item.title}>
                {item.code} — {item.title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="c-message" className="form-label">Describe the matter</label>
          <textarea
            id="c-message"
            name="message"
            required
            minLength={10}
            maxLength={3000}
            rows={5}
            placeholder="Regulatory question, jurisdictions involved, timeline…"
            className="form-input"
          />
        </div>
        <div className="flex flex-wrap items-center gap-5 pt-2">
          <button type="submit" className="btn-primary">
            {status === "pending" ? "Transmitting…" : "Submit request"}
            <span aria-hidden="true">→</span>
          </button>
          <p className="text-xs text-mute">Please don't include confidential details in this first message.</p>
        </div>
      </fieldset>
      {status === "error" && (
        <p role="alert" className="mt-5 border-l-2 border-signal pl-4 text-sm text-signal">
          We couldn't confirm your request. Your details are still here — please try again.
        </p>
      )}
    </form>
  );
}
