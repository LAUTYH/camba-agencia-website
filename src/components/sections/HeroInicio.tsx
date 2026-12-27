import { INICIO_CONTENT } from "@/data/camba";
import { CambaLogo } from "@/components/brand/CambaLogo";
import { SiteHeader } from "@/components/layout/SiteHeader";

export function HeroInicio() {
  return (
    <section
      id="inicio"
      className="camba-hero-dark relative isolate flex min-h-dvh flex-col overflow-hidden"
    >
      {/* Fondo predominantemente negro con halos difuminados en los bordes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="camba-glow camba-glow-yellow" />
        <div className="camba-glow camba-glow-fuchsia" />
        <div className="camba-glow camba-glow-violet" />
        <div className="camba-glow camba-glow-turquoise" />
        <div className="camba-hero-dark-core absolute inset-0" />
      </div>

      <SiteHeader />

      <div className="relative z-10 mx-auto flex w-full max-w-[78rem] flex-1 flex-col items-center justify-center px-5 pb-20 pt-10 text-center sm:px-8 lg:px-12">
        <h1
          id="inicio-heading"
          tabIndex={-1}
          className="hero-enter-1 flex flex-col items-center focus:outline-none"
        >
          <span className="inline-block border border-white/10 bg-black px-5 py-1.5 sm:px-7 sm:py-2">
            <span className="camba-somos-text block text-[clamp(2rem,1.35rem+2.8vw,3.75rem)] font-black leading-[1.02] tracking-[-0.03em]">
              {INICIO_CONTENT.eyebrowWord}
            </span>
          </span>

          <span className="mt-3 block sm:mt-4">
            <CambaLogo
              decorative
              className="mx-auto block h-auto w-[min(88vw,21rem)] text-white sm:w-[30rem] md:w-[38rem] lg:w-[45rem] xl:w-[49rem]"
            />
            <span className="visually-hidden"> Camba</span>
          </span>
        </h1>

        <p className="hero-enter-2 mt-8 max-w-[26ch] text-[clamp(1.25rem,0.98rem+1.15vw,2rem)] font-light leading-[1.35] tracking-[-0.012em] text-white/85 text-balance sm:mt-10 sm:max-w-[34ch] md:max-w-[38ch]">
          {INICIO_CONTENT.subtitle}
        </p>
      </div>
    </section>
  );
}
