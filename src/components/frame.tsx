import { useEffect, useRef, type ReactNode } from "react";
import { MARK } from "@/lib/logo-paths";

// The gilt frame. Four moulding pieces meet at 45° mitres — the same diagonals as the knot in the logo.
// Light comes from the cursor: each side brightens or darkens by how much it faces the light, the cast
// shadow falls the other way and the frame tilts a few degrees toward you. Reduced motion = fixed light, top-left.

const VW = 500, VH = 400, M = 34; // viewBox and moulding width
const SIDES = [
  { k: "t", n: [0, -1], pts: `0,0 ${VW},0 ${VW - M},${M} ${M},${M}`, g: [0, 0, 0, M] },
  { k: "r", n: [1, 0], pts: `${VW},0 ${VW},${VH} ${VW - M},${VH - M} ${VW - M},${M}`, g: [VW, 0, VW - M, 0] },
  { k: "b", n: [0, 1], pts: `${VW},${VH} 0,${VH} ${M},${VH - M} ${VW - M},${VH - M}`, g: [0, VH, 0, VH - M] },
  { k: "l", n: [-1, 0], pts: `0,${VH} 0,0 ${M},${M} ${M},${VH - M}`, g: [0, 0, M, 0] },
] as const;
const STOPS: [number, string][] = [
  [0, "#3E2E10"], [0.08, "#B48F45"], [0.14, "#F2DB98"], [0.22, "#8E6E2C"], [0.36, "#6B5020"],
  [0.5, "#C8A45A"], [0.62, "#F4DE9E"], [0.74, "#A88536"], [0.86, "#4A3712"], [0.93, "#D9BC72"], [1, "#5A4319"],
];

export type Light = { x: number; y: number }; // −1 … 1 around the frame centre

/** Hook: follows the cursor over `host`, eases a light position, calls `apply` each frame. */
export function useLight(host: React.RefObject<HTMLElement | null>, apply: (l: Light) => void, start: Light = { x: -0.55, y: -0.8 }) {
  const fn = useRef(apply);
  fn.current = apply;
  useEffect(() => {
    const el = host.current;
    const l = { ...start }, tgt = { ...start };
    fn.current(l);
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, live = true;
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      tgt.x = Math.max(-1.3, Math.min(1.3, ((e.clientX - r.left) / r.width - 0.5) * 2));
      tgt.y = Math.max(-1.3, Math.min(1.3, ((e.clientY - r.top) / r.height - 0.5) * 2));
    };
    const leave = () => { tgt.x = start.x; tgt.y = start.y; };
    const io = new IntersectionObserver(([en]) => { live = !!en?.isIntersecting; });
    io.observe(el);
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!live) return;
      const dx = tgt.x - l.x, dy = tgt.y - l.y;
      if (Math.abs(dx) + Math.abs(dy) < 0.0005) return;
      l.x += dx * 0.09; l.y += dy * 0.09;
      fn.current(l);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [host]);
}

