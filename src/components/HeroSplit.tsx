import { useMemo, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";
import skyline from "@/assets/vancouver-skyline-blue-hour.webp";
import framing from "@/assets/picture-framing-studio-workbench.webp";
import city from "@/assets/vancouver-downtown-glass-towers.webp";

// Hero工廠 H04 Split Screen. The transparent header (64px) floats over the stage, so the stage
// includes it (+64 on every target): phone max(440, min(560, 100svh-184)), tablet min(70svh, 640), desktop min(80svh, 750), laptop also <= 100svh-128 so the next section peeks.
const HERO_H =
  "h-[max(504px,min(624px,calc(100svh-120px)))] md:h-[calc(min(70svh,640px)+64px)] lg:h-[max(524px,min(calc(80svh+64px),814px,calc(100svh-64px)))]";

const scrollToContact = () => document.getElementById("final-cta")?.scrollIntoView({ behavior: "smooth" });

type Second = { to: string; label: string };

function Panel({
  side = "left", eyebrow, title, body, primary, second, main = false,
}: { side?: "left" | "right"; eyebrow: string; title: ReactNode; body: string; primary: string; second: Second; main?: boolean }) {
  const H = main ? "h1" : "h2";
  const right = side === "right";
  return (
    <div className={`relative flex h-full pt-16 ${right ? "lg:justify-end" : ""}`}>
      {/* solid brand panel on desktop, bottom fade on mobile so the photo stays visible above */}
      <div
        aria-hidden
        className={`absolute inset-0 bg-gradient-to-t from-primary via-primary/85 to-primary/10 lg:bg-none lg:bg-primary ${
          right ? "lg:left-auto lg:-right-8 lg:w-[calc(46%+2rem)]" : "lg:-left-8 lg:right-auto lg:w-[calc(46%+2rem)]"
        }`}
      />
      <div
        aria-hidden
        className={`absolute inset-y-0 hidden w-px bg-secondary/60 lg:block ${right ? "right-[46%]" : "left-[46%]"}`}
      />
      <div className={`relative flex w-full flex-col justify-end px-5 pb-20 md:px-10 lg:w-[46%] lg:justify-center lg:pb-12 ${right ? "lg:pl-16 lg:pr-[max(2.5rem,calc((100vw-1200px)/2+2rem))]" : "lg:pr-16 lg:pl-[max(2.5rem,calc((100vw-1200px)/2+2rem))]"}`}>
        <p data-hero-in className="label-uppercase mb-5">{eyebrow}</p>
        <H
          data-hero-title
          className="font-display text-[clamp(36px,4.6vw,68px)] font-semibold leading-[1.02] tracking-tight text-primary-foreground"
        >
          {title}
        </H>
        <p data-hero-in className="mt-5 max-w-[460px] font-body text-base leading-relaxed text-primary-foreground/80 md:text-lg">{body}</p>
        <div data-hero-in className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <button
            type="button"
            onClick={scrollToContact}
            className="inline-flex items-center gap-2 bg-secondary px-8 py-3.5 font-body text-xs font-semibold uppercase tracking-[0.08em] text-secondary-foreground transition-all hover:bg-secondary/90 active:scale-[0.97]"
          >
            {primary}
            <ArrowRight size={15} />
          </button>
          <Link to={second.to} className="font-body text-sm tracking-wide text-primary-foreground/85 underline decoration-secondary underline-offset-[6px] hover:text-secondary">
            {second.label}
          </Link>
        </div>
      </div>
    </div>
  );
}

const hubs = [
  { city: "Vancouver", cn: "溫哥華", coord: "49.28°N · 123.12°W" },
  { city: "Singapore", cn: "新加坡", coord: "1.35°N · 103.82°E" },
  { city: "Tokyo", cn: "東京", coord: "35.68°N · 139.69°E" },
  { city: "San Francisco", cn: "舊金山", coord: "37.77°N · 122.42°W" },
];

function DesignedSlide({ children }: { children: ReactNode }) {
  const { lang } = useLanguage();
  return (
    <div className="section-container relative grid h-full items-center gap-10 pb-16 pt-16 lg:grid-cols-[1.25fr_0.75fr]">
      {children}
      <ul data-hero-in className="hidden border-l border-secondary/50 pl-8 lg:block">
        {hubs.map((h) => (
          <li key={h.city} className="border-b border-primary-foreground/10 py-4 last:border-0">
            <div className="font-display text-2xl text-primary-foreground">{lang === "en" ? h.city : h.cn}</div>
            <div className="mt-1 font-body text-xs tracking-[0.18em] text-secondary">{h.coord}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const HeroSplit = () => {
  const { lang, t } = useLanguage();
  const en = lang === "en";

  const slides = useMemo<HeroSlide[]>(
    () => [
      {
        kind: "designed", canvas: "dots", reveal: "fade", textFx: "lines",
        content: (
          <DesignedSlide>
            <div className="max-w-[640px]">
              <p data-hero-in className="label-uppercase mb-5">{t("Family Office & Cultural Capital Platform", "家族辦公室與文化資本平台")}</p>
              <h1
                data-hero-title
                className="font-display text-[clamp(40px,6vw,88px)] font-semibold leading-[0.98] tracking-tight text-primary-foreground [@media(max-height:900px)]:text-[clamp(38px,5vw,72px)]"
              >
                {en ? <>Connecting Capital, Culture, and <span className="text-secondary">Long-Term Value</span></> : <>連結資本、文化<br />與<span className="text-secondary">長期價值</span></>}
              </h1>
              <p data-hero-in className="mt-6 max-w-[520px] font-body text-base leading-relaxed text-primary-foreground/75 md:text-lg">
                {t(
                  "A family-backed capital platform focused on long-term value across culture, craftsmanship, lifestyle and strategic partnerships.",
                  "家族支持的資本平台，專注於文化、工藝、生活方式與策略夥伴關係的長期價值。",
                )}
              </p>
              <div data-hero-in className="mt-9">
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="inline-flex items-center gap-2 bg-secondary px-10 py-4 font-body text-sm font-semibold uppercase tracking-[0.08em] text-secondary-foreground transition-all hover:bg-secondary/90 active:scale-[0.97]"
                >
                  {t("Start a Conversation", "開始對話")}
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </DesignedSlide>
        ),
      },
      {
        kind: "photo", src: framing, alt: t("Framer checking a gilded frame corner on the workshop bench", "裝裱師在工作台上檢查金色畫框的接角"), reveal: "slices", textFx: "chars",
        content: (
          <Panel
            eyebrow={t("01 · Craftsmanship & Heritage", "01 · 工藝與傳承")}
            title={en ? <>Patient capital for <span className="text-secondary">real craft.</span></> : <>為真工藝，<br /><span className="text-secondary">注入耐心資本</span></>}
            body={t(
              "Heritage businesses lose their edge to short-term thinking. We back them for decades, not quarters.",
              "傳統企業常被短期思維消磨。我們以數十年為單位陪伴，而不是一季。",
            )}
            primary={t("Start a Conversation", "開始對話")}
            second={{ to: "/portfolio", label: t("See the portfolio", "查看投資組合") }}
          />
        ),
      },
      {
        kind: "photo", src: city, alt: t("Glass towers in downtown Vancouver", "溫哥華市中心的玻璃大樓"), reveal: "zoom", textFx: "blur",
        content: (
          <Panel
            side="right"
            eyebrow={t("02 · For Founders & Families", "02 · 給創辦人與家族")}
            title={en ? <>One platform. <span className="text-secondary">Five operating companies.</span></> : <>一個平台，<br /><span className="text-secondary">五家營運企業</span></>}
            body={t(
              "Framing, art education, PR and events, hospitality and brand strategy, working as one ecosystem.",
              "畫框工藝、藝術教育、公關活動、餐飲與品牌策略，作為同一個生態系統運作。",
            )}
            primary={t("Start a Conversation", "開始對話")}
            second={{ to: "/investment", label: t("Our capital philosophy", "我們的資本理念") }}
          />
        ),
      },
      {
        kind: "photo", src: skyline, alt: t("Downtown Vancouver skyline at dusk", "黃昏時分的溫哥華市中心天際線"), reveal: "circle", textFx: "words",
        content: (
          <Panel
            eyebrow={t("03 · Vancouver to Asia", "03 · 從溫哥華到亞洲")}
            title={en ? <>Bridging North America <span className="text-secondary">and Asia.</span></> : <>連結北美<br /><span className="text-secondary">與亞洲市場</span></>}
            body={t(
              "Based in Vancouver with hubs in Singapore, Tokyo and San Francisco. Let's talk about where you are headed.",
              "總部位於溫哥華，並在新加坡、東京與舊金山設有據點。聊聊你的下一步。",
            )}
            primary={t("Start a Conversation", "開始對話")}
            second={{ to: "/about", label: t("About HH Nexus", "關於衡寰資本") }}
          />
        ),
      },
    ],
    [lang], // eslint-disable-line react-hooks/exhaustive-deps
  );

  return (
    <HeroStage
      slides={slides}
      className={`bg-primary ${HERO_H}`}
      overlay="linear-gradient(180deg, rgba(14,41,71,.55) 0%, rgba(14,41,71,0) 22%), rgba(14,41,71,.12)"
      designedBg="radial-gradient(110% 90% at 85% 30%, #173a63 0%, #0e2947 55%, #0a1f37 100%)"
      canvasColor="#C6A85B"
      accent="#C6A85B"
    />
  );
};

export default HeroSplit;
