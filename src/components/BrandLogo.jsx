import React from 'react';

/**
 * Unique Geometric Interlocked MR Monogram
 * The M's right leg and R's vertical stem share one central architectural pillar.
 */
export function MonogramLogo({
  variant = 'dark-tile',
  className = 'h-10 w-10',
  alt = 'MR Studio Monogram',
}) {
  const isLightTile = variant === 'light-tile';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role="img"
      aria-label={alt}
    >
      <rect
        width="64"
        height="64"
        rx="14"
        fill={isLightTile ? '#FFFFFF' : '#123C35'}
      />
      <rect
        x="2.5"
        y="2.5"
        width="59"
        height="59"
        rx="11.5"
        stroke="#C59B63"
        strokeOpacity={isLightTile ? '0.45' : '0.35'}
        strokeWidth="1.2"
      />
      {/* M + Shared Central Pillar */}
      <path
        d="M10.5 46V18H16.2L23.8 31.2L31.4 18H37.1V46H31.6V27.6L25.3 38.2H22.3L16 27.6V46H10.5Z"
        fill={isLightTile ? '#123C35' : '#FFFFFF'}
      />
      {/* Integrated R Loop & Leg */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M37.1 18H45.6C50.4 18 53.2 20.7 53.2 25.3C53.2 29 51 31.6 47.3 32.4L53.5 46H47.4L41.7 32.9H37.1V18ZM37.1 22.6V28H45C46.9 28 48 27 48 25.3C48 23.6 46.9 22.6 45 22.6H37.1Z"
        fill="#C59B63"
      />
    </svg>
  );
}

/**
 * Main Horizontal Logo
 * - `variant="light-bg"`: Forest Green wordmark for Warm Ivory / White backgrounds
 * - `variant="dark-bg"`: Pure White wordmark for Forest Green backgrounds
 */
export function HorizontalLogo({ variant = 'light-bg', size = 'md' }) {
  const isDarkBg = variant === 'dark-bg';
  const iconSize = size === 'sm' ? 'h-9 w-9' : 'h-10 w-10';
  const titleSize = size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <MonogramLogo
        variant={isDarkBg ? 'light-tile' : 'dark-tile'}
        className={`${iconSize} shrink-0 shadow-sm`}
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-display ${titleSize} font-extrabold tracking-wide ${
            isDarkBg ? 'text-white' : 'text-forest'
          }`}
        >
          MR STUDIO
        </span>
        <span className="mt-1 flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-4 rounded-full bg-gold" />
          <span
            className={`font-mono text-[10px] font-medium uppercase tracking-[0.16em] ${
              isDarkBg ? 'text-forest-100/85' : 'text-charcoal-muted'
            }`}
          >
            One-Page Web Studio
          </span>
        </span>
      </div>
    </div>
  );
}

/**
 * Square MR Logo
 */
export function SquareLogo({ className = 'h-44 w-44' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 240"
      fill="none"
      className={className}
      role="img"
      aria-label="MR Studio Square Logo"
    >
      <rect width="240" height="240" rx="36" fill="#123C35" />
      <rect
        x="10"
        y="10"
        width="220"
        height="220"
        rx="28"
        stroke="#C59B63"
        strokeOpacity="0.3"
        strokeWidth="2"
      />
      <path
        d="M66 130V64H79.5L97.5 95L115.5 64H129V130H116V86.5L101.2 111.5H93.8L79 86.5V130H66Z"
        fill="#FFFFFF"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M129 64H149.5C160.8 64 167.5 70.4 167.5 81.2C167.5 89.9 162.3 96 153.6 98L168.5 130H154L140.4 99H129V64ZM129 74.8V87.6H147.8C152.3 87.6 155 85.2 155 81.2C155 77.2 152.3 74.8 147.8 74.8H129Z"
        fill="#C59B63"
      />
      <rect x="88" y="148" width="64" height="3" rx="1.5" fill="#C59B63" />
      <text
        x="120"
        y="182"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
        fontSize="24"
        fontWeight="800"
        letterSpacing="3.5"
      >
        MR STUDIO
      </text>
      <text
        x="120"
        y="202"
        textAnchor="middle"
        fill="#D4E6E2"
        fontFamily="DM Sans, system-ui, sans-serif"
        fontSize="9.5"
        fontWeight="500"
        letterSpacing="2.4"
      >
        ONE-PAGE WEBSITES
      </text>
    </svg>
  );
}
