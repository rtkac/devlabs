import { createFileRoute } from '@tanstack/react-router'

import { Hero } from '#/components/sections/Hero'
import { Services } from '#/components/sections/Services'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <>
      <Hero />
      <Services />
    </>
  )
}
