import { getLocale } from '#/paraglide/runtime'

/** Date the legal drafts were last changed; update it when their text changes. */
const LEGAL_UPDATED = '2026-12-05'

export function legalUpdated(): string {
  return new Intl.DateTimeFormat(getLocale(), { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(LEGAL_UPDATED),
  )
}
