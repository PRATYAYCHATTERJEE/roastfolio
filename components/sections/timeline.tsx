'use client'

import { Banana } from 'lucide-react'
import Image from 'next/image'
import { useRef } from 'react'
import { SectionLabel } from '@/components/section-label'
import { Reveal } from '@/components/ui/reveal'
import { TIMELINE } from '@/lib/data'
import { ScrollTrigger, gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

export function Timeline() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLOListElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>('.tl-item', wrapperRef.current ?? undefined)
      if (!items.length) return

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(progressRef.current, { scaleY: 1 })
        items.forEach((item) => item.classList.add('is-active'))
        return
      }

      if (progressRef.current && wrapperRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: wrapperRef.current,
              start: 'top 64%',
              end: 'bottom 78%',
              scrub: 0.5,
            },
          },
        )
      }

      const triggers = items.map((item) =>
        ScrollTrigger.create({
          trigger: item,
          start: 'top 78%',
          once: true,
          onEnter: () => item.classList.add('is-active'),
        }),
      )

      return () => {
        triggers.forEach((trigger) => trigger.kill())
      }
    },
    { scope: wrapperRef },
  )

  return (
    <section
      id="timeline"
      aria-labelledby="timeline-heading"
      className="relative overflow-hidden bg-background py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-[1360px] gap-16 px-5 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <SectionLabel index="03">Timeline</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="timeline-heading"
              className="mt-5 font-display text-[clamp(2.6rem,5.6vw,4.9rem)] uppercase leading-[0.9]"
            >
              The road to <span className="text-primary">chaos.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
              From the first sign-up to the final trophy, here is how the weekend unfolds. Dates and
              times are placeholders until the official schedule drops.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative mt-10 hidden w-fit -rotate-3 lg:block">
              <div className="overflow-hidden rounded-[2rem] border-4 border-foreground/10 bg-primary p-2 shadow-2xl">
                <Image
                  src="/images/minion-smile.webp"
                  alt="Close-up of a smiling two-eyed Minion"
                  width={900}
                  height={915}
                  sizes="260px"
                  className="h-auto w-60 rounded-[1.6rem]"
                />
              </div>
              <span
                className="absolute -right-5 -top-5 flex size-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-xl"
                aria-hidden="true"
              >
                <Banana className="size-7" strokeWidth={1.8} />
              </span>
            </div>
          </Reveal>
        </div>

        <div ref={wrapperRef} className="relative pl-10 sm:pl-14">
          <div
            className="pointer-events-none absolute inset-y-0 left-3.5 w-0.5 -translate-x-1/2 bg-border"
            aria-hidden="true"
          />
          <div
            ref={progressRef}
            className="pointer-events-none absolute inset-y-0 left-3.5 w-0.5 origin-top -translate-x-1/2 scale-y-0 bg-gradient-to-b from-primary via-primary to-accent"
            aria-hidden="true"
          />

          <ol ref={listRef} className="relative space-y-6 sm:space-y-8">
            {TIMELINE.map((item) => (
              <li key={item.title} className="tl-item group relative">
                <span
                  className="tl-node absolute -left-10 top-5 flex size-7 -translate-y-1/2 items-center justify-center rounded-full border-2 border-border bg-background transition-all duration-300 sm:-left-14"
                  aria-hidden="true"
                >
                  <span className="tl-node-dot size-2.5 rounded-full bg-muted-foreground transition-all duration-300" />
                </span>

                {item.image && (
                  <div
                    className="pointer-events-none absolute -top-14 right-2 z-10 hidden w-24 rotate-6 md:block lg:w-28"
                    aria-hidden="true"
                  >
                    <Image
                      src={item.image}
                      alt=""
                      width={800}
                      height={497}
                      sizes="112px"
                      className="h-auto w-full drop-shadow-[0_18px_20px_rgba(0,0,0,0.45)]"
                    />
                  </div>
                )}

                <Reveal delay={0.05}>
                  <div
                    className={cn(
                      'rounded-[1.5rem] border border-border/80 bg-card/70 p-5 transition-colors duration-300 group-hover:border-primary/50 group-hover:bg-card sm:p-6',
                      item.image && 'md:pr-24',
                    )}
                  >
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-primary">
                      {item.time}
                    </p>
                    <h3 className="mt-2 font-display text-2xl uppercase leading-tight sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
