import { company } from '#/config/company'
import { home, page } from '#/lib/paths'
import { m } from '#/paraglide/messages'

import { COOKIE_SETTINGS_EVENT } from './CookieConsent'
import { Arrow, Logo } from './Mark'

const year = new Date().getFullYear()

/** footer.closing on the dark ground: close-type (h2, a line, the big action), then the company's details. */
export function ClosingFooter() {
  return (
    <footer
      className="footer closing footer--dark ground-inverse"
      id="contact"
      aria-labelledby="close-h"
    >
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">{m.footer_close_title()}</h2>
            <p>{m.footer_close_text()}</p>
          </div>
          <a className="btn btn--primary btn--xl btn--wide" href={`mailto:${company.email}`}>
            {m.cta_main()}
            <Arrow />
          </a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <Logo href={home('top')} />
              <p className="footer__lede">{m.footer_lede()}</p>
            </div>
            <div className="span-2 start-7 footer__col">
              <h3>{m.footer_col_company()}</h3>
              <ul>
                <li>{company.name}</li>
                <li>{company.street}</li>
                <li>
                  {company.zip} {company.city}
                </li>
                <li>{company.country}</li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>{m.footer_col_registration()}</h3>
              <ul>
                <li>
                  {m.company_ico()} {company.ico}
                </li>
                <li>
                  {m.company_dic()} {company.dic}
                </li>
                <li>
                  {m.company_founded()} {company.founded}
                </li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>{m.footer_col_contact()}</h3>
              <ul>
                <li>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </li>
                <li>
                  <a href={`tel:${company.phoneHref}`}>{company.phone}</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span className="legal-line">
              <span>
                &copy; {year} {company.name} {m.footer_rights()}
              </span>
              <a href={page('/privacy')}>{m.footer_privacy()}</a>
              <button
                type="button"
                className="linklike"
                onClick={() => window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT))}
              >
                {m.footer_cookies()}
              </button>
            </span>
            <span>{m.company_registry(company.registry)}</span>
            <div className="socials" />
          </div>
        </div>
      </div>
    </footer>
  )
}
