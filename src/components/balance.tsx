import { useEffect, useRef } from "react";
import { MARK } from "@/lib/logo-paths";

// The balance (衡 of 衡寰): a two-pan scale drawn in fine ink lines, the client's mark as the finial.
// Move the cursor over the hero and the beam leans toward it; leave, and it always settles back to level.
// Tap/click gives it a push. Pans swing on their own strings, lagging the beam. Reduced motion = still, level.
// Physics: θ'' = −k(θ − target) − cθ'  ·  pans φ'' = −kp·φ − cp·φ' − θ''·couple
type Mode = "hero" | "tipped" | "footer";

const W = 1200;
const PX = 600; // pivot x
const HALF = 430; // half beam
const DROP = 118; // string length

export function Balance({ mode = "hero", paused = false, ink = "#17221E", brass = "#A47F33", label }: { mode?: Mode; paused?: boolean; ink?: string; brass?: string; label?: { left: string; right: string } }) {
  const root = useRef<SVGSVGElement>(null);
  const beam = useRef<SVGGElement>(null);
  const panL = useRef<SVGGElement>(null);
  const panR = useRef<SVGGElement>(null);
  const needle = useRef<SVGGElement>(null);
  const level = useRef<SVGCircleElement>(null);
  const state = useRef({ th: mode === "tipped" ? 0.26 : 0.05, v: 0, pl: 0, vl: 0, pr: 0, vr: 0, target: mode === "tipped" ? 0.26 : 0, kick: 0 });
  const H = mode === "footer" ? 300 : 420;
  const PY = mode === "footer" ? 92 : 132; // pivot y

  useEffect(() => {
    const svg = root.current;
    if (!svg) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = state.current;
    const host = svg.closest("[data-balance-host]") as HTMLElement | null ?? svg;
    const draw = () => {
      const deg = (s.th * 180) / Math.PI;
      beam.current?.setAttribute("transform", `rotate(${deg.toFixed(3)} ${PX} ${PY})`);
      const ex = Math.cos(s.th) * HALF, ey = Math.sin(s.th) * HALF;
      panL.current?.setAttribute("transform", `translate(${(PX - ex).toFixed(2)} ${(PY - ey).toFixed(2)}) rotate(${((s.pl * 180) / Math.PI).toFixed(3)})`);
      panR.current?.setAttribute("transform", `translate(${(PX + ex).toFixed(2)} ${(PY + ey).toFixed(2)}) rotate(${((s.pr * 180) / Math.PI).toFixed(3)})`);
      needle.current?.setAttribute("transform", `rotate(${deg.toFixed(3)} ${PX} ${PY})`);
      const settled = Math.abs(s.th) < 0.004 && Math.abs(s.v) < 0.004;
      level.current?.setAttribute("fill-opacity", settled ? "1" : "0");
    };
    if (reduce) { if (mode !== "tipped") { s.th = 0; } draw(); return; }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = svg.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2; // −1 … 1 across the drawing
      s.target = Math.max(-1, Math.min(1, nx)) * (mode === "footer" ? 0.12 : 0.17);
    };
    const onLeave = () => { s.target = mode === "tipped" ? 0.26 : 0; };
    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a,button,input,textarea,select")) return;
      const r = svg.getBoundingClientRect();
      s.v += ((e.clientX - r.left) / r.width < 0.5 ? -1 : 1) * 0.9;
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("pointerdown", onDown);

    let raf = 0, last = performance.now(), t0 = last, visible = true;
    const io = new IntersectionObserver(([en]) => { visible = !!en?.isIntersecting; }, { rootMargin: "80px" });
    io.observe(svg);
    // start slightly off level so the first thing it does is find its balance
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      if (!visible || paused || document.hidden) return;
      const breathe = mode === "hero" && s.target === 0 ? Math.sin((now - t0) / 1900) * 0.006 : 0;
      const a = -16 * (s.th - (s.target + breathe)) - 2.6 * s.v;
      s.v += a * dt;
      s.th += s.v * dt;
      const al = -22 * s.pl - 2.2 * s.vl - a * 0.5;
      s.vl += al * dt; s.pl += s.vl * dt;
      const ar = -22 * s.pr - 2.2 * s.vr - a * 0.5;
      s.vr += ar * dt; s.pr += s.vr * dt;
      draw();
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
    };
  }, [mode, paused, PY]);

  const ticks = Array.from({ length: 41 }, (_, i) => i - 20);
  const lineW = mode === "footer" ? 1.2 : 1.4;
  return (
    <svg ref={root} viewBox={`60 0 ${W - 120} ${H}`} preserveAspectRatio="xMidYMax meet" className="block h-full w-full overflow-visible" aria-hidden="true">
      {/* post, foot and floor line */}
      <g stroke={ink} strokeWidth={lineW} fill="none" strokeLinecap="round">
        <path d={`M${PX} ${PY + 10} V${H - 34}`} />
        <path d={`M${PX - 6} ${PY + 24} V${H - 34} M${PX + 6} ${PY + 24} V${H - 34}`} strokeOpacity=".35" />
        <path d={`M${PX - 70} ${H - 34} H${PX + 70} L${PX + 92} ${H - 12} H${PX - 92} Z`} />
        <path d={`M${PX - 50} ${H - 26} H${PX + 50}`} strokeOpacity=".35" />
        {mode !== "footer" && <path d={`M60 ${H - 12} H${W - 60}`} strokeOpacity=".18" />}
      </g>
      {/* level arc + needle */}
      <g stroke={ink} strokeWidth="1" fill="none">
        <path d={`M${PX - 46} ${PY - 26} A 54 54 0 0 1 ${PX + 46} ${PY - 26}`} strokeOpacity=".4" />
        {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((k) => {
          const a = (k * 6 * Math.PI) / 180;
          return <path key={k} d={`M${PX + Math.sin(a) * 54} ${PY - Math.cos(a) * 54 + 8} L${PX + Math.sin(a) * (k === 0 ? 64 : 60)} ${PY - Math.cos(a) * (k === 0 ? 64 : 60) + 8}`} strokeOpacity={k === 0 ? 0.9 : 0.4} />;
        })}
      </g>
      <circle ref={level} cx={PX} cy={PY - 68} r="3.2" fill={brass} fillOpacity="0" style={{ transition: "fill-opacity .5s" }} />
      <g ref={needle}>
        <path d={`M${PX} ${PY} L${PX} ${PY - 50}`} stroke={brass} strokeWidth="1.6" />
      </g>
      {/* beam with graduations */}
      <g ref={beam}>
        <g stroke={ink} strokeWidth={lineW} fill="none" strokeLinecap="round">
          <path d={`M${PX - HALF} ${PY - 3} H${PX + HALF} M${PX - HALF} ${PY + 3} H${PX + HALF}`} />
          {ticks.map((k) => (
            <path key={k} d={`M${PX + k * 20} ${PY + 3} V${PY + (k % 5 === 0 ? 11 : 7)}`} strokeOpacity={k % 5 === 0 ? 0.7 : 0.35} strokeWidth="1" />
          ))}
          <circle cx={PX - HALF} cy={PY} r="5" fill={ink} stroke="none" />
          <circle cx={PX + HALF} cy={PY} r="5" fill={ink} stroke="none" />
        </g>
        <circle cx={PX} cy={PY} r="9" fill="none" stroke={brass} strokeWidth="1.6" />
        <circle cx={PX} cy={PY} r="3" fill={brass} />
      </g>
      {/* the client's mark as the finial on the post */}
      <g transform={`translate(${PX - 26} ${PY + 30}) scale(0.155)`} fill={brass}>
        <g transform="translate(-236 -68)">{MARK.map((d, i) => <path key={i} d={d} />)}</g>
      </g>
      {/* pans: left holds a stack of coins (capital), right a vessel (culture) */}
      <Pan gref={panL} ink={ink} brass={brass} lineW={lineW} kind="coins" text={label?.left} />
      <Pan gref={panR} ink={ink} brass={brass} lineW={lineW} kind="vessel" text={label?.right} />
    </svg>
  );
}