export function GiltFrame({ id, children, className = "", host, tilt = true }: { id: string; children: ReactNode; className?: string; host: React.RefObject<HTMLElement | null>; tilt?: boolean }) {
  const lit = useRef<(SVGPolygonElement | null)[]>([]);
  const dark = useRef<(SVGPolygonElement | null)[]>([]);
  const shadow = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  useLight(host, (l) => {
    const len = Math.hypot(l.x, l.y) || 1;
    // the light sits in front of the wall: the side facing it gets the highlight
    const lx = -l.x / len, ly = -l.y / len;
    SIDES.forEach((s, i) => {
      const d = -(s.n[0] * lx + s.n[1] * ly);
      lit.current[i]?.setAttribute("fill-opacity", (Math.max(0, d) * 0.34).toFixed(3));
      dark.current[i]?.setAttribute("fill-opacity", (Math.max(0, -d) * 0.42 + 0.04).toFixed(3));
    });
    if (shadow.current) shadow.current.style.transform = `translate(${(-l.x * 16).toFixed(1)}px, ${(-l.y * 16 + 10).toFixed(1)}px)`;
    if (tilt && body.current) body.current.style.transform = `perspective(1400px) rotateY(${(l.x * 3.5).toFixed(2)}deg) rotateX(${(-l.y * 2.5).toFixed(2)}deg)`;
  });
  const inset = `${(M / VW) * 100}% ${(M / VW) * 100}%`;
  return (
    <div className={`relative ${className}`} style={{ aspectRatio: `${VW} / ${VH}` }}>
      <div ref={shadow} className="absolute inset-[3%] bg-black/70 blur-[26px]" aria-hidden="true" />
      <div ref={body} className="tilt absolute inset-0">
        {/* the picture */}
        <div className="absolute overflow-hidden bg-[#141210]" style={{ inset: `${(M / VH) * 100}% ${(M / VW) * 100}%` }} data-inset={inset}>
          {children}
          <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgba(0,0,0,.6),inset_0_6px_14px_rgba(0,0,0,.55)]" />
        </div>
        <svg viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            {SIDES.map((s) => (
              <linearGradient key={s.k} id={`${id}-${s.k}`} gradientUnits="userSpaceOnUse" x1={s.g[0]} y1={s.g[1]} x2={s.g[2]} y2={s.g[3]}>
                {STOPS.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}
              </linearGradient>
            ))}
          </defs>
          {SIDES.map((s, i) => (
            <g key={s.k}>
              <polygon points={s.pts} fill={`url(#${id}-${s.k})`} />
              <polygon ref={(e) => { lit.current[i] = e; }} points={s.pts} fill="#FFF3CC" fillOpacity="0" />
              <polygon ref={(e) => { dark.current[i] = e; }} points={s.pts} fill="#140E04" fillOpacity="0" />
            </g>
          ))}
          {/* mitre joints */}
          <path d={`M0 0 L${M} ${M} M${VW} 0 L${VW - M} ${M} M${VW} ${VH} L${VW - M} ${VH - M} M0 ${VH} L${M} ${VH - M}`} stroke="#2A1E08" strokeOpacity=".55" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <rect x="0.5" y="0.5" width={VW - 1} height={VH - 1} fill="none" stroke="#2A1E08" strokeOpacity=".7" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    </div>
  );
}

/** Slide 1's picture: the client's mark pressed into a dark canvas, lit by the same moving light (feSpecularLighting). */
export function Emboss({ host }: { host: React.RefObject<HTMLElement | null> }) {
  const pl = useRef<SVGFEPointLightElement>(null);
  useLight(host, (l) => {
    pl.current?.setAttribute("x", (400 + l.x * 420).toFixed(1));
    pl.current?.setAttribute("y", (211 + l.y * 300).toFixed(1));
  });
  return (
    <svg viewBox="80 -10 640 442" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <filter id="hh-emb" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3.2" result="b" />
          <feSpecularLighting in="b" surfaceScale="6" specularConstant="1.15" specularExponent="18" lightingColor="#FBE7B0" result="s">
            <fePointLight ref={pl} x="160" y="-80" z="260" />
          </feSpecularLighting>
          <feComposite in="s" in2="SourceAlpha" operator="in" result="sp" />
          <feComposite in="SourceGraphic" in2="sp" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
        </filter>
        <pattern id="hh-weave" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#1A1714" />
          <path d="M0 1.5h6M0 4.5h6" stroke="#231F1B" strokeWidth="1" />
          <path d="M1.5 0v6M4.5 0v6" stroke="#15120F" strokeWidth=".8" />
        </pattern>
        <radialGradient id="hh-vig" cx=".5" cy=".45" r=".7">
          <stop offset=".55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".55" />
        </radialGradient>
      </defs>
      <rect x="80" y="-10" width="640" height="442" fill="url(#hh-weave)" />
      <g filter="url(#hh-emb)">
        <g fill="#7D6128">{MARK.map((d, i) => <path key={i} d={d} />)}</g>
      </g>
      <rect x="80" y="-10" width="640" height="442" fill="url(#hh-vig)" />
    </svg>
  );
}
