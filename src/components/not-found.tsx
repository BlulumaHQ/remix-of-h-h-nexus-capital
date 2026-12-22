import { Link } from "@tanstack/react-router";
import { useRef } from "react";
import { GiltFrame } from "@/components/frame";
import { useLang } from "@/lib/i18n";
import { FACTS } from "@/lib/facts";

// 404: an empty frame on the gallery wall, with its museum label.
export function NotFound() {
  const { t } = useLang();
  const host = useRef<HTMLElement>(null);
  return (
    <section ref={host} className="linen relative overflow-hidden bg-wall py-16 md:py-24">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
        <div className="mx-auto w-full max-w-[460px] lg:order-2">
          <GiltFrame id="nf" host={host}>
            <div className="absolute inset-0 bg-[#E9E4D8]" />
          </GiltFrame>
          <p className="mx-auto mt-5 w-fit bg-plaster px-4 py-2 text-[14px] text-ink">{t({ en: "Untitled (404) · on loan, location unknown", zh: "無題（404）· 外借中，下落不明" })}</p>
        </div>
        <div>
          <p className="label text-gilt">{t({ en: "Error 404", zh: "錯誤 404" })}</p>
          <h1 className="mt-4 max-w-[16ch] text-[34px] md:text-[52px] [[data-lang=zh]_&]:font-sans">{t({ en: "This wall is empty", zh: "這面牆是空的" })}</h1>
          <p className="mt-5 max-w-[46ch] text-[18px] text-ash">
            {t({ en: "The page you were looking for isn't hanging here. Start again from the homepage, or write to us at", zh: "您要找的頁面不在這裡。請回到首頁，或來信" })} <a href={`mailto:${FACTS.email}`} className="ulink text-gilt-l">{FACTS.email}</a>.
          </p>
          <Link to="/" className="btn btn-gilt mt-8">{t({ en: "Back to the homepage", zh: "回到首頁" })}</Link>
        </div>
      </div>
    </section>
  );
}
