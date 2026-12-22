import { useEffect, useRef, useState, type FormEvent } from "react";
import { Layout } from "@/components/site-chrome";
import { Hero } from "@/components/hero";
import { Mark } from "@/components/logo";
import { FakeLink } from "@/components/fake-link";
import { COMPANIES, DIRECTION, FACTS, FOUNDER, HUBS, INQUIRY_TYPES, PHILOSOPHY, PILLARS, VALUES, type Company } from "@/lib/facts";
import { useLang } from "@/lib/i18n";
import { useContact } from "@/lib/use-contact";

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".rv");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

/** MM03: a framed plaque leans toward the cursor. */
function Plaque({ c, i, big }: { c: Company; i: number; big?: boolean }) {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    const mv = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 8}deg) translateZ(0)`;
    };
    const out = () => { el.style.transform = ""; };
    el.addEventListener("pointermove", mv);
    el.addEventListener("pointerleave", out);
    return () => { el.removeEventListener("pointermove", mv); el.removeEventListener("pointerleave", out); };
  }, []);
  return (
    <div className="rv" style={{ transitionDelay: `${i * 80}ms` }}>
      <FakeLink href={`/portfolio/${c.slug}`} className="group block no-underline">
        <div ref={ref} className="tilt">
          {/* gilt frame (CSS moulding) around a white mat with the company's own logo */}
          <div className="bg-[linear-gradient(135deg,#F2DB98,#8E6E2C_35%,#C8A45A_55%,#4A3712_80%,#D9BC72)] p-[10px] shadow-[0_26px_40px_-22px_rgba(0,0,0,.9)]">
            <div className="bg-[linear-gradient(135deg,#3E2E10,#C8A45A)] p-[2px]">
              <div className={`grid place-items-center bg-[#F7F4EC] ${big ? "aspect-[4/3] p-[12%]" : "aspect-[5/4] p-[14%]"}`}>
                <img src={c.logo} alt={t(c.name)} className="max-h-full max-w-full object-contain" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
        {/* museum label */}
        <div className="mt-5 max-w-[34ch]">
          <p className="font-display text-[14px] text-gilt">{ROMAN[i]}</p>
          <h3 className="mt-1 text-[22px] text-plaster transition-colors group-hover:text-gilt-l md:text-[24px] [[data-lang=zh]_&]:font-sans">{t(c.name)}</h3>
          <p className="mt-1 text-[15px] font-medium uppercase tracking-[0.12em] text-ash [[data-lang=zh]_&]:tracking-[0.2em]">{t(c.sector)}</p>
          <p className="mt-3 text-[16px] leading-[1.6] text-plaster/85">{t(c.desc)}</p>
        </div>
      </FakeLink>
    </div>
  );
}

function Collection() {
  const { t } = useLang();
  return (
    <section id="collection" className="linen relative bg-wall py-20 md:py-28">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="label rv text-gilt">{t({ en: "The portfolio", zh: "投資組合" })}</p>
            <h2 className="rv mt-4 max-w-[20ch] text-[32px] md:text-[48px] [[data-lang=zh]_&]:font-sans">{t({ en: "Five operating companies", zh: "五家營運企業" })}</h2>
            <p className="rv mt-4 max-w-[58ch] text-[17px] text-ash">{t({ en: "Craftsmanship, creative education, events, hospitality and design: the foundation of the platform, each one hung on the same wall.", zh: "工藝、創意教育、活動、餐飲與設計：平台的基礎，掛在同一面牆上。" })}</p>
          </div>
          <FakeLink href="/portfolio" className="btn btn-ghost rv">{t({ en: "View full portfolio", zh: "查看完整投資組合" })}</FakeLink>
        </div>
        {/* salon hang: one large piece, the rest smaller and offset */}
        <ul className="mt-14 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-12">
          <li className="lg:col-span-5"><Plaque c={COMPANIES[0]!} i={0} big /></li>
          <li className="lg:col-span-4 lg:col-start-6 lg:mt-16"><Plaque c={COMPANIES[1]!} i={1} /></li>
          <li className="lg:col-span-3 lg:col-start-1 lg:mt-4"><Plaque c={COMPANIES[2]!} i={2} /></li>
          <li className="lg:col-span-4 lg:col-start-5"><Plaque c={COMPANIES[3]!} i={3} /></li>
          <li className="lg:col-span-3 lg:col-start-10 lg:-mt-20"><Plaque c={COMPANIES[4]!} i={4} /></li>
        </ul>
      </div>
    </section>
  );
}

