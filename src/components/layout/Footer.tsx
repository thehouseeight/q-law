import { Link } from "react-router-dom";
import { Logo } from "../brand/Logo";

export function Footer() {
  return (
    <footer className="border-t border-line bg-matte">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <Logo />
            <span className="font-mono text-sm tracking-[0.2em]">Q-LAW · THE LAW LAB</span>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-mute">
            A research-driven organization dedicated to the engineering of adaptive legal systems,
            digital jurisprudence, and future governance architecture.
          </p>
        </div>
        <div>
          <p className="eyebrow mb-4">Navigate</p>
          <ul className="space-y-2 text-sm text-mute">
            <li><Link className="hover:text-ink" to="/">Institute</Link></li>
            <li><Link className="hover:text-ink" to="/vision">Vision</Link></li>
            <li><Link className="hover:text-ink" to="/news">Newsroom</Link></li>
            <li><Link className="hover:text-ink" to="/law-lab">Law Lab</Link></li>
            <li><Link className="hover:text-ink" to="/ba">Ninja AI · BA</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Institute</p>
          <ul className="space-y-2 text-sm text-mute">
            <li><Link className="hover:text-ink" to="/scanner">Quantum Scanner</Link></li>
            <li><Link className="hover:text-ink" to="/research">Research</Link></li>
            <li><Link className="hover:text-ink" to="/publications">Publications</Link></li>
            <li><Link className="hover:text-ink" to="/ninja-os">Ninja Legal OS</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Contact</p>
          <ul className="space-y-2 text-sm text-mute">
            <li><Link className="hover:text-ink" to="/#consult">Request a consultation</Link></li>
            <li><Link className="hover:text-ink" to="/contact">Directory</Link></li>
            <li><a href="https://q-law.us" className="hover:text-ink">q-law.us</a></li>
            <li><a href="mailto:info@q-law.us" className="hover:text-ink">info@q-law.us</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-5 font-mono text-[10px] uppercase tracking-[0.2em] text-mute/70">
          <span>© {new Date().getFullYear()} Quantum Law Institute. Information on this site is not legal advice.</span>
          <span className="flex gap-4">
            <Link to="/privacy" className="hover:text-ink">Privacy</Link>
            <Link to="/terms" className="hover:text-ink">Terms</Link>
          </span>
        </p>
      </div>
    </footer>
  );
}
