import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { GiltFrame, Emboss, useLight } from "@/components/frame";
import { FakeLink } from "@/components/fake-link";
import { useLang } from "@/lib/i18n";
import type { T } from "@/lib/facts";

// Hero 工廠 v2 — L06 (side index list: words left, slide titles as a numbered list under them) · B custom (a gilt
// frame on a dark gallery wall; the cursor is the gallery light: moulding sides catch it, the shadow swings, the
// client's mark is pressed into the canvas and lit by the same light) · R12.09 (frame open, thin blinds)
// · T08.03.09 (tracking collapse, masked lines, 3D flip) · C05 (vertical list with timers).
// Heights (品味總管 §1): phone max(440, min(560, 100svh−184)); tablet min(70svh, 640);
// laptop/desktop max(480, min(80svh, 750, 100svh−196)).
const HERO_H =
  "h-[max(440px,min(560px,calc(100svh-184px)))] md:h-[min(70svh,640px)] lg:h-[max(480px,min(80svh,750px,calc(100svh-196px)))]";

type Reveal = "none" | "inset" | "blinds";
type Fx = "tracking" | "lines" | "flip";
type Slide = { key: string; idx: T; img?: string; alt?: T; reveal: Reveal; fx: Fx; eyebrow: T; title: T[]; body: T; plate: T; ctas: (t: (x: T) => string) => ReactNode };

const SLIDES: Slide[] = [
  {
    key: "frame", reveal: "none", fx: "tracking",
    idx: { en: "The platform", zh: "平台" },
    eyebrow: { en: "Family office · Vancouver", zh: "家族辦公室 · 溫哥華" },
    title: [{ en: "Connecting capital,", zh: "連結資本、" }, { en: "culture and", zh: "文化與" }, { en: "long-term value", zh: "長期價值" }],
    body: { en: "A family office and cultural capital platform. Patient capital for craftsmanship, creative industries, lifestyle and strategic partnerships.", zh: "家族辦公室與文化資本平台。以耐心資本投資工藝、創意產業、生活方式與戰略合作。" },
    plate: { en: "HH Nexus Capital · the mark, pressed in gold", zh: "衡寰資本 · 金色壓印標誌" },
    ctas: (t) => (
      <>
        <a href="#collection" className="btn btn-gilt">{t({ en: "See the portfolio", zh: "查看投資組合" })}</a>
        <a href="#contact" className="btn btn-ghost">{t({ en: "Contact us", zh: "聯絡我們" })}</a>
      </>
    ),
  },
  {
    key: "craft", img: "/images/nx-gilded-frames-workshop.webp", alt: { en: "Gilded frames laid out on a framer's workbench", zh: "裝裱工作台上的金色畫框" }, reveal: "inset", fx: "lines",
    idx: { en: "Craft & heritage", zh: "工藝與傳承" },
    eyebrow: { en: "Craftsmanship & heritage", zh: "工藝與傳承" },
    title: [{ en: "Capital that", zh: "以資本，" }, { en: "respects craft", zh: "守護工藝" }],
    body: { en: "Our operating companies carry decades of hands-on expertise. We back them for the long run, not the quick exit.", zh: "旗下營運企業擁有數十年的實作經驗。我們長期陪伴，不求短線退場。" },
    plate: { en: "Custom framing · the platform's heritage craft", zh: "定制裝裱 · 平台的傳統工藝" },
    ctas: (t) => (
      <>
        <a href="#collection" className="btn btn-gilt">{t({ en: "The five companies", zh: "五家營運企業" })}</a>
        <FakeLink href="/investment" className="btn btn-ghost">{t({ en: "Capital philosophy", zh: "資本理念" })}</FakeLink>
      </>
    ),
  },
  {
    key: "network", img: "/images/nx-vancouver-night-skyline.webp", alt: { en: "Downtown Vancouver and the North Shore mountains at night", zh: "夜晚的溫哥華市中心與北岸山脈" }, reveal: "blinds", fx: "flip",
    idx: { en: "Global network", zh: "全球網絡" },
    eyebrow: { en: "Global network", zh: "全球網絡" },
    title: [{ en: "Rooted in Vancouver,", zh: "立足溫哥華，" }, { en: "connected worldwide", zh: "連結全球" }],
    body: { en: "A network of partners, cultural institutions and creative communities across North America and Asia.", zh: "合作夥伴、文化機構與創意社區的網絡，連結北美與亞洲。" },
    plate: { en: "Vancouver, Canada · headquarters", zh: "加拿大溫哥華 · 總部" },
    ctas: (t) => (
      <>
        <a href="#network" className="btn btn-gilt">{t({ en: "Our network", zh: "我們的網絡" })}</a>
        <FakeLink href="/about" className="btn btn-ghost">{t({ en: "About us", zh: "關於我們" })}</FakeLink>
      </>
    ),
  },
];

