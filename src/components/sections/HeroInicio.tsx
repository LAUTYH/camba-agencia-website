"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";

export function HeroInicio() {
  const { copy } = useLanguage();

  return (
    <section
      id="inicio"
      className="camba-hero-mesh relative isolate flex min-h-dvh flex-col overflow-hidden"
    >
      <SiteHeader />

      <div className="relative z-10 mx-auto flex w-full max-w-[78rem] flex-1 flex-col items-center justify-center px-5 pb-16 pt-8 text-center sm:px-8 lg:px-12">
        <h1
          id="inicio-heading"
          tabIndex={-1}
          className="hero-enter-1 max-w-[16ch] text-[clamp(2.35rem,1.4rem+4.1vw,5.15rem)] font-black leading-[1.04] tracking-[-0.035em] text-white text-balance drop-shadow-[0_6px_22px_rgba(68,6,36,0.22)] focus:outline-none sm:max-w-[18ch]"
        >
          {copy.hero.slogan}
        </h1>

        <p className="hero-enter-2 mt-6 max-w-[30ch] text-[clamp(1.125rem,0.95rem+0.8vw,1.625rem)] font-normal leading-[1.35] tracking-[-0.01em] text-white/92 text-balance drop-shadow-[0_2px_12px_rgba(68,6,36,0.2)] sm:mt-7">
          {copy.hero.subtitle}
        </p>
      </div>
    </section>
  );
}
