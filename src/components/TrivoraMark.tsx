interface TrivoraMarkProps {
  size?: number;
  className?: string;
  inverted?: boolean;
  decorative?: boolean;
}

/**
 * Signature TRIVORA brand symbol:
 * Three independent geometric facets converging harmoniously around a precision core,
 * representing Shri Nithish, Pavinesh, and Murasoli united under one engineering vision.
 */
export function TrivoraMark({
  size = 24,
  className = '',
  inverted = false,
  decorative = true,
}: TrivoraMarkProps) {
  const primary = inverted ? '#080808' : '#FFFFFF';
  const secondary = inverted ? '#3F3F46' : '#E4E4E7';
  const tertiary = inverted ? '#71717A' : '#A1A1AA';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : 'TRIVORA symbol'}
    >
      {/* Top facet */}
      <path d="M32 8L51 19L43.5 23.3L32 16.6L20.5 23.3L13 19L32 8Z" fill={primary} />
      {/* Left facet */}
      <path d="M11 22.8L18.5 27.1V40.4L30 47V55.6L11 44.6V22.8Z" fill={tertiary} />
      {/* Right facet */}
      <path d="M53 22.8V44.6L34 55.6V47L45.5 40.4V27.1L53 22.8Z" fill={secondary} />
      {/* Unified central hexagonal prism */}
      <polygon points="32,25.5 37.8,28.85 37.8,35.55 32,38.9 26.2,35.55 26.2,28.85" fill={primary} />
    </svg>
  );
}
