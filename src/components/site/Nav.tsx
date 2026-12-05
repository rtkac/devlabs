import { Link, useLocation } from '@tanstack/react-router'

import { company } from '#/config/company'
import { m } from '#/paraglide/messages'
import { getLocale, localizeHref, locales } from '#/paraglide/runtime'

import { Arrow, Logo } from './Mark'

function LangLinks() {
  const pathname = useLocation({ select: (l) => l.pathname })
  const current = getLocale()
  return (
    <>
      {locales.map((locale) => (
        <a
          key={locale}
          className="nav__link"
          href={localizeHref(pathname, { locale })}
          hrefLang={locale}
          lang={locale}
          aria-current={locale === current ? 'page' : undefined}
        >
          {locale.toUpperCase()}
        </a>
      ))}
    </>
  )
}

/** nav-centre: logo on the left line, three words in the middle, language and the main action on the right line. */
export function Nav() {
  const links = [
    { hash: 'services', label: m.nav_services() },
    { hash: 'contact', label: m.nav_contact() },
  ]

  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          {m.skip_to_content()}
        </a>
        <Logo />
        <nav className="nav__links" aria-label={m.nav_label()}>
          {links.map((l) => (
            <div className="nav__item" key={l.hash}>
              <Link
                className="nav__link"
                to="/"
                hash={l.hash}
                activeOptions={{ includeHash: true }}
              >
                {l.label}
              </Link>
            </div>
          ))}
          <div className="nav__item nav__item--lang">
            <LangLinks />
          </div>
        </nav>
        <div className="nav__actions">
          <nav className="nav__lang" aria-label={m.language_label()}>
            <LangLinks />
          </nav>
          <a className="btn btn--primary" href={`mailto:${company.email}`}>
            {m.cta_main()}
            <Arrow />
          </a>
        </div>
        <button
          className="nav__toggle"
          type="button"
          aria-expanded="false"
          aria-label={m.nav_menu()}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path
              d="M2 5h14M2 13h14"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </header>
  )
}
