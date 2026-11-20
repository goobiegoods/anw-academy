import type { SchoolSigilKey } from "./schools";

/**
 * The six school sigils, drawn as single-weight line marks so they sit
 * comfortably beside Garamond. 48-unit grid.
 */
const SIGILS: Record<SchoolSigilKey, React.ReactNode> = {
  herbal: (
    <>
      <path d="M24 42V14" />
      <path d="M24 30c-8-1-13-7-13-15 8 1 13 7 13 15z" />
      <path d="M24 22c6-1 10-6 10-12-6 1-10 6-10 12z" />
    </>
  ),
  tcm: (
    <>
      <circle cx="24" cy="24" r="17" />
      <path d="M24 7a8.5 8.5 0 0 1 0 17 8.5 8.5 0 0 0 0 17" />
      <circle cx="24" cy="15.5" r="2" />
      <circle cx="24" cy="32.5" r="2" />
    </>
  ),
  homeopathy: (
    <>
      <path d="M19 6h10M21 6v12L12 38a3 3 0 0 0 3 4h18a3 3 0 0 0 3-4L27 18V6" />
      <path d="M15 31h18" />
    </>
  ),
  functional: (
    <>
      <path d="M24 4v40" />
      <path d="M24 12c-6 2-10 6-12 12M24 12c6 2 10 6 12 12M24 26c-5 2-8 6-9 12M24 26c5 2 8 6 9 12" />
      <circle cx="12" cy="24" r="2.5" />
      <circle cx="36" cy="24" r="2.5" />
      <circle cx="15" cy="38" r="2.5" />
      <circle cx="33" cy="38" r="2.5" />
    </>
  ),
  practice: (
    <>
      <path d="M8 42V18L24 6l16 12v24z" />
      <path d="M19 42V28h10v14" />
      <path d="M8 18h32" />
    </>
  ),
  enterprise: (
    <>
      <circle cx="24" cy="24" r="18" />
      <path d="M24 6v6M24 36v6M6 24h6M36 24h6" />
      <path d="M30 18l-4 8-8 4 4-8z" />
    </>
  ),
};

export default function SchoolSigil({
  sigil,
  size = 44,
  color = "currentColor",
  strokeWidth = 1.5,
  className,
}: {
  sigil: SchoolSigilKey;
  size?: number;
  color?: string;
  strokeWidth?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {SIGILS[sigil]}
    </svg>
  );
}
