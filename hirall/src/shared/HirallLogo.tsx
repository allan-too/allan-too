type LogoProps = {
  variant?: 'icon' | 'full'
  size?: number
}

export default function HirallLogo({ variant = 'full', size = 120 }: LogoProps) {
  const iconOnly = variant === 'icon'
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 520 120"
      width={iconOnly ? size : 520}
      height={iconOnly ? size : 120}
      aria-labelledby="title"
      role="img"
    >
      <title id="title">Hirall logo</title>
      <g transform="translate(0,0)">
        <circle cx="60" cy="60" r="56" fill="#330072" />
        <rect x="36" y="20" width="14" height="80" rx="3" fill="#ffffff" />
        <rect x="80" y="20" width="14" height="80" rx="3" fill="#ffffff" />
        <rect x="52" y="46" width="36" height="16" rx="3" fill="#ffffff" />
      </g>
      {!iconOnly && (
        <text
          x="140"
          y="78"
          style={{ fontFamily: 'Poppins, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial', fontWeight: 600 }}
          fontSize="56"
          fill="#0F172A"
        >
          Hirall
        </text>
      )}
    </svg>
  )
}

