import type { FC } from 'react'

type LogoVariant = 'full' | 'symbol' | 'compact' | 'splash' | 'header'

type LogoProps = {
  variant?: LogoVariant
  size?: number
  className?: string
}

const gold = '#C9A96E'
const brown = '#4A3728'

const SymbolMark: FC<{ scale: number }> = ({ scale }) => (
  <g transform={`scale(${scale})`}>
    <circle cx="12" cy="12" r="10" stroke={gold} strokeWidth="0.8" fill="none" />
    <path
      d="M7.5 5.5v13"
      stroke={brown}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M7.5 5.5a6.8 6.8 0 0 1 6 0c2.2 1.2 3.5 3.2 3.5 6.5s-1.3 5.3-3.5 6.5a6.8 6.8 0 0 1-6 0"
      stroke={brown}
      strokeWidth="1.8"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M7.5 12.5q-1.8-1.2-1-3.2t3.2-1"
      stroke={gold}
      strokeWidth="1.2"
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="18" cy="6" r="0.4" fill={gold} stroke="none" />
    <line x1="18" y1="4.5" x2="18" y2="7.5" stroke={gold} strokeWidth="0.6" strokeLinecap="round" />
    <line x1="16.5" y1="6" x2="19.5" y2="6" stroke={gold} strokeWidth="0.6" strokeLinecap="round" />
    <line x1="16.8" y1="4.8" x2="19.2" y2="7.2" stroke={gold} strokeWidth="0.6" strokeLinecap="round" />
    <line x1="19.2" y1="4.8" x2="16.8" y2="7.2" stroke={gold} strokeWidth="0.6" strokeLinecap="round" />
  </g>
)

const SymbolBase: FC = () => (
  <SymbolMark scale={1} />
)

const SplashSymbol: FC = () => (
  <g>
    <circle cx="12" cy="12" r="11" stroke={gold} strokeWidth="0.6" fill="none" />
    <circle cx="12" cy="12" r="10.2" stroke={gold} strokeWidth="0.3" fill="none" strokeDasharray="2 3" />
    <path
      d="M7 4.5v15"
      stroke={brown}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M7 4.5a7.5 7.5 0 0 1 6.5 0c2.5 1.3 4 3.5 4 7.5s-1.5 6.2-4 7.5a7.5 7.5 0 0 1-6.5 0"
      stroke={brown}
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M7 13q-2-1.5-1-3.8t3.8-1"
      stroke={gold}
      strokeWidth="1.4"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M17 5.5l.4 1.2 1.1.3-1.1.4-.4 1.2-.4-1.2-1.1-.4 1.1-.3z"
      fill={gold}
      stroke="none"
    />
    <circle cx="17" cy="17" r="0.3" fill={gold} stroke="none" />
    <circle cx="6" cy="17" r="0.25" fill={gold} stroke="none" />
  </g>
)

export const DecusLogo: FC<LogoProps> = ({ variant = 'full', size = 32, className }) => {
  if (variant === 'compact') {
    const s = size
    return (
      <svg
        width={s}
        height={s}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Decus"
      >
        <path
          d="M7.5 5.5v13"
          stroke={brown}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M7.5 5.5a6.8 6.8 0 0 1 6 0c2.2 1.2 3.5 3.2 3.5 6.5s-1.3 5.3-3.5 6.5a6.8 6.8 0 0 1-6 0"
          stroke={brown}
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M7.5 12.5q-1.8-1.2-1-3.2t3.2-1"
          stroke={gold}
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    )
  }

  if (variant === 'symbol') {
    const s = size
    return (
      <svg
        width={s}
        height={s}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Decus"
      >
        <SymbolBase />
      </svg>
    )
  }

  if (variant === 'splash') {
    const s = size
    return (
      <svg
        width={s}
        height={s}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Decus"
      >
        <SplashSymbol />
      </svg>
    )
  }

  if (variant === 'header') {
    const symbolSize = Math.round(size * 0.75)
    const textX = symbolSize + Math.round(size * 0.08)
    const textWidth = Math.round(size * 0.85)
    const totalWidth = textX + textWidth
    return (
      <svg
        width={totalWidth}
        height={size}
        viewBox={`0 0 ${totalWidth} ${size}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Decus"
      >
        <SymbolMark scale={symbolSize / 24} />
        <text
          x={textX}
          y={size * 0.5 + Math.round(size * 0.19)}
          fontFamily="'Playfair Display', Georgia, serif"
          fontSize={Math.round(size * 0.45)}
          fontWeight={700}
          fill={brown}
          letterSpacing="0.08em"
        >
          Decus
        </text>
      </svg>
    )
  }

  const fontSize = Math.round(size * 0.45)
  const symbolSize = Math.round(size * 0.75)
  const totalWidth = symbolSize + Math.round(size * 0.08) + Math.round(fontSize * 3.5)

  return (
    <svg
      width={totalWidth}
      height={size}
      viewBox={`0 0 ${totalWidth} ${size}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Decus"
    >
      <SymbolMark scale={symbolSize / 24} />
      <text
        x={symbolSize + Math.round(size * 0.08)}
        y={size * 0.5 + Math.round(fontSize * 0.35)}
        fontFamily="'Playfair Display', Georgia, serif"
        fontSize={fontSize}
        fontWeight={600}
        fill={brown}
        letterSpacing="0.05em"
      >
        Decus
      </text>
    </svg>
  )
}

export const DecusLogoSymbol: FC<{ size?: number; className?: string }> = ({ size = 24, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Decus"
  >
    <circle cx="12" cy="12" r="10" stroke={gold} strokeWidth="0.8" fill="none" />
    <path d="M7.5 5.5v13" stroke={brown} strokeWidth="1.8" strokeLinecap="round" />
    <path
      d="M7.5 5.5a6.8 6.8 0 0 1 6 0c2.2 1.2 3.5 3.2 3.5 6.5s-1.3 5.3-3.5 6.5a6.8 6.8 0 0 1-6 0"
      stroke={brown}
      strokeWidth="1.8"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M7.5 12.5q-1.8-1.2-1-3.2t3.2-1"
      stroke={gold}
      strokeWidth="1.2"
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="18" cy="6" r="0.4" fill={gold} stroke="none" />
    <line x1="18" y1="4.5" x2="18" y2="7.5" stroke={gold} strokeWidth="0.6" strokeLinecap="round" />
    <line x1="16.5" y1="6" x2="19.5" y2="6" stroke={gold} strokeWidth="0.6" strokeLinecap="round" />
    <line x1="16.8" y1="4.8" x2="19.2" y2="7.2" stroke={gold} strokeWidth="0.6" strokeLinecap="round" />
    <line x1="19.2" y1="4.8" x2="16.8" y2="7.2" stroke={gold} strokeWidth="0.6" strokeLinecap="round" />
  </svg>
)

export default DecusLogo
