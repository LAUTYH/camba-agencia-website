"use client";

import { INICIO_CONTENT } from "@/data/camba";
import { CambaLogo } from "@/components/brand/CambaLogo";
import { HeroStickerAccents } from "@/components/brand/HeroStickerAccents";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { useContactModal } from "@/components/ui/ContactDialog";

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      <path
        d="M4 10H16M16 10L11 5M16 10L11 15"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function HeroInicio() {
  const { openContact } = useContactModal();

  return (
    <section
      id="inicio"
      className="camba-hero-mesh relative isolate flex min-h-dvh flex-col overflow-x-clip"
    >
      {/* Velo invisible de contraste para asegurar legibilidad AA en todo el texto */}
      <div
        aria-hidden="true"
        className="camba-hero-scrim pointer-events-none absolute inset-0 z-0"
      />

      <SiteHeader />

      <div className="relative z-10 mx-auto flex w-full max-w-[84rem] flex-1 items-center px-5 pb-14 pt-12 sm:px-8 sm:pb-16 sm:pt-14 lg:px-12 lg:py-20">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Columna principal: firma + descriptor + bajada + CTA */}
          <div className="lg:col-span-7">
            <h1
              id="inicio-heading"
              tabIndex={-1}
              className="hero-enter-1 focus:outline-none"
            >
              <span className="inline-block bg-black px-5 py-2 shadow-[6px_6px_0_0_rgba(0,0,0,0.28)] sm:px-7 sm:py-2.5">
                <span className="camba-somos-text block text-[clamp(1.75rem,1.25rem+2.1vw,3.25rem)] font-black leading-[1.05] tracking-[-0.03em]">
                  {INICIO_CONTENT.eyebrowWord}
                </span>
              </span>

              <span className="mt-4 block sm:mt-5">
                <CambaLogo
                  decorative
                  className="block h-auto w-[min(100%,19.5rem)] text-white drop-shadow-[0_10px_28px_rgba(0,0,0,0.22)] sm:w-[25rem] md:w-[27rem] lg:w-[31rem] xl:w-[35rem]"
                />
                <span className="visually-hidden"> Camba</span>
              </span>
            </h1>

            <p className="hero-enter-2 mt-7 max-w-[30ch] text-[clamp(1.125rem,0.98rem+0.42vw,1.3125rem)] font-bold leading-[1.3] tracking-[-0.015em] text-white text-balance sm:mt-8 sm:max-w-[44ch] lg:max-w-none xl:text-[1.25rem]">
              {INICIO_CONTENT.descriptor}
            </p>

            <p className="hero-enter-2 mt-3.5 max-w-[46ch] text-[clamp(1rem,0.94rem+0.25vw,1.125rem)] font-normal leading-[1.6] text-white text-pretty">
              {INICIO_CONTENT.bajada}
            </p>

            <div className="hero-enter-3 mt-8 flex flex-wrap items-center gap-4 sm:mt-10">
              <button
                id="hero-cta-hablemos"
                type="button"
                onClick={openContact}
                className="camba-cta-btn"
              >
                <span>{INICIO_CONTENT.ctaLabel}</span>
                <ArrowRightIcon />
              </button>
            </div>
          </div>

          {/* Columna asimétrica derecha: tramas, disco pleno y stickers pop-editorial */}
          <div className="lg:col-span-5">
            <HeroStickerAccents />
          </div>
        </div>
      </div>
    </section>
  );
}
