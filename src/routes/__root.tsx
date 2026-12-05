import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

import { KitRuntime } from '#/components/kit/KitRuntime'
import { ClosingFooter } from '#/components/site/ClosingFooter'
import { CookieConsent } from '#/components/site/CookieConsent'
import { Nav } from '#/components/site/Nav'
import { company } from '#/config/company'
import { m } from '#/paraglide/messages'
import { getLocale } from '#/paraglide/runtime'

import appCss from '../styles.css?url'

/** The brand palette and pairing (start.mjs brand, DevLabs blue), kept as printed, after the kit's stylesheets. */
const brandTokens = `:root {
  --p-bg: #ffffff; --p-surface: #f2f5fb; --p-ink: #0e1630; --p-muted: #47516a;
  --p-accent: #1f55e6; --p-accent-ink: #ffffff; --p-action: #1f55e6; --p-action-ink: #ffffff;
  --p-inv-bg: #0e1630; --p-inv-surface: #1b243d; --p-inv-ink: #ffffff; --p-inv-muted: #999eab;
  --p-inv-accent: #ffffff; --p-inv-accent-ink: #0e1630; --p-inv-action: #ffffff; --p-inv-action-ink: #0e1630;
  --font-display: "Urbanist", system-ui, sans-serif;
  --font-text: "Urbanist", system-ui, sans-serif;
  --font-mono: "DM Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 500;
  --display-tracking: -0.03em;
  --display-tracking-xl: -0.04em;
}`

const kitStyles = [
  '/assets/system.css',
  '/assets/ui/cards.css',
  '/assets/motion/motion.css',
  '/assets/backgrounds/backgrounds.css',
  '/assets/layout/layout.css',
  '/assets/ui/base.css',
  '/assets/ui/checklist/fragment.css',
]

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
      { title: m.meta_title() },
      { name: 'description', content: m.meta_description() },
      { name: 'theme-color', content: '#ffffff' },
      { name: 'page-type', content: 'software' },
      { name: 'site-kind', content: 'software' },
      { property: 'og:title', content: m.meta_title() },
      { property: 'og:description', content: m.meta_description() },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: '/share.jpg' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      // the canonical link waits for the real domain
      ...kitStyles.map((href) => ({ rel: 'stylesheet', href })),
      { rel: 'stylesheet', href: appCss },
    ],
    styles: [{ children: brandTokens }],
    scripts: [
      {
        children:
          "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)",
      },
      { src: '/assets/backgrounds/backgrounds.js' },
    ],
  }),
  notFoundComponent: NotFound,
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={getLocale()}
      data-type="software"
      data-radius="sharp"
      data-ground="sky"
      data-buttons="solid"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <HeadContent />
      </head>
      <body>
        <Nav />
        <main id="top">{children}</main>
        <ClosingFooter />
        <nav className="actionbar" aria-label={m.nav_actions()}>
          <a className="btn btn--primary" href={`mailto:${company.email}`}>
            {m.cta_main()}
          </a>
        </nav>
        <CookieConsent />
        <KitRuntime />
        <Scripts />
      </body>
    </html>
  )
}

function NotFound() {
  return (
    <section className="section" aria-labelledby="nf-h">
      <div className="wrap">
        <h1 id="nf-h" className="t-h2">
          {m.notfound_title()}
        </h1>
        <p className="t-lead">{m.notfound_text()}</p>
      </div>
    </section>
  )
}