function Pan({ gref, ink, brass, lineW, kind, text }: { gref: React.RefObject<SVGGElement | null>; ink: string; brass: string; lineW: number; kind: "coins" | "vessel"; text?: string }) {
  const w = 86;
  return (
    <g ref={gref}>
      <g stroke={ink} strokeWidth={lineW} fill="none" strokeLinecap="round">
        <path d={`M0 0 L${-w} ${DROP} M0 0 L${w} ${DROP} M0 0 V${DROP - 4}`} strokeOpacity=".55" strokeWidth="1" />
        <path d={`M${-w - 8} ${DROP} Q0 ${DROP + 34} ${w + 8} ${DROP}`} />
        <path d={`M${-w - 8} ${DROP} H${w + 8}`} strokeOpacity=".5" />
      </g>
      {kind === "coins" ? (
        <g stroke={ink} strokeWidth="1.1" fill="#F2EEE5">
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${-22 + (i % 2) * 6} ${DROP - 10 - i * 9})`}>
              <ellipse cx="0" cy="0" rx="26" ry="7" />
              <path d="M-26 0 v-4 M26 0 v-4" />
              <ellipse cx="0" cy="-4" rx="26" ry="7" fill={i === 3 ? brass : "#F2EEE5"} fillOpacity={i === 3 ? 0.9 : 1} />
            </g>
          ))}
          <g transform={`translate(30 ${DROP - 10})`}>
            <ellipse cx="0" cy="0" rx="20" ry="5.5" />
            <ellipse cx="0" cy="-4" rx="20" ry="5.5" />
          </g>
        </g>
      ) : (
        <g stroke={ink} strokeWidth="1.1" fill="#F2EEE5" transform={`translate(0 ${DROP - 2})`}>
          <path d="M-14 0 Q-30 -22 -16 -44 Q-10 -52 -10 -60 H10 Q10 -52 16 -44 Q30 -22 14 0 Z" />
          <path d="M-12 -60 H12" />
          <path d="M-21 -30 Q0 -24 21 -30" stroke={brass} strokeWidth="1.6" />
          <path d="M34 0 V-26 H58 V0 Z" fill="#F2EEE5" />
          <path d="M38 -4 V-22 H54 V-4 Z" stroke={brass} />
        </g>
      )}
      {text && (
        <text x="0" y={DROP + 44} textAnchor="middle" fill={ink} fontSize="15" letterSpacing="3" style={{ fontFamily: "var(--font-sans)", fontWeight: 600, textTransform: "uppercase" }}>{text}</text>
      )}
    </g>
  );
}