const ease = (t: number) => 1 - (1 - t) ** 4;

function runReveal(el: HTMLElement, kind: Reveal, done: () => void) {
  if (kind === "none") { el.style.clipPath = ""; done(); return; }
  const dur = 1150, start = performance.now(), N = 14;
  const tick = (now: number) => {
    const t = ease(Math.min(1, (now - start) / dur));
    if (kind === "inset") {
      // the picture opens from a small rectangle in the middle, like a mat being lifted
      const v = 50 * (1 - t);
      el.style.clipPath = `inset(${v}% ${v * 0.8}% ${v}% ${v * 0.8}%)`;
    } else {
      // thin vertical blinds turning open, left to right
      const w = el.clientWidth, h = el.clientHeight, d: string[] = [];
      for (let i = 0; i < N; i++) {
        const local = Math.max(0, Math.min(1, t * 1.7 - (i / N) * 0.7));
        const x0 = (i / N) * w, bw = (w / N) * local;
        d.push(`M${x0} 0 H${x0 + bw + 0.5} V${h} H${x0} Z`);
      }
      el.style.clipPath = `path("${d.join(" ")}")`;
    }
    if (t < 1) requestAnimationFrame(tick);
    else { el.style.clipPath = ""; done(); }
  };
  requestAnimationFrame(tick);
}

function runText(root: HTMLElement, fx: Fx, wait = 0) {
  const lines = root.querySelectorAll<HTMLElement>("[data-l]");
  const title = root.querySelector<HTMLElement>("[data-title]");
  const rest = root.querySelectorAll<HTMLElement>("[data-in]");
  const o = (d: number, dur = 900): KeyframeAnimationOptions => ({ duration: dur, delay: wait + d, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" });
  if (fx === "tracking" && title) title.animate([{ opacity: 0, letterSpacing: "0.35em" }, { opacity: 1, letterSpacing: "0.04em" }], o(40, 1200));
  else if (fx === "lines") lines.forEach((l, i) => l.animate([{ transform: "translateY(110%)" }, { transform: "none" }], o(60 + i * 120)));
  else lines.forEach((l, i) => l.animate([{ opacity: 0, transform: "perspective(600px) rotateX(-80deg)", transformOrigin: "50% 0" }, { opacity: 1, transform: "none", transformOrigin: "50% 0" }], o(60 + i * 140)));
  rest.forEach((r, i) => r.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 600, delay: wait + 300 + i * 90, easing: "ease-out", fill: "both" }));
}

