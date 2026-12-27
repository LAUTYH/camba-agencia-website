import { CAMBA_MARK_PATH } from "./CambaLogo";

interface CambaDotPatternProps {
  cols?: number;
  rows?: number;
  className?: string;
}

/**
 * Trama editorial de micro-signos que repite el cuarto de círculo del logotipo
 * oficial, observada en SOMOS_CAMBA.pdf (pp. 3, 6, 7, 8, 11, 16, 18 y 21).
 */
export function CambaDotPattern({
  cols = 10,
  rows = 8,
  className,
}: CambaDotPatternProps) {
  const cell = 14;
  const scale = 0.27;
  const width = cols * cell;
  const height = rows * cell;

  const items: Array<{ x: number; y: number }> = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      items.push({ x: c * cell + 3, y: r * cell + 3 });
    }
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {items.map((item) => (
        <path
          key={`${item.x}-${item.y}`}
          d={CAMBA_MARK_PATH}
          fill="currentColor"
          transform={`translate(${item.x} ${item.y}) scale(${scale})`}
        />
      ))}
    </svg>
  );
}
