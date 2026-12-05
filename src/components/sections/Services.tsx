import { checklistFragment } from '#/components/kit/fragments'
import { m } from '#/paraglide/messages'

type Style = React.CSSProperties

function Icon({ id, name, w, h }: { id: string; name: string; w: number; h: number }) {
  return (
    <img
      className="ic"
      src={`/assets/icons/${id}.svg`}
      alt={name}
      width={w}
      height={h}
      loading="lazy"
    />
  )
}

/** Three services over one screen, each with a real picture: browsers, the two app stores, the project questions. */
export function Services() {
  return (
    <section className="section ground-surface" id="services" aria-labelledby="services-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="services-h">
            {m.services_title()} <span className="muted">{m.services_title_muted()}</span>
          </h2>
        </div>
        <div className="grid services-grid">
          <article className="card card--row card--open span-4">
            <h3>{m.service_1_title()}</h3>
            <p>{m.service_1_text()}</p>
            <div className="panel">
              <div className="icon-row">
                <Icon id="chrome" name="Chrome" w={64} h={64} />
                <Icon id="safari" name="Safari" w={64} h={64} />
                <Icon id="firefox" name="Firefox" w={64} h={64} />
              </div>
            </div>
          </article>
          <article className="card card--row card--open span-4">
            <h3>{m.service_2_title()}</h3>
            <p>{m.service_2_text()}</p>
            <div className="panel">
              <div className="icon-row">
                <Icon id="app-store" name="App Store" w={72} h={72} />
                <Icon id="google-play" name="Google Play" w={65} h={72} />
              </div>
            </div>
          </article>
          <article className="card card--row card--open span-4">
            <h3>{m.service_3_title()}</h3>
            <p>{m.service_3_text()}</p>
            <div className="panel">
              <div className="stage">
                <div
                  className="at-rise fit"
                  style={
                    {
                      '--fit-max': '300px',
                      '--ax': 'max(24px, 50% - 150px)',
                      '--ay': '28px',
                      '--ay-sm': '16px',
                    } as Style
                  }
                  dangerouslySetInnerHTML={{ __html: checklistFragment() }}
                />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
