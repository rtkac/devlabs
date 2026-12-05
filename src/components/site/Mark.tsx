import { Link } from '@tanstack/react-router'

import { company } from '#/config/company'
import { m } from '#/paraglide/messages'

/**
 * The DevLabs logo: a blue square holding a white "D" cut open at its right, like the angle bracket
 * of code, and the name in the display face. Drawn for this company, a plain geometric mark.
 */
export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" fill="#1f55e6" />
      <path
        fill="#ffffff"
        fillRule="evenodd"
        d="M8 7h7.5c5.2 0 9 3.8 9 9s-3.8 9-9 9H8V7zm4.2 4v10h3.3c2.7 0 4.8-2 4.8-5s-2.1-5-4.8-5h-3.3z"
      />
      <rect x="21.5" y="13.2" width="3" height="5.6" fill="#1f55e6" />
    </svg>
  )
}

export function Logo() {
  return (
    <Link className="nav__logo" to="/" hash="top" aria-label={m.logo_label()}>
      <LogoMark />
      {company.brand}
    </Link>
  )
}

export function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  )
}
