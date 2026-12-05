import { company } from '#/config/company'
import { home } from '#/lib/paths'
import { m } from '#/paraglide/messages'

import { Arrow } from '#/components/site/Mark'

/** The `split` hero: words on the left, the brand banner image on the page's split line. */
export function Hero() {
  return (
    <section className="hero hero--split" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text grid hero__grid">
          <div className="hero__text span-6">
            <h1 id="hero-h">{m.hero_title()}</h1>
            <p className="hero__lead">{m.hero_lead()}</p>
            <div className="btn-row">
              <a className="btn btn--primary" href={`mailto:${company.email}`}>
                {m.cta_main()}
                <Arrow />
              </a>
              <a className="btn btn--secondary" href={home('services')}>
                {m.hero_cta_secondary()}
              </a>
            </div>
          </div>
          <div className="hero__media span-6 start-7">
            <img
              src="/hero-banner.jpg"
              alt={m.hero_image_alt()}
              width="1236"
              height="1538"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
