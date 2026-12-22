import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PREVIEW_MODE } from "@/lib/site";
import { PREVIEW_OWNER } from "@/lib/preview";
import { FACTS, MENU } from "@/lib/facts";
import { useLang, LangProvider } from "@/lib/i18n";
import { FakeLink } from "@/components/fake-link";
import { Logo, Mark, Wordmark } from "@/components/logo";
import { MARK } from "@/lib/logo-paths";

function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <button
      onClick={() => setLang(lang === "en" ? "zh" : "en")}
      className="grid h-11 min-w-11 place-items-center rounded-full border border-plaster/35 px-3.5 text-[15px] font-medium text-plaster transition-colors hover:border-gilt hover:text-gilt-l"
      aria-label={lang === "en" ? "切換至中文" : "Switch to English"}
      lang={lang === "en" ? "zh-Hant" : "en"}
    >
      {lang === "en" ? "中文" : "EN"}
    </button>
  );
}

// HD05 centred logo with the menu split either side (desktop); HD02 hides on scroll down, returns on scroll up.
// Header logo (品味總管 §1): mark 56px desktop / 40px mobile, shrink-0; language switch outside the menu button.
export function SiteHeader() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [hide, setHide] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    let last = scrollY;
    const on = () => {
      const y = scrollY;
      setSolid(y > 20);
      setHide(y > 300 && y > last + 2);
      if (y < last - 2 || y < 300) setHide(false);
      last = y;
    };
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  const item = "text-[15px] font-medium tracking-[0.08em] uppercase text-plaster no-underline transition-colors hover:text-gilt-l [[data-lang=zh]_&]:tracking-[0.2em]";
  return (
    <header className={`sticky top-0 z-40 transition-[transform,background-color,box-shadow] duration-500 ${hide && !open ? "-translate-y-full" : ""} ${solid || open ? "bg-wall/95 shadow-[0_1px_0_rgba(200,164,90,.25)] backdrop-blur" : "bg-wall"}`}>
      <div className="wrap flex h-[76px] items-center justify-between gap-4 md:h-[96px] xl:grid xl:grid-cols-[1fr_auto_1fr]">
        <nav className="hidden items-center gap-7 xl:flex" aria-label="Main">
          {MENU.slice(0, 3).map((m) => <FakeLink key={m.href} href={m.href} className={item}>{t(m.label)}</FakeLink>)}
        </nav>
        <Link to="/" className="shrink-0 no-underline" aria-label={t({ en: "HH Nexus Capital home", zh: "衡寰資本首頁" })}>
          <Logo />
        </Link>
        <div className="flex items-center justify-end gap-2 md:gap-6">
          <nav className="hidden items-center gap-7 xl:flex" aria-label="More">
            {MENU.slice(3, 5).map((m) => <FakeLink key={m.href} href={m.href} className={item}>{t(m.label)}</FakeLink>)}
          </nav>
          <LangSwitch />
          <button
            className="grid h-11 w-11 place-items-center rounded-full xl:hidden"
            aria-label={open ? t({ en: "Close menu", zh: "關閉選單" }) : t({ en: "Open menu", zh: "開啟選單" })}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-6" aria-hidden="true">
              <span className={`absolute left-0 top-0 h-px w-6 bg-plaster transition-transform duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-3 h-px w-6 bg-plaster transition-transform duration-300 ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>
      {open && (
        <nav className="wrap border-t border-gilt/25 pb-8 pt-2 xl:hidden" aria-label="Mobile">
          {MENU.map((m, i) => (
            <FakeLink key={m.href} href={m.href} className="flex items-baseline gap-4 border-b border-plaster/10 py-4 text-[22px] text-plaster no-underline">
              <span className="w-8 font-display text-[16px] text-gilt">{["I", "II", "III", "IV", "V", "VI"][i]}</span>{t(m.label)}
            </FakeLink>
          ))}
          <a href={`mailto:${FACTS.email}`} className="mt-6 inline-block text-[17px] text-gilt-l no-underline">{FACTS.email}</a>
        </nav>
      )}
    </header>
  );
}

/** Footer moment: the frame's bottom rail as a band of gilt moulding; a glint follows the cursor along it. */
function Rail() {
  const glint = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const g = glint.current, w = wrap.current;
    if (!g || !w || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const host = w.closest("footer")!;
    let x = 0.3, tx = 0.3, raf = 0;
    const mv = (e: PointerEvent) => { const r = w.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width; };
    const tick = () => { x += (tx - x) * 0.07; g.style.left = `${(x * 100).toFixed(2)}%`; raf = requestAnimationFrame(tick); };
    host.addEventListener("pointermove", mv);
    raf = requestAnimationFrame(tick);
    return () => { host.removeEventListener("pointermove", mv); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={wrap} className="relative h-[34px] overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#3E2E10_0%,#B48F45_8%,#F2DB98_14%,#8E6E2C_22%,#6B5020_36%,#C8A45A_50%,#F4DE9E_62%,#A88536_74%,#4A3712_86%,#D9BC72_93%,#5A4319_100%)]" />
      <div ref={glint} className="absolute inset-y-0 w-[220px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(255,246,218,.75),rgba(255,246,218,0))] mix-blend-screen" style={{ left: "30%" }} />
    </div>
  );
}

export function SiteFooter() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-wall2 text-plaster">
      <Rail />
      <div className="wrap relative grid gap-12 pb-10 pt-16 md:pt-20 lg:grid-cols-[1.2fr_1fr]">
        <div className="relative z-10">
          <Mark size={72} className="h-[64px] w-auto md:h-[84px]" />
          <p className="mt-8 font-display text-[30px] leading-[1.25] md:text-[44px] [[data-lang=zh]_&]:font-sans">
            {t({ en: "Craft, culture,", zh: "工藝、文化、" })}<br /><span className="text-gilt-l">{t({ en: "community.", zh: "社區" })}</span>
          </p>
          <p className="mt-4 max-w-[40ch] text-[17px] text-ash">{t(FACTS.motto)}</p>
          <a href={`mailto:${FACTS.email}`} className="ulink mt-8 inline-block break-all font-display text-[18px] text-gilt-l min-[400px]:text-[20px] md:text-[30px] [[data-lang=zh]_&]:font-sans">{FACTS.email}</a>
        </div>
        <div className="relative z-10 grid gap-10 sm:grid-cols-2">
          <div>
            <p className="label mb-4 text-gilt">{t({ en: "Pages", zh: "導覽" })}</p>
            <ul className="grid gap-1.5 text-[17px]">
              {MENU.map((m, i) => (
                <li key={m.href}><FakeLink href={m.href} className="flex items-baseline gap-3 no-underline hover:text-gilt-l"><span className="w-7 font-display text-[14px] text-gilt">{["I", "II", "III", "IV", "V", "VI"][i]}</span>{t(m.label)}</FakeLink></li>
              ))}
            </ul>
          </div>
          <div className="text-[17px] leading-[1.8]">
            <p className="label mb-4 text-gilt">{t({ en: "Headquarters", zh: "總部" })}</p>
            <p>{t(FACTS.legal)}</p>
            <p>{t(FACTS.hq)}</p>
            <p className="mt-4 text-ash">{t(FACTS.kind)}</p>
          </div>
        </div>
        {/* an empty gilt frame hung on the footer wall, the wordmark inside */}
        <div className="pointer-events-none absolute -right-[6%] bottom-[24px] hidden w-[40%] max-w-[620px] opacity-[0.16] lg:block" aria-hidden="true">
          <div className="border-[22px] border-gilt p-[8%]"><Wordmark color="#C8A45A" className="h-auto w-full" /></div>
        </div>
      </div>
      <div className="relative z-10 border-t border-plaster/12">
        <div className="wrap flex flex-col gap-1.5 py-5 text-[14px] text-ash md:flex-row md:flex-wrap md:justify-between">
          <span>© {year} {t(FACTS.legal)} {t({ en: "All rights reserved.", zh: "版權所有。" })}</span>
          <span>{t({ en: "Design concept for portfolio purposes only. Not the official website of HH Nexus Capital Ltd.", zh: "此為作品集設計概念，並非衡寰資本有限公司官方網站。" })}</span>
          <span>{t({ en: "Concept design by", zh: "概念設計：" })} {PREVIEW_OWNER.name}</span>
          {PREVIEW_MODE && <span className="w-full">{t({ en: `Design preview. All images and design © ${PREVIEW_OWNER.name} until purchase.`, zh: `設計預覽。所有圖片與設計在購買前版權屬 ${PREVIEW_OWNER.name}。` })}</span>}
        </div>
      </div>
    </footer>
  );
}

export function Loader() {
  const m = 26, W = 260, H = 210;
  const sides = [
    { pts: `0,0 ${W},0 ${W - m},${m} ${m},${m}`, from: "translateY(-60px)" },
    { pts: `${W},0 ${W},${H} ${W - m},${H - m} ${W - m},${m}`, from: "translateX(60px)" },
    { pts: `${W},${H} 0,${H} ${m},${H - m} ${W - m},${H - m}`, from: "translateY(60px)" },
    { pts: `0,${H} 0,0 ${m},${m} ${m},${H - m}`, from: "translateX(-60px)" },
  ];
  return (
    <div className="ld-sheet" aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="ld-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F2DB98" /><stop offset=".5" stopColor="#C8A45A" /><stop offset="1" stopColor="#6E5521" /></linearGradient>
        </defs>
        {sides.map((s, i) => <polygon key={i} points={s.pts} fill="url(#ld-g)" className="ld-side" style={{ ["--from" as string]: s.from, animationDelay: `${0.1 + i * 0.12}s` }} />)}
        <g className="ld-mark" fill="#C8A45A" transform={`translate(${W / 2 - 42} ${H / 2 - 37}) scale(0.258) translate(-236 -68)`}>
          {MARK.map((d, i) => <path key={i} d={d} />)}
        </g>
      </svg>
    </div>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <LangProvider>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </LangProvider>
  );
}
