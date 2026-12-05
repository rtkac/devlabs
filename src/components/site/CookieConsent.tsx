import { Link } from '@tanstack/react-router'
import { useEffect, useState, useSyncExternalStore } from 'react'

import { m } from '#/paraglide/messages'

const KEY = 'devlabs-consent'
export const COOKIE_SETTINGS_EVENT = 'devlabs:cookie-settings'
const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined

/** Loads Google Analytics, and only after the visitor has agreed. Nothing is set before that. */
function loadAnalytics() {
  if (!GA_ID || !/^G-[A-Z0-9]+$/.test(GA_ID) || document.getElementById('ga-loader')) return
  const lib = document.createElement('script')
  lib.id = 'ga-loader'
  lib.async = true
  lib.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  const init = document.createElement('script')
  init.textContent = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');`
  document.head.append(lib, init)
}

/** Deletes the Google Analytics cookies when consent is withdrawn. */
function clearAnalytics() {
  for (const name of document.cookie.split(';').map((c) => c.split('=')[0].trim())) {
    if (name === '_ga' || name.startsWith('_ga_')) {
      document.cookie = `${name}=; Max-Age=0; path=/`
      document.cookie = `${name}=; Max-Age=0; path=/; domain=.${location.hostname.replace(/^www\./, '')}`
    }
  }
}

const CHANGED = 'devlabs:consent-changed'
const subscribe = (cb: () => void) => {
  window.addEventListener(CHANGED, cb)
  return () => window.removeEventListener(CHANGED, cb)
}
const saved = () => localStorage.getItem(KEY) ?? 'unset'

/** The floating consent bar at the bottom: Accept and Decline carry the same weight. */
export function CookieConsent() {
  const choice = useSyncExternalStore(subscribe, saved, () => 'pending')
  const [reopened, setReopened] = useState(false)

  useEffect(() => {
    if (choice === 'granted') loadAnalytics()
  }, [choice])

  useEffect(() => {
    const reopen = () => setReopened(true)
    window.addEventListener(COOKIE_SETTINGS_EVENT, reopen)
    return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, reopen)
  }, [])

  const decide = (value: 'granted' | 'denied') => {
    localStorage.setItem(KEY, value)
    if (value === 'denied') clearAnalytics()
    setReopened(false)
    window.dispatchEvent(new Event(CHANGED))
  }

  if (choice === 'pending' || (choice !== 'unset' && !reopened)) return null
  return (
    <dialog className="cookie" open aria-label={m.cookie_label()}>
      <h2 className="cookie__title">{m.cookie_title()}</h2>
      <p>
        {m.cookie_text()} <Link to="/privacy">{m.cookie_more()}</Link>
      </p>
      <div className="cookie__actions">
        <button type="button" className="btn btn--secondary" onClick={() => decide('denied')}>
          {m.cookie_decline()}
        </button>
        <button type="button" className="btn btn--primary" onClick={() => decide('granted')}>
          {m.cookie_accept()}
        </button>
      </div>
    </dialog>
  )
}
