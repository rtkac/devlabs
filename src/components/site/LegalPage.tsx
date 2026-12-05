import { legalUpdated } from '#/lib/dates'
import { m } from '#/paraglide/messages'

export type LegalSection = { title: string; paras: Array<string>; list?: Array<string> }

/** A legal page as a plain document: the h1 at the top of the first screen, then numbered sections. */
export function LegalPage({
  title,
  lead,
  sections,
}: {
  title: string
  lead: string
  sections: Array<LegalSection>
}) {
  return (
    <section className="section legal" data-enter aria-labelledby="legal-h">
      <div className="wrap">
        <article className="legal__doc">
          <header className="legal__head">
            <h1 id="legal-h">{title}</h1>
            <p className="legal__meta">{m.legal_updated({ date: legalUpdated() })}</p>
            <p className="legal__lead">{lead}</p>
          </header>
          {sections.map((s, i) => (
            <section className="legal__sec" key={s.title}>
              <h2>
                {i + 1}. {s.title}
              </h2>
              {s.paras.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {s.list ? (
                <ul>
                  {s.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </article>
      </div>
    </section>
  )
}
