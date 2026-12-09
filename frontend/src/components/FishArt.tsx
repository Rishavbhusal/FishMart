import { getArt, type FishArtStyle } from "@/data/fishArt";

type Motion = "always" | "hover" | "none";

// A drawn fish that stands in for a product photo.
// motion="always" swims all the time, "hover" swims when its parent .group is hovered.
export default function FishArt({ slug, motion = "hover", bubbles = false }: { slug: string; motion?: Motion; bubbles?: boolean }) {
  const art = getArt(slug);
  const swim = motion === "always" ? "swim-always" : motion === "hover" ? "swim-hover" : "";

  return (
    <div className="relative grid h-full w-full place-items-center overflow-hidden" style={{ background: art.bg }}>
      {bubbles && <Bubbles />}
      <svg viewBox="0 0 200 120" className={`w-[78%] max-w-md ${swim}`} aria-hidden>
        {art.shape === "prawn" ? <Prawn art={art} /> : <Fish art={art} id={slug} />}
      </svg>
    </div>
  );
}

function Fish({ art, id }: { art: FishArtStyle; id: string }) {
  const flat = art.shape === "flat";
  const cx = flat ? 108 : 104;
  const rx = flat ? 54 : 66;
  const ry = flat ? 40 : 29;
  const clip = `fish-clip-${id}`;
  const tailX = cx - rx + 8;

  return (
    <>
      <defs>
        <clipPath id={clip}>
          <ellipse cx={cx} cy={60} rx={rx} ry={ry} />
        </clipPath>
      </defs>

      {/* Tail */}
      <path className="fish-tail" d={`M${tailX} 60 L${tailX - 38} ${60 - ry + 2} Q${tailX - 26} 60 ${tailX - 38} ${60 + ry - 2} Z`} fill={art.fin} />
      {/* Fins */}
      <path d={`M${cx - 28} ${64 - ry} Q${cx - 2} ${40 - ry} ${cx + 26} ${64 - ry} Z`} fill={art.fin} />
      <path d={`M${cx - 4} ${56 + ry} Q${cx + 6} ${74 + ry} ${cx + 22} ${56 + ry} Z`} fill={art.fin} />

      {/* Body */}
      <ellipse cx={cx} cy={60} rx={rx} ry={ry} fill={art.body} />
      <g clipPath={`url(#${clip})`}>
        <ellipse cx={cx + 6} cy={60 + ry * 0.62} rx={rx} ry={ry * 0.55} fill={art.belly} />
        <Pattern art={art} cx={cx} rx={rx} ry={ry} />
      </g>

      {/* Gill, pectoral fin, eye */}
      <path d={`M${cx + rx * 0.52} ${60 - ry * 0.6} Q${cx + rx * 0.4} 60 ${cx + rx * 0.52} ${60 + ry * 0.6}`} stroke={art.fin} strokeWidth="2" fill="none" opacity="0.7" />
      <path d={`M${cx + rx * 0.35} ${64} q-14 4 -20 14 q14 -2 20 -8 Z`} fill={art.fin} opacity="0.85" />
      <circle cx={cx + rx * 0.72} cy={60 - ry * 0.22} r="5.5" fill="#fff" />
      <circle cx={cx + rx * 0.74} cy={60 - ry * 0.22} r="2.8" fill="#141414" />

      {art.whiskers && (
        <g stroke={art.fin} strokeWidth="1.6" fill="none" strokeLinecap="round">
          <path d={`M${cx + rx - 4} 64 q14 6 20 20`} />
          <path d={`M${cx + rx - 6} 66 q8 10 6 24`} />
        </g>
      )}
    </>
  );
}

function Pattern({ art, cx, rx, ry }: { art: FishArtStyle; cx: number; rx: number; ry: number }) {
  const c = art.patternColor;
  if (art.pattern === "band") {
    return <rect x={cx - rx} y={60 - 4} width={rx * 2} height={9} fill={c} opacity="0.75" />;
  }
  if (art.pattern === "stripes") {
    return (
      <g fill={c} opacity="0.35">
        {[-30, -12, 6, 24].map((dx) => <rect key={dx} x={cx + dx} y={60 - ry} width={7} height={ry * 2} />)}
      </g>
    );
  }
  if (art.pattern === "waves") {
    return (
      <g stroke={c} strokeWidth="3" fill="none" opacity="0.7">
        {[-18, -10, -2].map((dy) => (
          <path key={dy} d={`M${cx - rx} ${60 + dy} q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0`} />
        ))}
      </g>
    );
  }
  if (art.pattern === "spots") {
    const spots = [[-40, -12], [-22, -18], [-6, -10], [12, -17], [28, -9], [-30, 0], [0, -2], [-14, 4]];
    return (
      <g fill={c} opacity="0.55">
        {spots.map(([dx, dy]) => <circle key={`${dx}${dy}`} cx={cx + dx} cy={60 + dy} r="2.6" />)}
      </g>
    );
  }
  return null;
}

function Prawn({ art }: { art: FishArtStyle }) {
  // Body segments along an arch, from head (right) to tail (left).
  const segments = Array.from({ length: 7 }, (_, i) => {
    const t = ((-15 + i * 30) * Math.PI) / 180;
    return { x: 100 + 46 * Math.cos(t), y: 74 - 34 * Math.sin(t), r: 17 - i * 1.4 };
  });
  const tail = segments[segments.length - 1];
  const head = segments[0];

  return (
    <>
      {/* Antennae */}
      <g stroke={art.fin} strokeWidth="1.4" fill="none" strokeLinecap="round">
        <path d={`M${head.x + 10} ${head.y - 4} q30 -30 44 -50`} />
        <path d={`M${head.x + 12} ${head.y} q34 -16 48 -40`} />
      </g>
      {/* Legs */}
      <g stroke={art.fin} strokeWidth="2" strokeLinecap="round">
        {segments.slice(0, 4).map((s, i) => <line key={i} x1={s.x} y1={s.y + s.r - 4} x2={s.x - 3} y2={s.y + s.r + 9} />)}
      </g>
      {/* Tail fan */}
      <g className="fish-tail" fill={art.fin}>
        <path d={`M${tail.x} ${tail.y} l-18 6 l8 12 Z`} />
        <path d={`M${tail.x} ${tail.y} l-6 18 l12 0 Z`} />
      </g>
      {/* Segments, drawn tail first so the head sits on top */}
      {[...segments].reverse().map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={art.body} stroke={art.patternColor} strokeWidth="2.5" />
      ))}
      {/* Head spike and eye */}
      <path d={`M${head.x + 8} ${head.y - 8} l22 -6 l-18 12 Z`} fill={art.fin} />
      <circle cx={head.x + 6} cy={head.y - 6} r="3.5" fill="#141414" />
    </>
  );
}

function Bubbles() {
  const bubbles = [
    { left: "18%", size: 6, delay: "0s", duration: "5s" },
    { left: "32%", size: 4, delay: "1.6s", duration: "4.2s" },
    { left: "70%", size: 8, delay: "0.8s", duration: "6s" },
    { left: "84%", size: 5, delay: "2.4s", duration: "4.8s" },
    { left: "55%", size: 3, delay: "3.2s", duration: "3.8s" },
  ];
  return (
    <>
      {bubbles.map((b) => (
        <span
          key={b.left}
          className="bubble absolute bottom-0 rounded-full border border-white/70 bg-white/20"
          style={{ left: b.left, width: b.size, height: b.size, animationDelay: b.delay, animationDuration: b.duration }}
        />
      ))}
    </>
  );
}
