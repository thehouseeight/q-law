import { useEffect, useMemo, useState } from "react";
import {
  Brain,
  Calculator,
  FileText,
  Gavel,
  Globe,
  Languages,
  Rocket,
  Scale,
} from "lucide-react";
import { Seo } from "../components/layout/Seo";

type Lang = "en" | "bs";

type Slide = {
  title: string;
  subtitle?: string;
  icon: keyof typeof ICONS;
  bgImage?: string;
  content?: string[];
};

const ICONS = {
  scale: Scale,
  gavel: Gavel,
  brain: Brain,
  "file-text": FileText,
  calculator: Calculator,
  globe: Globe,
  rocket: Rocket,
};

const SLIDES: Record<Lang, Slide[]> = {
  en: [
    {
      title: "Ninja AI Lawyers",
      subtitle: "The Future of AI-Driven Legal Systems",
      icon: "scale",
      bgImage:
        "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1920",
    },
    {
      title: "Core Capabilities",
      icon: "gavel",
      content: [
        "AI-Driven Lawsuits",
        "Multidisciplinary Legal Analysis",
        "Instant Compliance with Global Regulations",
      ],
    },
    {
      title: "Knowledge Acquisition & Legal Intelligence",
      icon: "brain",
      content: [
        "Scans and processes vast amounts of legal data",
        "Learns from global sources",
        "Predicts case outcomes",
      ],
    },
    {
      title: "Automated Lawsuit Generation",
      icon: "file-text",
      content: [
        "Drafts lawsuits instantly",
        "Files cases online in real-time",
        "Operates in multiple languages",
      ],
    },
    {
      title: "Advanced Calculations",
      icon: "calculator",
      content: [
        "Construction & Infrastructure",
        "Banking & Financial Predictions",
        "Damage Assessments",
      ],
    },
    {
      title: "Global Legal Framework",
      icon: "globe",
      content: ["Space Law", "Cryptocurrency Law", "Cyber Law", "IP Protection"],
    },
    {
      title: "The Future is Here",
      icon: "rocket",
      bgImage:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1920",
      content: [
        "Creating a fairer and more efficient legal system that serves everyone with cutting-edge precision.",
      ],
    },
  ],
  bs: [
    {
      title: "Ninja AI Advokati",
      subtitle: "Budućnost pravnih sistema vođenih umjetnom inteligencijom",
      icon: "scale",
      bgImage:
        "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1920",
    },
    {
      title: "Ključne mogućnosti",
      icon: "gavel",
      content: [
        "Tužbe vođene umjetnom inteligencijom",
        "Multidisciplinarna pravna analiza",
        "Trenutna usklađenost s globalnim propisima",
      ],
    },
    {
      title: "Stjecanje znanja i pravna inteligencija",
      icon: "brain",
      content: [
        "Skenira i obrađuje velike količine pravnih podataka",
        "Uči iz globalnih izvora",
        "Predviđa ishode slučajeva",
      ],
    },
    {
      title: "Automatsko generiranje tužbi",
      icon: "file-text",
      content: [
        "Trenutno sastavlja tužbe",
        "Podnosi predmete online u stvarnom vremenu",
        "Radi na više jezika",
      ],
    },
    {
      title: "Napredni izračuni",
      icon: "calculator",
      content: [
        "Građevinarstvo i infrastruktura",
        "Bankarstvo i finansijska predviđanja",
        "Procjene štete",
      ],
    },
    {
      title: "Globalni pravni okvir",
      icon: "globe",
      content: [
        "Svemirsko pravo",
        "Pravo kriptovaluta",
        "Cyber pravo",
        "Zaštita intelektualnog vlasništva",
      ],
    },
    {
      title: "Budućnost je ovdje",
      icon: "rocket",
      bgImage:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1920",
      content: [
        "Stvaranje pravednijeg i efikasnijeg pravnog sistema koji služi svima s vrhunskom preciznošću.",
      ],
    },
  ],
};

export function BaPage() {
  const [lang, setLang] = useState<Lang>("en");
  const [index, setIndex] = useState(0);
  const slides = SLIDES[lang];
  const slide = slides[index];
  const Icon = ICONS[slide.icon];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const toggleLabel = useMemo(() => (lang === "en" ? "Bosanski" : "English"), [lang]);

  return (
    <main>
      <Seo
        title="Ninja AI Lawyers · Q-LAW BA"
        description="Ninja AI Lawyers: AI-driven legal systems in English and Bosnian. Core capabilities, lawsuit generation, and global legal frameworks."
        path="/ba"
      />
      <section className="relative min-h-[calc(100vh-8rem)] overflow-hidden border-b border-line">
        {slide.bgImage && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${slide.bgImage})` }}
          />
        )}
        <div className="absolute inset-0 bg-void/70" />
        <button
          type="button"
          onClick={() => {
            setLang((current) => (current === "en" ? "bs" : "en"));
            setIndex(0);
          }}
          className="absolute right-6 top-6 z-20 inline-flex items-center gap-2 border border-teal/60 bg-void/80 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-teal"
        >
          <Languages size={16} />
          {toggleLabel}
        </button>
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-8rem)] max-w-4xl flex-col items-center justify-center px-6 py-24 text-center">
          <Icon className="mb-8 h-16 w-16 text-teal" />
          <h1 className="mb-6 font-display text-5xl font-light sm:text-6xl">{slide.title}</h1>
          {slide.subtitle && <p className="mb-8 text-xl text-teal">{slide.subtitle}</p>}
          {slide.content?.map((line) => (
            <p key={line} className="mb-3 text-lg text-mute">
              {line}
            </p>
          ))}
        </div>
        <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {slides.map((item, slideIndex) => (
            <button
              key={item.title}
              type="button"
              aria-label={`Show slide ${slideIndex + 1}`}
              onClick={() => setIndex(slideIndex)}
              className={`h-3 w-3 rounded-full ${slideIndex === index ? "bg-teal" : "bg-mute/50"}`}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
