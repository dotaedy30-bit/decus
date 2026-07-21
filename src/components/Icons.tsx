import type { FC } from 'react'

type IconProps = {
  size?: number
  className?: string
  onClick?: () => void
}

const stroke = '#4A3728'

const s = {
  xmlns: 'http://www.w3.org/2000/svg' as const,
  fill: 'none',
  stroke,
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  viewBox: '0 0 24 24',
}

export const IconMenu: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
)

export const IconSearch: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <circle cx="11" cy="11" r="7" />
    <line x1="16.5" y1="16.5" x2="21" y2="21" />
  </svg>
)

export const IconCart: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
)

export const IconHeart: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
)

export const IconHeartFilled: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick} fill={stroke}>
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
)

export const IconProfile: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
  </svg>
)

export const IconHome: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <path d="M3 12l9-9 9 9" />
    <path d="M5 10v10a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1V10" />
  </svg>
)

export const IconGrid: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <circle cx="5" cy="5" r="1.5" />
    <circle cx="12" cy="5" r="1.5" />
    <circle cx="19" cy="5" r="1.5" />
    <circle cx="5" cy="12" r="1.5" />
    <circle cx="12" cy="12" r="1.5" />
    <circle cx="19" cy="12" r="1.5" />
    <circle cx="5" cy="19" r="1.5" />
    <circle cx="12" cy="19" r="1.5" />
    <circle cx="19" cy="19" r="1.5" />
  </svg>
)

export const IconChevronLeft: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <polyline points="15 18 9 12 15 6" />
  </svg>
)

export const IconChevronRight: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <polyline points="9 18 15 12 9 6" />
  </svg>
)

export const IconChevronDown: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <polyline points="6 9 12 15 18 9" />
  </svg>
)

export const IconPlus: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
)

export const IconMinus: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
)

export const IconTrash: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
)

export const IconClose: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

export const IconX: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

export const IconStar: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
)

export const IconStarFilled: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick} fill={stroke}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
)

export const IconMapPin: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

export const IconPackage: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <path d="M16.5 9.4l-9-5.19" />
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
)

export const IconHeadset: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <path d="M21 18v-6a9 9 0 0 0-18 0v6" />
    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z" />
    <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
  </svg>
)

export const IconSettings: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
)

export const IconLogout: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
)

export const IconPix: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12h8" />
    <path d="M12 8v8" />
    <path d="M9.5 9.5l5 5" />
    <path d="M14.5 9.5l-5 5" />
  </svg>
)

export const IconCreditCard: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
    <line x1="1" y1="10" x2="23" y2="10" />
    <line x1="5" y1="14" x2="9" y2="14" />
    <line x1="12" y1="14" x2="16" y2="14" />
  </svg>
)

export const IconTruck: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <rect x="1" y="3" width="15" height="13" rx="1" />
    <rect x="12" y="6" width="7" height="10" rx="1" />
    <path d="M19 10h2l2 3v3h-4" />
    <circle cx="6.5" cy="18.5" r="2.5" />
    <circle cx="17.5" cy="18.5" r="2.5" />
    <line x1="9" y1="18" x2="15" y2="18" />
  </svg>
)

export const IconStore: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <path d="M3 9l1-5h16l1 5" />
    <path d="M3 9v10a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V9" />
    <path d="M6 9a3 3 0 0 0 6 0" />
    <path d="M12 9a3 3 0 0 0 6 0" />
    <line x1="8" y1="16" x2="8" y2="20" />
    <line x1="16" y1="16" x2="16" y2="20" />
  </svg>
)

export const IconCopy: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
)

export const IconCheck: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

export const IconAlertCircle: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
)

export const IconBell: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
)

export const IconCoupon: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <rect x="2" y="6" width="20" height="12" rx="1" />
    <circle cx="12" cy="12" r="2.5" />
    <line x1="6" y1="9" x2="6" y2="15" />
    <line x1="18" y1="9" x2="18" y2="15" />
  </svg>
)

export const IconPlusCircle: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="16" />
    <line x1="8" y1="12" x2="16" y2="12" />
  </svg>
)

export const IconMinusCircle: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <circle cx="12" cy="12" r="10" />
    <line x1="8" y1="12" x2="16" y2="12" />
  </svg>
)

export const IconTrash2: FC<IconProps> = ({ size = 24, className, onClick }) => (
  <svg {...s} width={size} height={size} className={className} onClick={onClick}>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M4 6V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2" />
    <path d="M10 6V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2" />
    <path d="M14 6V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2" />
    <path d="M9 11v6" />
    <path d="M13 11v6" />
    <path d="M17 11v6" />
  </svg>
)
