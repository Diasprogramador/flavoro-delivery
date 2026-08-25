/**
 * Ícones do Flavoro.
 *
 * Todos são SVGs inline traçados no mesmo grid 24×24 do design, sempre
 * `aria-hidden` — o rótulo acessível fica no botão que envolve o ícone.
 */

interface IconProps {
  size?: number
  color?: string
  strokeWidth?: number
  className?: string
  style?: React.CSSProperties
}

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none' as const,
  'aria-hidden': true,
  focusable: false as const,
})

export function IconBack({ size = 18, color = '#fff', strokeWidth = 2.2 }: IconProps) {
  return (
    <svg
      {...base(size)}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 5l-7 7 7 7" />
    </svg>
  )
}

export function IconChevron({ size = 20, color = '#fff', strokeWidth = 2.2 }: IconProps) {
  return (
    <svg {...base(size)} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round">
      <path d="M9 5l7 7-7 7" />
    </svg>
  )
}

export function IconSearch({ size = 17, color = '#9A9A9A', strokeWidth = 2 }: IconProps) {
  return (
    <svg {...base(size)} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round">
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.4 15.6 20 20.5" />
    </svg>
  )
}

export function IconSearchEmpty({ size = 34, color = '#FF6B2C' }: IconProps) {
  return (
    <svg {...base(size)} stroke={color} strokeWidth={1.7} strokeLinecap="round">
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.4 15.6 20 20.5M8 13a3.6 3.6 0 0 1 5 0" />
    </svg>
  )
}

export function IconFilter({ size = 19, color = '#fff' }: IconProps) {
  return (
    <svg {...base(size)} stroke={color} strokeWidth={2} strokeLinecap="round">
      <path d="M4 7h11M19 7h1M4 17h4M12 17h8" />
      <circle cx="17" cy="7" r="2.2" />
      <circle cx="10" cy="17" r="2.2" />
    </svg>
  )
}

export function IconHeart({
  size = 18,
  filled = false,
  color = '#fff',
  strokeWidth = 1.8,
}: IconProps & { filled?: boolean }) {
  return (
    <svg
      {...base(size)}
      fill={filled ? '#FF6B2C' : 'none'}
      stroke={filled ? '#FF6B2C' : color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    >
      <path d="M12 20.4S4 15.9 4 10.6A4.6 4.6 0 0 1 12 7.4a4.6 4.6 0 0 1 8 3.2c0 5.3-8 9.8-8 9.8z" />
    </svg>
  )
}

export function IconShare({ size = 18, color = '#fff' }: IconProps) {
  return (
    <svg
      {...base(size)}
      stroke={color}
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 15V4m0 0-3.6 3.6M12 4l3.6 3.6M4.5 13.5V20h15v-6.5" />
    </svg>
  )
}

export function IconPlus({ size = 17, color = '#fff', strokeWidth = 2.6 }: IconProps) {
  return (
    <svg {...base(size)} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

export function IconCheck({ size = 13, color = '#fff', strokeWidth = 3.4 }: IconProps) {
  return (
    <svg
      {...base(size)}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12.5 9.5 18 20 6.5" />
    </svg>
  )
}

export function IconClock({ size = 16, color = '#FF6B2C' }: IconProps) {
  return (
    <svg {...base(size)} stroke={color} strokeWidth={1.8} strokeLinecap="round">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  )
}

export function IconInfo({ size = 14, color = '#9A9A9A' }: IconProps) {
  return (
    <svg {...base(size)} stroke={color} strokeWidth={1.8} strokeLinecap="round">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5.5M12 8h.01" />
    </svg>
  )
}

export function IconPhone({ size = 19, color = '#fff' }: IconProps) {
  return (
    <svg
      {...base(size)}
      stroke={color}
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 3.5h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3A2.5 2.5 0 0 1 18 19.5C11 19 5 13 4.5 6A2.5 2.5 0 0 1 7 3.5z" />
    </svg>
  )
}

export function IconHeadset({ size = 18, color = '#FF6B2C' }: IconProps) {
  return (
    <svg {...base(size)} stroke={color} strokeWidth={1.9} strokeLinecap="round">
      <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
      <path d="M4 14h2.5v5H5.5A1.5 1.5 0 0 1 4 17.5zM20 14h-2.5v5h1A1.5 1.5 0 0 0 20 17.5z" />
    </svg>
  )
}

export function IconBag({ size = 38, color = '#FF6B2C' }: IconProps) {
  return (
    <svg
      {...base(size)}
      stroke={color}
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 8h12l-1.2 12H7.2z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  )
}

export function IconReceipt({ size = 36, color = '#FF6B2C' }: IconProps) {
  return (
    <svg
      {...base(size)}
      stroke={color}
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
      <path d="M9.5 9h5M9.5 13h5" />
    </svg>
  )
}

export function IconCopy({ size = 13, color = '#fff' }: IconProps) {
  return (
    <svg
      {...base(size)}
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M15 6H6a2 2 0 0 0-2 2v9" />
    </svg>
  )
}

export function IconTag({ size = 15, color = '#FF6B2C' }: IconProps) {
  return (
    <svg
      {...base(size)}
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.6 13.6 13.6 20.6a2 2 0 0 1-2.8 0l-7.4-7.4V3.4h9.8l7.4 7.4a2 2 0 0 1 0 2.8Z" />
      <circle cx="7.8" cy="7.8" r="1.3" fill={color} stroke="none" />
    </svg>
  )
}

export function IconX({ size = 14, color = '#9A9A9A', strokeWidth = 2.2 }: IconProps) {
  return (
    <svg
      {...base(size)}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function IconHome({ size = 17, color = '#fff' }: IconProps) {
  return (
    <svg
      {...base(size)}
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 20V9l8-5 8 5v11z" />
      <path d="M10 20v-6h4v6" />
    </svg>
  )
}

/** Ícone genérico desenhado a partir de um único `path` (nav, perfil, etapas). */
export function IconPath({
  d,
  size = 22,
  color = '#9A9A9A',
  fill = 'none',
  strokeWidth = 1.8,
}: IconProps & { d: string; fill?: string }) {
  return (
    <svg
      {...base(size)}
      fill={fill}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  )
}

export function IconSpinner({ size = 17 }: IconProps) {
  return (
    <span
      aria-hidden
      style={{
        width: size,
        height: size,
        borderRadius: '999px',
        border: '2.4px solid rgba(255,255,255,.35)',
        borderTopColor: '#fff',
        display: 'block',
        animation: 'spin .7s linear infinite',
      }}
    />
  )
}
