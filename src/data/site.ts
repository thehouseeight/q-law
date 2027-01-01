export const SITE_URL = "https://q-law.us";

export const SITE_NAME = "Quantum Law Institute";
export const SITE_LAB = "The Law Lab";

export const DEFAULT_DESCRIPTION =
  "Quantum Law Institute (Q-LAW) is a law laboratory engineering adaptive legal systems, digital jurisprudence, and future governance architecture for AI, digital assets, and global regulatory compliance.";

export const DISCIPLINES = [
  {
    code: "DJ-01",
    title: "Digital Jurisprudence",
    summary:
      "Legal reasoning built for algorithmic decision-making, machine-readable statutes, and the evidentiary questions of a digital world.",
  },
  {
    code: "CE-02",
    title: "Constitutional Engineering",
    summary:
      "Designing the governance frameworks, charters, and accountability structures that institutions need to operate with AI at scale.",
  },
  {
    code: "AI-03",
    title: "AI Governance",
    summary:
      "Frameworks that will govern the next generation of artificial intelligence, from model accountability to deployment oversight.",
  },
  {
    code: "DA-04",
    title: "Digital Assets",
    summary:
      "Regulatory architecture for tokenized value, custody, and cross-border digital asset activity.",
  },
  {
    code: "RC-05",
    title: "Global Regulatory Compliance",
    summary:
      "Jurisdictional mapping that surfaces inconsistencies across regimes before they become exposure.",
  },
  {
    code: "AL-06",
    title: "Adaptive Legal Systems",
    summary:
      "Living legal intelligence that responds to regulatory shifts in real time instead of waiting for the next static memo.",
  },
] as const;

export const IDENTITY_PILLARS = [
  {
    label: "Institutional Depth",
    swatch: "Deep Institutional Navy · Matte Black",
    body: "A focused, high-security environment for complex regulatory analysis.",
  },
  {
    label: "Precision Engineering",
    swatch: "The Quantum Scanner",
    body: "A dynamic, grid-based interface that parses massive regulatory datasets with surgical accuracy.",
  },
  {
    label: "The Pulse of Intelligence",
    swatch: "Quantum Teal · Linear Motion",
    body: "Legal intelligence is no longer a static document, but a living, breathing system.",
  },
] as const;

export const CONTACTS = [
  { title: "General Inquiries", email: "info@q-law.us", desc: "Central Reception & Communications" },
  { title: "Operations", email: "om@q-law.us", desc: "Operations Management" },
  { title: "Judicial Affairs", email: "judge@q-law.us", desc: "Judicial Affairs & Adjudication" },
  { title: "Zdenko Eterovic", email: "zdenko.eterovic@q-law.us", desc: "Executive Office" },
  { title: "Administration", email: "db@q-law.us", desc: "Administration" },
] as const;

export const NAV_PRIMARY = [
  { name: "Institute", path: "/" },
  { name: "Vision", path: "/vision" },
  { name: "Newsroom", path: "/news" },
  { name: "Law Lab", path: "/law-lab" },
  { name: "Scanner", path: "/scanner" },
  { name: "Research", path: "/research" },
  { name: "Publications", path: "/publications" },
  { name: "BA", path: "/ba" },
] as const;
