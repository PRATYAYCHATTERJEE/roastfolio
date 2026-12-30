'use client'

import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { ArrowDown, Banana, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { HERO_TICKER } from '@/lib/data'
import { gsap, useGSAP } from '@/lib/gsap'
import { EASE_OUT } from '@/lib/motion'
import { scrollToId } from '@/lib/scroll'
import { cn } from '@/lib/utils'

const HERO_LINES = [
  { text: 'The world' },
  { text: 'is better' },
  { text: 'with a little' },
  { text: 'chaos.', highlight: true },
]

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE_OUT } },
}

const lineVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.085 } },
}

const wordVariants: Variants = {
  hidden: { y: '112%' },
  show: { y: '0%', transition: { duration: 0.95, ease: EASE_OUT } },
}

function FloatingBanana({
  className,
  size,
  duration,
  delay,
  rotation,
}: {
  className: string
  size: number
  duration: number
  delay: number
  rotation: number
}) {
  return (
    <motion.div
      className={cn('absolute', className)}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.6, ease: EASE_OUT }}
    >
      <motion.div
        animate={{ y: [0, -14, 0], rotate: [rotation, rotation + 16, rotation] }}
        transition={{ duration, repeat: Infinity, ease: 'easeInOut', delay }}
      >
        <Banana
          style={{ width: size, height: size }}
          strokeWidth={1.8}
          className="drop-shadow-[0_10px_14px_rgba(0,0,0,0.25)]"
          aria-hidden="true"
        />
      </motion.div>
    </motion.div>
  )
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const [started, setStarted] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (window.__introDone || prefersReducedMotion) {
      setStarted(true)
      return
    }
    const onIntroDone = () => setStarted(true)
    window.addEventListener('rastfolio:intro-done', onIntroDone)
    const fallback = window.setTimeout(onIntroDone, 6000)
    return () => {
      window.removeEventListener('rastfolio:intro-done', onIntroDone)
      window.clearTimeout(fallback)
    }
  }, [prefersReducedMotion])

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const media = gsap.matchMedia()
      media.add('(min-width: 1024px)', () => {
        const trigger = {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
        gsap.to('.hero-kevin', { yPercent: 14, ease: 'none', scrollTrigger: trigger })
        gsap.to('.hero-bob', { yPercent: -10, ease: 'none', scrollTrigger: trigger })
        gsap.to('.hero-copy', { y: -36, opacity: 0.35, ease: 'none', scrollTrigger: trigger })
        gsap.to('.hero-bananas', { yPercent: 22, ease: 'none', scrollTrigger: trigger })
      })
      return () => media.revert()
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-background"
    >
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <Image
          src="/images/hero-brick.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,11,13,0.95)_0%,rgba(11,11,13,0.88)_36%,rgba(11,11,13,0.58)_64%,rgba(11,11,13,0.86)_100%)] lg:hidden" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,#0b0b0d_0%,rgba(11,11,13,0.96)_26%,rgba(11,11,13,0.74)_46%,rgba(11,11,13,0.2)_68%,rgba(11,11,13,0.04)_100%)] lg:block" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-background/85 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background/90 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 items-center px-5 pb-10 pt-28 sm:px-8 lg:pb-12 lg:pt-24">
        <div className="grid w-full items-center gap-6 lg:grid-cols-[1.04fr_0.96fr] lg:gap-2">
          <motion.div
            className="hero-copy relative z-20 max-w-2xl"
            variants={containerVariants}
            initial="hidden"
            animate={started ? 'show' : 'hidden'}
          >
            <motion.p
              variants={fadeUpVariants}
              className="inline-flex items-center gap-2.5 rounded-full border border-primary/35 bg-primary/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-primary backdrop-blur-sm"
            >
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              36-hour hackathon · 2027 edition
            </motion.p>

            <motion.h1
              id="hero-heading"
              variants={lineVariants}
              className="mt-6 font-display text-[clamp(2.75rem,7.6vw,6.25rem)] uppercase leading-[0.9] tracking-[-0.01em] text-foreground"
            >
              {HERO_LINES.map((line) => (
                <span key={line.text} className="block overflow-hidden pb-[0.05em]">
                  <motion.span
                    variants={wordVariants}
                    className={cn('block', line.highlight && 'text-primary')}
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
            </motion.h1>

            <motion.p
              variants={fadeUpVariants}
              className="mt-6 max-w-xl text-base leading-relaxed text-foreground/75 sm:text-lg"
            >
              Enter the world of RASTFOLIO — where creativity, imagination and innovation come
              together.
            </motion.p>

            <motion.div
              variants={fadeUpVariants}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <motion.button
                type="button"
                onClick={() => scrollToId('about')}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-extrabold uppercase tracking-[0.12em] text-primary-foreground shadow-[0_18px_45px_-18px_rgba(255,204,0,0.75)] transition-colors hover:bg-primary/90"
              >
                Explore the world
                <ArrowDown
                  className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.button>
              <motion.button
                type="button"
                onClick={() => scrollToId('gallery')}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex h-13 items-center justify-center gap-2 rounded-full border border-foreground/25 bg-foreground/5 px-7 text-sm font-extrabold uppercase tracking-[0.12em] text-foreground backdrop-blur-sm transition-colors hover:border-primary hover:text-primary"
              >
                Meet the minions
                <Sparkles
                  className="size-4 transition-transform duration-300 group-hover:rotate-12"
                  aria-hidden="true"
                />
              </motion.button>
            </motion.div>

            <motion.dl
              variants={fadeUpVariants}
              className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-foreground/10 pt-6"
            >
              {[
                { term: 'When', detail: 'Feb 2027 · TBA' },
                { term: 'Where', detail: 'Venue · TBA' },
                { term: 'Tracks', detail: '06 domains' },
              ].map((fact) => (
                <div key={fact.term}>
                  <dt className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-muted-foreground sm:text-[11px]">
                    {fact.term}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-foreground">{fact.detail}</dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          <div className="relative z-10 mt-1 h-[390px] sm:h-[500px] lg:mt-0 lg:h-[min(76vh,720px)]">
            <div className="hero-bananas pointer-events-none absolute inset-0 z-30" aria-hidden="true">
              <FloatingBanana
                className="left-[1%] top-[8%] text-primary-foreground"
                size={56}
                duration={5.5}
                delay={0.5}
                rotation={-12}
              />
              <FloatingBanana
                className="right-[1%] top-[30%] hidden text-accent sm:block"
                size={44}
                duration={6.5}
                delay={0.7}
                rotation={18}
              />
              <FloatingBanana
                className="bottom-[28%] left-[2%] hidden text-primary-foreground sm:block"
                size={48}
                duration={7}
                delay={0.9}
                rotation={-24}
              />
            </div>

            <div className="hero-kevin absolute bottom-[-1%] left-1/2 z-10 h-[97%] -translate-x-1/2 lg:left-[47%] lg:h-full">
              <motion.div
                className="h-full"
                initial={{ opacity: 0, y: 90, scale: 0.92 }}
                animate={
                  started ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 90, scale: 0.92 }
                }
                transition={{ duration: 1.05, ease: EASE_OUT, delay: 0.25 }}
              >
                <motion.div
                  className="h-full"
                  animate={prefersReducedMotion ? undefined : { y: [0, -10, 0] }}
                  transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Image
                    src="/images/minion-kevin.webp"
                    alt="Kevin, a tall one-eyed Minion in red overalls"
                    width={576}
                    height={1155}
                    priority
                    sizes="(max-width: 1024px) 58vw, 30vw"
                    className="h-full w-auto object-contain drop-shadow-[0_28px_38px_rgba(0,0,0,0.4)]"
                  />
                </motion.div>
              </motion.div>
            </div>

            <div className="hero-bob absolute bottom-[-1%] right-[-6%] z-20 h-[44%] sm:right-[-2%] sm:h-[50%] lg:right-[-1%] lg:h-[48%]">
              <motion.div
                className="h-full"
                initial={{ opacity: 0, x: 60, rotate: 6 }}
                animate={
                  started ? { opacity: 1, x: 0, rotate: 0 } : { opacity: 0, x: 60, rotate: 6 }
                }
                transition={{ duration: 1, ease: EASE_OUT, delay: 0.45 }}
              >
                <motion.div
                  className="h-full"
                  animate={prefersReducedMotion ? undefined : { y: [0, 9, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                >
                  <Image
                    src="/images/minion-bob.webp"
                    alt="Bob, a two-eyed Minion in blue overalls"
                    width={572}
                    height={1000}
                    priority
                    sizes="(max-width: 1024px) 28vw, 16vw"
                    className="h-full w-auto object-contain drop-shadow-[0_26px_32px_rgba(0,0,0,0.4)]"
                  />
                </motion.div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -24 }}
              animate={
                started
                  ? { opacity: 1, scale: 1, rotate: -8 }
                  : { opacity: 0, scale: 0.5, rotate: -24 }
              }
              transition={{ delay: 0.7, type: 'spring', stiffness: 160, damping: 14 }}
              className="absolute right-[4%] top-[1%] z-40 flex size-24 flex-col items-center justify-center rounded-full border-4 border-background bg-accent text-accent-foreground shadow-[0_18px_35px_-12px_rgba(0,0,0,0.6)] sm:right-[8%] sm:top-[3%] sm:size-28"
            >
              <span className="font-display text-2xl leading-none sm:text-3xl">36H</span>
              <span className="mt-0.5 text-[9px] font-extrabold uppercase tracking-[0.18em]">
                of chaos
              </span>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="relative z-20 border-y border-primary-foreground/10 bg-primary text-primary-foreground">
        <div className="marquee py-3">
          <div className="marquee-track items-center gap-8 sm:gap-10">
            {[...HERO_TICKER, ...HERO_TICKER].map((item, index) => (
              <span
                key={`${item}-${index}`}
                aria-hidden={index >= HERO_TICKER.length ? true : undefined}
                className={cn(
                  'flex shrink-0 items-center gap-8 font-display text-base uppercase tracking-wide sm:gap-10 sm:text-lg',
                  index >= HERO_TICKER.length && 'marquee-dup',
                )}
              >
                {item}
                <Banana className="size-4 shrink-0 -rotate-12" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
