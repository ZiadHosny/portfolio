import { FiFileText, FiMail } from "react-icons/fi";
import { Magnetic, Reveal } from "../Motion";
import { site } from "@/lib/site";
import { CopyEmail } from "../CopyEmail";
import { getDict, type Locale } from "@/lib/i18n";

/** Big closing call-to-action before the footer. */
export const Contact = ({ locale }: { locale: Locale }) => {
  const t = getDict(locale).contact;
  return (
  <section className="relative isolate overflow-hidden py-24 sm:py-32" aria-labelledby="cta-title">
    <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_60%,rgb(189_147_249_/_0.18),transparent_70%)]" aria-hidden="true" />
    <div className="container-page relative text-center">
      <Reveal>
        <p className="font-mono text-sm text-pink">{t.kicker}</p>
      </Reveal>
      <Reveal from="rotate" delay={0.05}>
        <h2 id="cta-title" className="mx-auto mt-4 max-w-4xl text-[clamp(2.3rem,9vw,6.5rem)] font-black leading-[0.95] tracking-[-0.04em]">
          {t.title(<span className="text-gradient-animated">{t.accent}</span>)}
        </h2>
      </Reveal>
      <Reveal delay={0.15}>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
          {t.body}
        </p>
      </Reveal>
      <Reveal delay={0.25} className="mt-10 flex flex-wrap items-center justify-center gap-5">
        <Magnetic>
          <a href={`mailto:${site.email}`} className="btn-pop bg-pink px-7 py-4 text-base [--pop-shadow:#bd93f9]">
            <FiMail aria-hidden="true" /> {t.hello}
          </a>
        </Magnetic>
        <Magnetic>
          <a href={site.resume} target="_blank" rel="noopener" className="btn-pop bg-green px-7 py-4 text-base [--pop-shadow:#6272a4]">
            <FiFileText aria-hidden="true" /> {t.resume}
          </a>
        </Magnetic>
      </Reveal>
      <Reveal delay={0.3}>
        <CopyEmail email={site.email} copy={t.copy} copied={t.copied} />
      </Reveal>
    </div>
  </section>
  );
};
