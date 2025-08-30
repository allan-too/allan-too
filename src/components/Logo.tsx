import React from 'react';

interface LogoProps {
  width?: number;
  height?: number;
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ width = 150, height = 35, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 520 120"
    width={width}
    height={height}
    aria-labelledby="title"
    className={className}
  >
    <title id="title">Hirall logo</title>
    {/* icon */}
    <g transform="translate(0,0)">
      <circle cx="60" cy="60" r="56" fill="#330072" />
      <rect x="36" y="20" width="14" height="80" rx="3" fill="#ffffff" />
      <rect x="80" y="20" width="14" height="80" rx="3" fill="#ffffff" />
      <rect x="52" y="46" width="36" height="16" rx="3" fill="#ffffff" />
    </g>
    {/* wordmark */}
    <text
      x="140"
      y="78"
      fontFamily="Poppins, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial"
      fontWeight="600"
      fontSize="56"
      fill="#0F172A"
    >
      Hirall
    </text>
  </svg>
);

export default Logo;