export function Hero() {
  const { t, lang } = useLang();
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [reduce, setReduce] = useState(false);
  const [hold, setHold] = useState(false);
  const [prog, setProg] = useState(0);
  const host = useRef<HTMLDivElement>(null);
  const pool = useRef<HTMLDivElement>(null);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const media = useRef<(HTMLDivElement | null)[]>([]);
  const busy = useRef(false);
  const progRef = useRef(0);

  // gallery light pool on the wall follows the same light as the frame
  useLight(host, (l) => {
    if (pool.current) pool.current.style.background = `radial-gradient(42% 60% at ${(66 + l.x * 22).toFixed(1)}% ${(42 + l.y * 30).toFixed(1)}%, rgba(255,231,170,.13), rgba(255,231,170,0) 70%)`;
  });

  useEffect(() => { setReduce(matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  const go = useCallback((n: number) => {
    if (busy.current) return;
    const next = (n + SLIDES.length) % SLIDES.length;
    setCur((c) => { if (c === next) return c; setPrev(c); return next; });
  }, []);

  useEffect(() => {
    const el = refs.current[cur], m = media.current[cur];
    if (!el) return;
    if (reduce) { setPrev(null); return; }
    busy.current = true;
    const s = SLIDES[cur]!;
    if (m && prev !== null) runReveal(m, s.reveal, () => { busy.current = false; setPrev(null); });
    else { busy.current = false; setPrev(null); }
    const wait = prev === null && document.documentElement.classList.contains("ld") ? 1900 : 0;
    runText(el, s.fx, wait);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cur, reduce, lang]);

  useEffect(() => {
    if (reduce) return;
    const D = cur === 0 ? 9500 : 7000;
    let last = performance.now(), raf = 0;
    progRef.current = 0;
    const tick = (now: number) => {
      const dt = now - last; last = now;
      if (!document.hidden && !hold) progRef.current = Math.min(1, progRef.current + dt / D);
      setProg(progRef.current);
      if (progRef.current >= 1) { go(cur + 1); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [cur, reduce, hold, go]);

  return (
    <section className="relative" aria-roledescription="carousel" aria-label={t({ en: "HH Nexus Capital highlights", zh: "衡寰資本重點" })}>
      <div ref={host} className={`linen relative overflow-hidden bg-wall ${HERO_H}`}>
        <div ref={pool} className="pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="wrap relative grid h-full grid-rows-[auto_1fr] gap-4 pb-5 pt-5 md:gap-6 md:pb-8 md:pt-8 lg:grid-cols-[5fr_6fr] lg:grid-rows-1 lg:items-center lg:gap-14 lg:py-10">
          {/* the frame (right on desktop, on top on phones) */}
          <div className="relative mx-auto w-[min(72%,300px)] md:w-[min(60%,420px)] lg:order-2 lg:w-full lg:max-w-[min(640px,calc((100svh-196px)*1.02))]">
            <GiltFrame id="hero" host={host}>
              {SLIDES.map((s, i) => (
                <div key={s.key} ref={(el) => { media.current[i] = el; }} className={`hs ${i === cur ? "on" : i === prev ? "out" : ""}`} aria-hidden={i !== cur}>
                  {s.img ? (
                    <img src={s.img} alt={t(s.alt!)} className={`absolute inset-0 h-full w-full object-cover ${i === cur && !reduce ? "hs-push" : ""}`} draggable={false} />
                  ) : (
                    <Emboss host={host} />
                  )}
                </div>
              ))}
            </GiltFrame>
            <p className="mx-auto mt-5 hidden w-fit max-w-full bg-plaster px-4 py-2 text-center text-[14px] leading-[1.4] text-ink shadow-[0_8px_18px_-10px_rgba(0,0,0,.8)] lg:block" aria-live="polite">{t(SLIDES[cur]!.plate)}</p>
          </div>

          {/* words + index (C05) */}
          <div className="relative min-h-0 lg:order-1 lg:h-full">
            {SLIDES.map((s, i) => {
              const H = i === 0 ? "h1" : "h2";
              return (
                <div key={s.key} ref={(el) => { refs.current[i] = el; }} className={`hs flex flex-col justify-start lg:justify-center lg:pb-[72px] ${i === cur ? "on" : ""}`} aria-hidden={i !== cur} role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${SLIDES.length}`}
                  onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
                  <p data-in className="label text-gilt max-md:text-[13px] max-md:tracking-[0.16em]">{t(s.eyebrow)}</p>
                  <H data-title className="mt-1 text-[clamp(25px,7vw,32px)] text-plaster md:mt-4 md:text-[42px] lg:text-[min(44px,5.2svh)] xl:text-[min(52px,5.8svh)]">
                    {s.title.map((l, k) => (
                      <span key={k} className="tx-line"><span data-l className={`block ${k === s.title.length - 1 ? "text-gilt-l" : ""}`}>{t(l)}</span></span>
                    ))}
                  </H>
                  <p data-in className="mt-4 max-w-[44ch] text-[17px] leading-[1.6] text-ash max-lg:hidden [@media(max-height:740px)]:hidden">{t(s.body)}</p>
                  <div data-in className="mt-4 flex flex-wrap gap-3 md:mt-7">{s.ctas(t)}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* C05 index: numbered list with a filling hairline (desktop), compact numerals on phones */}
        <ol className="absolute bottom-6 left-[max(48px,calc((100%-1280px)/2+48px))] z-10 hidden gap-7 lg:flex xl:bottom-8" aria-label={t({ en: "Slides", zh: "投影片" })}>
          {SLIDES.map((s, i) => (
            <li key={s.key}>
              <button onClick={() => go(i)} className={`group flex min-h-11 min-w-[130px] flex-col items-start gap-2 text-left transition-colors ${i === cur ? "text-plaster" : "text-ash hover:text-plaster"}`} aria-current={i === cur}>
                <span className="whitespace-nowrap text-[14px] font-medium tracking-[0.12em] uppercase [[data-lang=zh]_&]:tracking-[0.3em]"><span className="font-display text-gilt">{["I", "II", "III"][i]}</span>&nbsp;&nbsp;{t(s.idx)}</span>
                <span className="relative block h-px w-full bg-ash/40"><span className="absolute inset-y-0 left-0 bg-gilt" style={{ width: `${i === cur ? (reduce ? 1 : prog) * 100 : i < cur ? 100 : 0}%` }} /></span>
              </button>
            </li>
          ))}
        </ol>
        <div className="absolute bottom-2 right-3 z-10 flex items-center lg:hidden">
          <button className="grid h-11 w-11 place-items-center text-plaster" aria-label={t({ en: "Previous slide", zh: "上一張" })} onClick={() => go(cur - 1)}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M11 3 5 9l6 6" /></svg>
          </button>
          <span className="tnum font-display text-[15px] text-gilt" aria-live="polite">{["I", "II", "III"][cur]} <span className="text-ash">/ III</span></span>
          <button className="grid h-11 w-11 place-items-center text-plaster" aria-label={t({ en: "Next slide", zh: "下一張" })} onClick={() => go(cur + 1)}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m7 3 6 6-6 6" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
