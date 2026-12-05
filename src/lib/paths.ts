import { localizeHref } from '#/paraglide/runtime'

/** Address of the home page in the active locale, with an optional #section. */
export function home(hash?: string): string {
  const base = localizeHref('/')
  return hash ? `${base}#${hash}` : base
}

export function page(path: '/privacy'): string {
  return localizeHref(path)
}
