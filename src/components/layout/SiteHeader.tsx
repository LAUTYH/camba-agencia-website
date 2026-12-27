"use client";

import { CAMBA_CONTACT } from "@/data/camba";
import { CambaMark } from "@/components/brand/CambaLogo";
import { useContactModal } from "@/components/ui/ContactDialog";

export function SiteHeader() {
  const { openContact } = useContactModal();

  return (
    <header className="relative z-20 w-full">
      <a
        href="#inicio-heading"
        className="visually-hidden fixed left-4 top-4 z-50 border-2 border-black bg-[#fdd740] px-4 py-2.5 text-sm font-extrabold text-black shadow-[4px_4px_0_0_#000000]"
      >
        Saltar al contenido principal
      </a>

      <div className="mx-auto flex w-full max-w-[84rem] items-center justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-6 lg:px-12">
        <a
          href="#inicio"
          aria-label="Camba — Inicio"
          className="inline-flex min-h-11 items-center gap-2.5 border-2 border-black bg-black px-3.5 py-2 text-white shadow-[4px_4px_0_0_rgba(0,0,0,0.3)] transition-colors hover:bg-[#fdd740] hover:text-black"
        >
          <CambaMark decorative className="h-4 w-4 shrink-0" />
          <span className="text-sm font-black tracking-[-0.02em]">Camba</span>
        </a>

        <div className="flex items-center gap-4 sm:gap-5">
          <span className="hidden text-xs font-semibold tracking-[0.04em] text-white/95 md:inline">
            {CAMBA_CONTACT.cityShort}
          </span>

          <button
            type="button"
            onClick={openContact}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center border-2 border-white/40 bg-black/90 px-4 py-2 text-xs font-extrabold tracking-[0.05em] text-white uppercase transition-colors hover:border-black hover:bg-[#fdd740] hover:text-black"
          >
            Contacto
          </button>
        </div>
      </div>
    </header>
  );
}
