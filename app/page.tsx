import { Preloader } from '@/components/preloader'
import { Providers } from '@/components/providers'
import { About } from '@/components/sections/about'
import { Events } from '@/components/sections/events'
import { Faq } from '@/components/sections/faq'
import { Gallery } from '@/components/sections/gallery'
import { Hero } from '@/components/sections/hero'
import { SiteFooter } from '@/components/sections/site-footer'
import { Sponsors } from '@/components/sections/sponsors'
import { Team } from '@/components/sections/team'
import { Timeline } from '@/components/sections/timeline'
import { Tracks } from '@/components/sections/tracks'
import { SiteHeader } from '@/components/site-header'

export default function Page() {
  return (
    <Providers>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-primary focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Preloader />
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Events />
        <Timeline />
        <Tracks />
        <Gallery />
        <Team />
        <Sponsors />
        <Faq />
      </main>
      <SiteFooter />
    </Providers>
  )
}
