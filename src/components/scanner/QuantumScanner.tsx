const COLS = 12;
const ROWS = 9;
const TICKER = ["US-FED", "EU-AIA", "UK-FCA", "SG-MAS", "JP-FSA", "CH-FINMA"];

function cellKind(index: number) {
  const t = (index * 37 + ((index * index) % 11) * 7) % 23;
  if (t === 0 || t === 13) return "flag";
  if (t % 4 === 0) return "active";
  return "idle";
}

export function QuantumScanner() {
  return (
    <div
      role="img"
      aria-label="Quantum Scanner: a grid of regulatory data cells with a teal scanning beam flagging jurisdictional inconsistencies"
      className="relative overflow-hidden border border-line bg-matte/80"
    >
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
        <span className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="pulse-ring absolute inset-0 rounded-full bg-teal" />
            <span className="relative h-2 w-2 rounded-full bg-teal" />
          </span>
          Quantum Scanner · Live
        </span>
        <span>
          Matrix {COLS}×{ROWS}
        </span>
      </div>
      <div className="relative p-4">
        <div className="grid gap-[3px]" style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}>
          {Array.from({ length: COLS * ROWS }, (_, index) => {
            const kind = cellKind(index);
            const className =
              kind === "flag"
                ? "scan-cell bg-signal/80"
                : kind === "active"
                  ? "scan-cell bg-teal/50"
                  : "bg-navy-2/70";
            return (
              <div
                key={index}
                className={`aspect-square ${className}`}
                style={kind === "idle" ? undefined : { animationDelay: `${(index % 9) * 0.35}s` }}
              />
            );
          })}
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[9%]">
          <div className="scan-beam h-full w-full bg-gradient-to-b from-transparent via-teal/25 to-transparent">
            <div className="absolute inset-x-0 top-1/2 h-px bg-teal shadow-[0_0_18px_2px_rgba(45,225,194,0.7)]" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 border-t border-line font-mono text-[10px] uppercase tracking-[0.16em]">
        {[
          ["Provisions parsed", "1.28M", "text-ink"],
          ["Jurisdictions", "146", "text-ink"],
          ["Inconsistencies", "37", "text-signal"],
        ].map(([label, value, color], index) => (
          <div key={label} className={`px-4 py-3 ${index > 0 ? "border-l border-line" : ""}`}>
            <div className="text-mute">{label}</div>
            <div className={`mt-1 text-base ${color}`}>{value}</div>
          </div>
        ))}
      </div>
      <div className="overflow-hidden border-t border-line py-2">
        <div className="ticker-track flex w-max gap-8 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
          {[...TICKER, ...TICKER].map((code, index) => (
            <span key={`${code}-${index}`}>
              <span className="text-teal">▸</span> {code} · {index % 3 === 0 ? "delta flagged" : "mapped"}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