function Rooms() {
  const { t } = useLang();
  return (
    <section className="mark-paper relative bg-plaster py-20 text-ink md:py-28">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <p className="label rv text-gilt-d">{t({ en: "Capital philosophy", zh: "資本理念" })}</p>
            <h2 className="rv mt-4 max-w-[16ch] text-[32px] md:text-[48px] [[data-lang=zh]_&]:font-sans">{t({ en: "Patient capital,", zh: "耐心資本，" })} <span className="text-gilt-d">{t({ en: "lasting impact", zh: "持久影響" })}</span></h2>
          </div>
          <div className="lg:pt-10">
            {PHILOSOPHY.map((p, i) => <p key={i} className="rv mb-4 text-[18px] text-quiet">{t(p)}</p>)}
            <FakeLink href="/investment" className="ulink rv mt-3 inline-block text-ink">{t({ en: "Our capital philosophy", zh: "我們的資本理念" })} →</FakeLink>
          </div>
        </div>
        <ol className="mt-16 grid border-t border-ink/20 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <li key={i} className="rv border-b border-ink/20 py-8 sm:px-6 sm:odd:border-r lg:border-b-0 lg:border-r lg:first:pl-0 lg:last:border-r-0" style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="font-display text-[52px] leading-none text-gilt-d">{ROMAN[i]}</span>
              <h3 className="mt-5 text-[21px] [[data-lang=zh]_&]:font-sans">{t(p.title)}</h3>
              <p className="mt-3 text-[16px] leading-[1.6] text-quiet">{t(p.desc)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** SC04 marquee of the five values, engraved in gilt, the mark between them. */
function ValuesBand() {
  const { t } = useLang();
  const row = (
    <span className="flex shrink-0 items-center gap-10 pr-10">
      {VALUES.map((v, i) => (
        <span key={i} className="flex items-center gap-10">
          <span className="font-display text-[34px] text-gilt-l md:text-[52px] [[data-lang=zh]_&]:font-sans">{t(v)}</span>
          <Mark size={34} className="h-[30px] w-auto opacity-70 md:h-[40px]" />
        </span>
      ))}
    </span>
  );
  return (
    <section className="overflow-hidden border-y border-gilt/30 bg-wall2 py-8 md:py-10" aria-label={t({ en: "Our values", zh: "我們的價值觀" })}>
      <div className="marq flex w-max" aria-hidden="true">{row}{row}</div>
      <ul className="sr-only">{VALUES.map((v, i) => <li key={i}>{t(v)}</li>)}</ul>
    </section>
  );
}

/** Lobby clocks: the four hubs from the old preview, each showing its own local time. */
function Network() {
  const { t, lang } = useLang();
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => { setNow(new Date()); const id = setInterval(() => setNow(new Date()), 15000); return () => clearInterval(id); }, []);
  return (
    <section id="network" className="relative bg-wall py-20 md:py-28">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-20">
          <div>
            <p className="label rv text-gilt">{t({ en: "Global network", zh: "全球網絡" })}</p>
            <h2 className="rv mt-4 text-[32px] md:text-[48px] [[data-lang=zh]_&]:font-sans">{t({ en: "Worldwide presence", zh: "全球佈局" })}</h2>
          </div>
          <p className="rv text-[18px] text-ash">{t({ en: "HH Nexus Capital connects North America and Asia through a network of partners, cultural institutions, and creative communities. Our platform bridges heritage industries with global opportunities.", zh: "衡寰資本通過合作夥伴、文化機構和創意社區的網絡連結北美和亞洲。我們的平台將傳統產業與全球機會連接起來。" })}</p>
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {HUBS.map((h, i) => {
            const parts = now ? new Intl.DateTimeFormat("en-CA", { timeZone: h.tz, hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(now) : [];
            const hh = Number(parts.find((p) => p.type === "hour")?.value ?? 0), mm = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
            const ha = ((hh % 12) + mm / 60) * 30, ma = mm * 6;
            const label = now ? new Intl.DateTimeFormat(lang === "zh" ? "zh-Hant" : "en-CA", { timeZone: h.tz, hour: "numeric", minute: "2-digit" }).format(now) : "";
            return (
              <li key={h.tz} className="rv flex flex-col items-center text-center" style={{ transitionDelay: `${i * 90}ms` }}>
                <svg viewBox="0 0 120 120" className="w-[min(100%,150px)]" role="img" aria-label={`${t(h.city)} ${label}`}>
                  <circle cx="60" cy="60" r="56" fill="none" stroke="#C8A45A" strokeWidth="4" />
                  <circle cx="60" cy="60" r="50" fill="#26221E" stroke="#6E5521" strokeWidth="1" />
                  {Array.from({ length: 12 }, (_, k) => {
                    const a = (k * 30 * Math.PI) / 180;
                    return <path key={k} d={`M${60 + Math.sin(a) * 42} ${60 - Math.cos(a) * 42} L${60 + Math.sin(a) * (k % 3 ? 46 : 48)} ${60 - Math.cos(a) * (k % 3 ? 46 : 48)}`} stroke="#C8A45A" strokeWidth={k % 3 ? 1 : 2} />;
                  })}
                  <g style={{ transition: "transform 1s" }} transform={`rotate(${ha} 60 60)`}><path d="M60 62 V34" stroke="#E9E4D8" strokeWidth="3" strokeLinecap="round" /></g>
                  <g transform={`rotate(${ma} 60 60)`}><path d="M60 64 V22" stroke="#E2C47E" strokeWidth="1.6" strokeLinecap="round" /></g>
                  <circle cx="60" cy="60" r="3" fill="#E2C47E" />
                </svg>
                <p className="mt-5 font-display text-[22px] text-plaster [[data-lang=zh]_&]:font-sans">{t(h.city)}</p>
                <p className="tnum mt-1 text-[15px] text-ash">{label || "—"} · {h.lat}, {h.lon}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function NextAndFounder() {
  const { t } = useLang();
  return (
    <section className="relative bg-plaster2 py-20 text-ink md:py-28">
      <div className="wrap grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <div>
          <p className="label rv text-gilt-d">{t({ en: "Future investment direction", zh: "未來投資方向" })}</p>
          <p className="rv mt-5 max-w-[52ch] text-[19px] leading-[1.65]">{t(DIRECTION.intro)}</p>
          <ul className="mt-10">
            {DIRECTION.areas.map((a, i) => (
              <li key={i} className="rv grid grid-cols-[52px_1fr] gap-4 border-t border-ink/20 py-6">
                <span className="font-display text-[22px] text-gilt-d">{ROMAN[i]}</span>
                <span>
                  <h3 className="text-[21px] [[data-lang=zh]_&]:font-sans">{t(a.title)}</h3>
                  <p className="mt-1.5 text-[16px] text-quiet">{t(a.desc)}</p>
                </span>
              </li>
            ))}
          </ul>
        </div>
        {/* founder's card, hung in a thin frame */}
        <div className="rv self-start border-[6px] border-gilt bg-[#F7F4EC] p-8 shadow-[0_30px_50px_-30px_rgba(27,25,23,.6)] outline outline-1 outline-offset-[-14px] outline-gilt-d/40 md:p-10">
          <p className="label text-gilt-d">{t({ en: "Founder", zh: "創辦人" })}</p>
          <p className="mt-4 font-display text-[36px] leading-[1.1] md:text-[44px]">{FOUNDER.name}</p>
          <p className="mt-2 text-[16px] font-medium text-quiet">{t(FOUNDER.role)}</p>
          <p className="mt-6 text-[17px] leading-[1.7]">{t(FOUNDER.bio)}</p>
          <FakeLink href="/leadership" className="ulink mt-7 inline-block">{t({ en: "Leadership & advisors", zh: "領導團隊與顧問" })} →</FakeLink>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { t } = useLang();
  const { state, send } = useContact();
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const org = String(f.get("org") || "").trim();
    const type = String(f.get("type") || "");
    send({
      name: f.get("name"), email: f.get("email"),
      message: `${type ? `Inquiry type: ${type}\n` : ""}${org ? `Organization: ${org}\n` : ""}\n${f.get("message")}`,
      company_website: f.get("company_website"),
    });
  };
  const field = "mt-2 block w-full rounded-none border border-plaster/25 bg-wall px-4 py-3.5 text-[17px] text-plaster outline-none transition-colors placeholder:text-ash/80 focus:border-gilt";
  return (
    <section id="contact" className="linen relative bg-wall py-20 md:py-28">
      <div className="wrap">
        <p className="label rv text-gilt">{t({ en: "Contact", zh: "聯絡我們" })}</p>
        {/* CP05 big email */}
        <a href={`mailto:${FACTS.email}`} className="rv mt-5 block w-fit max-w-full break-all font-display text-[clamp(17px,4.6vw,24px)] sm:text-[clamp(24px,6.2vw,72px)] leading-[1.1] text-plaster no-underline transition-colors hover:text-gilt-l [[data-lang=zh]_&]:font-sans">{FACTS.email}</a>
        <p className="rv mt-5 max-w-[60ch] text-[18px] text-ash">{t({ en: "For investment inquiries, partnership opportunities, or to submit a pitch deck, complete the form below.", zh: "如有投資諮詢、合作機會或提交商業計劃書，請填寫以下表單。" })} {t(FACTS.reply)}</p>
        <div className="bead mt-12 max-w-[220px]" aria-hidden="true" />
        <form onSubmit={onSubmit} className="rv relative mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {state === "done" ? (
            <div className="flex flex-col items-start md:col-span-2 lg:col-span-4" role="status">
              <Mark size={56} className="h-[48px] w-auto" />
              <h3 className="mt-6 text-[28px] [[data-lang=zh]_&]:font-sans">{t({ en: "Inquiry submitted", zh: "已提交諮詢" })}</h3>
              <p className="mt-3 max-w-[44ch] text-[17px] text-ash">{t({ en: "Thank you. Our team will review your inquiry and respond within 48 hours.", zh: "感謝您。我們的團隊將在 48 小時內審閱並回覆您的諮詢。" })}</p>
            </div>
          ) : (
            <>
              <label className="text-[15px] font-medium">{t({ en: "Name *", zh: "姓名 *" })}<input name="name" required autoComplete="name" className={field} placeholder={t({ en: "Full name", zh: "全名" })} /></label>
              <label className="text-[15px] font-medium">{t({ en: "Email *", zh: "電子信箱 *" })}<input name="email" type="email" required autoComplete="email" className={field} placeholder="name@company.com" /></label>
              <label className="text-[15px] font-medium">{t({ en: "Organization", zh: "機構" })}<input name="org" autoComplete="organization" className={field} placeholder={t({ en: "Company or fund", zh: "公司或基金" })} /></label>
              <label className="text-[15px] font-medium">{t({ en: "Inquiry type *", zh: "諮詢類型 *" })}
                <select name="type" required defaultValue="" className={field}>
                  <option value="" disabled>{t({ en: "Select type", zh: "選擇類型" })}</option>
                  {INQUIRY_TYPES.map((x) => <option key={x.en} value={x.en}>{t(x)}</option>)}
                </select>
              </label>
              <label className="text-[15px] font-medium md:col-span-2 lg:col-span-3">{t({ en: "Message *", zh: "訊息 *" })}<textarea name="message" required rows={3} className={`${field} resize-y`} placeholder={t({ en: "Describe your inquiry, investment interest, or partnership proposal.", zh: "請描述您的諮詢、投資興趣或合作提案。" })} /></label>
              <input name="company_website" tabIndex={-1} autoComplete="off" className="absolute -left-[9999px] h-0 w-0 opacity-0" aria-hidden="true" />
              <div className="flex flex-col justify-end gap-3">
                <button type="submit" className="btn btn-gilt w-full" disabled={state === "sending"}>{state === "sending" ? t({ en: "Submitting…", zh: "提交中…" }) : t({ en: "Send inquiry", zh: "送出諮詢" })}</button>
                {state === "error" && <p className="text-[16px] font-medium text-[#F0A08A]" role="alert">{t({ en: "That didn't go through. Please try again or email us.", zh: "傳送失敗，請再試一次或直接寫信給我們。" })}</p>}
              </div>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

export function Home() {
  useReveal();
  return (
    <Layout>
      <Hero />
      <Collection />
      <Rooms />
      <ValuesBand />
      <Network />
      <NextAndFounder />
      <Contact />
    </Layout>
  );
}
