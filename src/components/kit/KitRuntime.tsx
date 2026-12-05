import { useEffect } from 'react'

/**
 * Starts the kit's behaviour (nav sheet, hover and press layer, hero entrance, effects, moments,
 * fragments) once React has hydrated, so the kit never mutates markup React has not claimed yet.
 * The scripts live in public/assets and are loaded as plain files; pages link to each other with
 * plain anchors, so each page load starts them again.
 */
const SCRIPTS = ['system.js', 'motion/motion.js', 'layout/layout.js'] as const

export function KitRuntime() {
  useEffect(() => {
    for (const file of SCRIPTS) {
      void import(/* @vite-ignore */ `/assets/${file}`)
    }
  }, [])
  return null
}
