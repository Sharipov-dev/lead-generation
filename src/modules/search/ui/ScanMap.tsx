export interface ScanArea {
  name: string;
  radiusKm: number;
}

interface ScanMapProps {
  areas: ScanArea[];
  /** 0–1: share of dots shown. */
  progress: number;
  /** Highlight the best fits once ranking has started. */
  showHot: boolean;
}

const DOTS = 64;

const GRID = {
  backgroundImage:
    'linear-gradient(rgba(28,21,32,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(28,21,32,0.05) 1px, transparent 1px)',
  backgroundSize: '32px 32px',
};

/** Deterministic pseudo-random 0–1 (same hash as the design), so dots don't jump between renders. */
function noise(i: number, a: number, b: number): number {
  const r = Math.sin(i * a) * b;
  return r - Math.floor(r);
}

/** Areas spread across the map; the design places real cities, we only know their names. */
function anchor(index: number, count: number) {
  const x = count === 1 ? 50 : 18 + (64 * index) / (count - 1);
  const y = count === 1 ? 46 : index % 2 === 0 ? 40 : 60;
  return { x, y };
}

/**
 * Decorative map from the Scanning design: the searched areas as dashed circles and businesses
 * appearing as dots while the search runs. Positions are illustrative, not real coordinates.
 */
export function ScanMap({ areas, progress, showHot }: ScanMapProps) {
  const anchors = (areas.length ? areas : [{ name: '', radiusKm: 25 }]).map((a, i, all) => ({
    ...a,
    ...anchor(i, all.length),
  }));

  return (
    <div
      role="img"
      aria-label="Map: businesses appear as they are found"
      className="relative mt-6 h-[260px] overflow-hidden rounded-xl border border-ls-line bg-[#E4E2D6] lg:h-[330px]"
      style={GRID}
    >
      <div className="absolute -bottom-[34%] -left-[12%] h-[66%] w-[64%] rounded-full bg-[#D7D8D0]" />
      <div className="absolute top-1/2 -left-[5%] h-[5px] w-[110%] -rotate-[7deg] bg-white/80" />
      <div className="absolute -top-[10%] left-[44%] h-[120%] w-[5px] rotate-[14deg] bg-white/80" />

      {anchors.map((a) => {
        if (!a.name) return null;
        const diameter = Math.min(24 + a.radiusKm * 3.2, 220);
        return (
          <span key={a.name}>
            <span
              className="absolute box-border -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-dashed border-[rgba(74,44,79,0.45)] bg-[rgba(74,44,79,0.08)]"
              style={{ left: `${a.x}%`, top: `${a.y}%`, width: diameter, height: diameter }}
            />
            <span
              className="absolute translate-x-2.5 -translate-y-1/2 font-ls-mono text-[10.5px] whitespace-nowrap text-ls-ink"
              style={{ left: `${a.x}%`, top: `${a.y}%` }}
            >
              {a.name}
            </span>
          </span>
        );
      })}

      {Array.from({ length: DOTS }, (_, i) => {
        const a = anchors[i % anchors.length];
        const spread = (6 + Math.min(a.radiusKm, 100) * 0.42) * Math.sqrt(noise(i, 12.9898, 43758.5453));
        const angle = noise(i, 78.233, 12543.1234) * Math.PI * 2;
        const hot = showHot && noise(i, 39.425, 24634.6345) > 0.84;
        const visible = i / DOTS < progress;
        return (
          <span
            key={i}
            className={`absolute rounded-full transition-[opacity,transform] duration-300 motion-reduce:transition-none ${
              hot ? 'size-2.5 bg-ls-plum shadow-[0_0_0_3px_rgba(74,44,79,0.18)]' : 'size-[7px] bg-ls-soft'
            }`}
            style={{
              left: `${Math.max(3, Math.min(97, a.x + Math.cos(angle) * spread))}%`,
              top: `${Math.max(4, Math.min(96, a.y + Math.sin(angle) * spread * 1.4))}%`,
              opacity: visible ? 1 : 0,
              transform: `translate(-50%, -50%) scale(${visible ? 1 : 0.3})`,
            }}
          />
        );
      })}
    </div>
  );
}
