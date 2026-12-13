/**
 * Dizital Grow "DG" mark with the lime rising arrow (brand-icons/01-source-svg).
 * - "tile": ink rounded tile, white DG, lime arrow. Primary icon, used on light backgrounds.
 * - "light": transparent mark, white DG, lime arrow. Used on dark backgrounds.
 * - "lime": lime rounded tile, ink DG and arrow.
 * Flat artwork only: no shadows, glows or filters.
 */
type Variant = "tile" | "light" | "lime";

const TILE_TRANSFORM = "translate(76.80,185.32) scale(0.88081)";
const MARK_TRANSFORM = "translate(10.24,159.06) scale(1.20796)";

export function BrandMark({
  variant = "tile",
  size = 32,
  className,
}: {
  variant?: Variant;
  size?: number;
  className?: string;
}) {
  const isTile = variant !== "light";
  const bg = variant === "lime" ? "#D5FF40" : "#050505";
  const letters = variant === "lime" ? "#050505" : "#FFFFFF";
  const arrow = variant === "lime" ? "#050505" : "#D5FF40";

  return (
    <svg
      viewBox="0 0 512 512"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {isTile && <rect width="512" height="512" rx="115.2" fill={bg} />}
      <g transform={isTile ? TILE_TRANSFORM : MARK_TRANSFORM}>
        <path d="M22,222 V0 H52 A100,100 0 0 1 52,200 H0" fill="none" strokeWidth="44" stroke={letters} strokeLinejoin="miter" />
        <path d="M304.31,33.09 A100,100 0 1 0 330,100" fill="none" strokeWidth="44" stroke={letters} />
        <path d="M225.6,100 H309 L365.74,-0.32" fill="none" stroke={arrow} strokeWidth="44" strokeLinejoin="miter" strokeMiterlimit="10" />
        <polygon points="400.4,-61.6 406.87,43.16 307.29,-13.16" fill={arrow} />
      </g>
    </svg>
  );
}
