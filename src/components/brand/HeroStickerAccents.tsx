import { INICIO_CONTENT } from "@/data/camba";
import { CambaDotPattern } from "./CambaDotPattern";

function TripleChevron({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 28 54"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 18L14 7L23 18M5 33L14 22L23 33M5 48L14 37L23 48"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

function MegaphoneSticker({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 132 108"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Sombra sólida editorial */}
      <g transform="translate(5 5)" fill="#000000" opacity="0.9">
        <path d="M22 46L82 20V82L22 60V46Z" />
        <rect x="8" y="43" width="16" height="22" rx="4" />
        <path d="M36 62L46 92H30L20 62H36Z" />
      </g>
      {/* Cuerpo sticker */}
      <path
        d="M22 46L82 20V82L22 60V46Z"
        fill="#fdd740"
        stroke="#000000"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <path
        d="M82 20C93 20 97 34 97 51C97 68 93 82 82 82V20Z"
        fill="#ea2e5a"
        stroke="#000000"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <rect
        x="8"
        y="43"
        width="16"
        height="22"
        rx="4"
        fill="#ffffff"
        stroke="#000000"
        strokeWidth="4.5"
      />
      <path
        d="M36 62L46 92H30L20 62H36Z"
        fill="#82ebe7"
        stroke="#000000"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {/* Rayos de impacto */}
      <path
        d="M107 31L122 22M110 51H127M106 71L121 80"
        stroke="#ffffff"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TargetSticker({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 112 112"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="59" cy="59" r="40" fill="#000000" />
      <circle
        cx="54"
        cy="54"
        r="40"
        fill="#82ebe7"
        stroke="#000000"
        strokeWidth="4.5"
      />
      <circle
        cx="54"
        cy="54"
        r="26"
        fill="#ffffff"
        stroke="#000000"
        strokeWidth="4"
      />
      <circle
        cx="54"
        cy="54"
        r="12"
        fill="#ea2e5a"
        stroke="#000000"
        strokeWidth="4"
      />
      {/* Flecha / dardo */}
      <path
        d="M54 54L92 16"
        stroke="#000000"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M84 12L96 12L96 24L84 24Z"
        fill="#fdd740"
        stroke="#000000"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Composición gráfica pop-editorial asimétrica inspirada en las páginas
 * 5, 7, 8, 13 y 17 de SOMOS_CAMBA.pdf. Decorativa (aria-hidden).
 */
export function HeroStickerAccents() {
  return (
    <>
      {/* Composición principal de escritorio */}
      <div
        aria-hidden="true"
        className="hero-enter-graphic relative hidden min-h-[26rem] w-full select-none lg:flex lg:items-center lg:justify-center xl:min-h-[30rem]"
      >
        {/* Trama de micro-signos (p. 3, 6, 7, 8, 11, 16, 18) */}
        <CambaDotPattern
          cols={9}
          rows={9}
          className="absolute -top-4 right-2 w-40 text-[#fdd740]/90 xl:w-48"
        />

        {/* Disco editorial de color pleno 100% opaco (p. 5 y p. 17) */}
        <div className="relative h-[19.5rem] w-[19.5rem] rounded-full border-2 border-black bg-[#82ebe7] shadow-[10px_10px_0_0_rgba(0,0,0,0.9)] xl:h-[22rem] xl:w-[22rem]">
          {/* Arco interior de contraste */}
          <div className="absolute inset-5 rounded-full border-2 border-dashed border-black/30" />

          {/* Líneas horizontales editoriales visibles arriba y abajo del sello (pp. 5 y 17) */}
          <div className="absolute inset-x-12 top-[23%] flex flex-col gap-2">
            <div className="h-[2px] w-full bg-black/28" />
            <div className="h-[2px] w-2/3 self-end bg-black/20" />
          </div>
          <div className="absolute inset-x-12 bottom-[23%] flex flex-col gap-2">
            <div className="h-[2px] w-2/3 bg-black/20" />
            <div className="h-[2px] w-full bg-black/28" />
          </div>

          {/* Sello editorial en banda negra con enfoque documentado (pp. 5 y 8) */}
          <div className="absolute left-1/2 top-1/2 z-10 w-[108%] -translate-x-1/2 -translate-y-1/2 -rotate-3">
            <div className="border-2 border-black bg-black px-5 py-3 text-center shadow-[7px_7px_0_0_#ea2e5a]">
              <p className="text-[1.4rem] font-black leading-none tracking-[-0.02em] text-[#fdd740] xl:text-[1.65rem]">
                {INICIO_CONTENT.approachEyebrow}
              </p>
              <p className="mt-1.5 text-sm font-bold tracking-[0.06em] text-white uppercase">
                {INICIO_CONTENT.approachDetail}
              </p>
            </div>
          </div>
        </div>

        {/* Sticker megáfono (evoca p. 13 Marketing Offline) */}
        <div className="hero-float-slow absolute -top-2 left-0 z-20 -rotate-12 xl:left-4">
          <MegaphoneSticker className="w-28 drop-shadow-[0_12px_20px_rgba(0,0,0,0.28)] xl:w-32" />
        </div>

        {/* Sticker diana con dardo (evoca p. 7 Visión y p. 17 Mensajes Claves) */}
        <div className="hero-float-reverse absolute bottom-0 right-1 z-20 rotate-6 xl:right-5">
          <TargetSticker className="w-24 drop-shadow-[0_12px_20px_rgba(0,0,0,0.28)] xl:w-28" />
        </div>

        {/* Chevrons triples (pp. 5 y 17) */}
        <TripleChevron className="absolute bottom-14 left-3 w-6 text-[#fdd740] xl:left-6" />
        <TripleChevron className="absolute right-0 top-1/2 w-5 -translate-y-1/2 text-white/90" />

        {/* Trama secundaria separada abajo a la izquierda */}
        <CambaDotPattern
          cols={6}
          rows={3}
          className="absolute -bottom-2 left-16 w-24 text-black/45"
        />
      </div>

      {/* Acento editorial compacto en mobile/tablet (< lg), sin tapar ni competir */}
      <div
        aria-hidden="true"
        className="mt-10 flex items-center justify-between gap-4 border-t border-white/25 pt-6 lg:hidden"
      >
        <div className="inline-flex items-center gap-3">
          <span className="inline-block border-2 border-black bg-black px-3 py-1.5 text-xs font-extrabold tracking-[0.04em] text-[#fdd740] uppercase shadow-[4px_4px_0_0_#82ebe7]">
            {INICIO_CONTENT.approachEyebrow}
          </span>
          <span className="text-xs font-semibold tracking-[0.04em] text-white uppercase">
            {INICIO_CONTENT.approachDetail}
          </span>
        </div>

        <CambaDotPattern cols={5} rows={2} className="w-16 shrink-0 text-[#fdd740]/90" />
      </div>
    </>
  );
}
