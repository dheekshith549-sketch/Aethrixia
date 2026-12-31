interface BrandMarkProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandMark({ className = '', size = 'md' }: BrandMarkProps) {
  const iconSize = size === 'sm' ? 18 : size === 'lg' ? 30 : 22;
  const textSize =
    size === 'sm'
      ? 'text-[16px] tracking-[0.14em]'
      : size === 'lg'
        ? 'text-[26px] tracking-[0.16em]'
        : 'text-[18px] tracking-[0.15em]';

  return (
    <span
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}
    >
      {/* Minimal stylized A emblem */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M14 2.5L25.5 25H20.6L14 11.4L7.4 25H2.5L14 2.5Z"
          fill="#F5F5FA"
        />
        <path d="M10.4 20.5L14 15.2L17.6 20.5L14 22.8L10.4 20.5Z" fill="#815CFF" />
      </svg>
      <span
        className={`font-display font-bold leading-none text-[#F5F5FA] ${textSize}`}
      >
        AETHRIXIA
      </span>
    </span>
  );
}
