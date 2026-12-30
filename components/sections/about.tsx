'use client'

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion'
import { Banana, Users, Zap } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { SectionLabel } from '@/components/section-label'
import { Reveal } from '@/components/ui/reveal'
import { STATS } from '@/lib/data'
import { EASE_OUT } from '@/lib/motion'

function StatValue({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const count = useMotionValue(0)
  const [display, setDisplay] = useState(0)

  useMotionValueEvent(count, 'change', (latest) => setDisplay(Math.round(latest)))

  useEffect(() => {
    if (!inView) return
    const controls = animate(count, value, { duration: 1.6, ease: EASE_OUT })
    return () => controls.stop()
  }, [count, inView, value])

  return (
    <span ref={ref} className="block font-display text-5xl leading-none text-primary sm:text-6xl">
      {display}
      {suffix}
    </span>
  )
}

export function About() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-background py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-[1360px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <Reveal>
            <SectionLabel index="01">About RASTFOLIO</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="about-heading"
              className="mt-5 font-display text-[clamp(2.6rem,5.6vw,4.75rem)] uppercase leading-[0.92]"
            >
              A little <span className="text-primary">yellow</span> goes a long way.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              RASTFOLIO is a 36-hour playground for people who refuse to think inside the lines.
              Part hackathon, part festival, part glorious experiment — six tracks, one roof and a
              crew of builders turning absurd ideas into working prototypes.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-foreground/90">
              Bring curiosity. Leave with something weird and working.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-border pt-8">
              {STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse">
                  <dt className="mt-2 text-sm leading-snug text-muted-foreground">{stat.label}</dt>
                  <dd>
                    <StatValue value={stat.value} suffix={stat.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="relative mx-auto w-full max-w-[540px]">
          <div className="relative aspect-[5/6] w-full">
            <div className="absolute inset-x-[4%] bottom-0 top-[8%] overflow-hidden rounded-[3rem] bg-accent">
              <div
                className="pattern-rings absolute inset-0 text-white opacity-20"
                aria-hidden="true"
              />
            </div>

            <div
              className="absolute bottom-[8%] left-1/2 aspect-square w-[78%] -translate-x-1/2 rounded-full bg-primary"
              aria-hidden="true"
            />
            <div
              className="absolute bottom-[5%] left-1/2 aspect-square w-[92%] -translate-x-1/2 rounded-full border border-primary/25"
              aria-hidden="true"
            />

            <motion.div
              className="absolute inset-x-0 bottom-0 z-10 flex justify-center"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.15 }}
            >
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Image
                  src="/images/minion-bob.webp"
                  alt="Bob, a two-eyed Minion in blue overalls, grinning with his mouth open"
                  width={572}
                  height={1000}
                  sizes="(max-width: 1024px) 60vw, 30vw"
                  className="h-auto w-[62%] max-w-[330px] min-w-[220px] drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)]"
                />
              </motion.div>
            </motion.div>

            <motion.div
              className="absolute left-0 top-[11%] z-20 sm:-left-6"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.2 }}
            >
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-2xl"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Zap className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-2xl leading-none">36 HOURS</span>
                  <span className="text-xs text-muted-foreground">Non-stop building</span>
                </span>
              </motion.div>
            </motion.div>

            <motion.div
              className="absolute right-0 top-[36%] z-20 sm:-right-6"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.3 }}
            >
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, 8, 0] }}
                transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-2xl"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Users className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-2xl leading-none">500+</span>
                  <span className="text-xs text-muted-foreground">Builders expected</span>
                </span>
              </motion.div>
            </motion.div>

            <div className="absolute -bottom-3 right-[4%] z-30">
              <motion.div
                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                className="flex size-20 items-center justify-center rounded-full border-2 border-dashed border-primary-foreground/70 bg-primary text-primary-foreground shadow-xl sm:size-24"
                aria-hidden="true"
              >
                <Banana className="size-9" strokeWidth={1.8} />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
