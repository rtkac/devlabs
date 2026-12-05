import { useRouter } from '@tanstack/react-router'
import { useEffect } from 'react'

/**
 * Starts the kit's behaviour (nav sheet, hover and press layer, hero entrance) once React has
 * hydrated, so the kit never mutates markup React has not claimed yet. The scripts live in
 * public/assets and are loaded as plain files. After a client-side navigation the motion layer
 * is refreshed, because the new page brings new markup.
 */
const SCRIPTS = ['system.js', 'motion/motion.js', 'layout/layout.js'] as const

type Motion = { refresh?: () => void }

export function KitRuntime() {
  const router = useRouter()

  useEffect(() => {
    const loaded = SCRIPTS.map(
      (file) => import(/* @vite-ignore */ `/assets/${file}`) as Promise<Motion>,
    )
    const motion = loaded[1]
    return router.subscribe('onResolved', ({ pathChanged }) => {
      if (pathChanged) void motion.then((m) => m.refresh?.())
    })
  }, [router])

  return null
}
