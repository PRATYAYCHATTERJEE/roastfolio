'use client'

import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from 'framer-motion'
import { ArrowRight, Banana } from 'lucide-react'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { EASE_IN_OUT, EASE_OUT } from '@/lib/motion'
import { setScrollLock, signalIntroDone } from '@/lib/scroll'
import { cn } from '@/lib/utils'

const EXIT_SECONDS = 0.85

const PRELOADER_BANANAS = [
  { position: 'left-[6%] top-[18%]', size: 'size-10 sm:size-14', delay: 0.35, duration: 5.5 },
  { position: 'right-[8%] top-[22%]', size: 'size-8 sm:size-12', delay: 0.5, duration: 6.2 },
  { position: 'bottom-[20%] left-[12%]', size: 'size-9 sm:size-12', delay: 0.65, duration: 6.8 },
  { position: 'bottom-[24%] right-[12%]', size: 'size-10 sm:size-14', delay: 0.8, duration: 5.8 },
]

function progressLabel(value: number) {
  if (value < 35) return 'Waking the minions'
  if (value < 70) return 'Packing the bananas'
  if (value < 100) return 'Loading a little chaos'
  return 'Ready to cause chaos'
}

export function Preloader() {
  const [visible, setVisible] = useState(true)
  const [exiting, setExiting] = useState(false)
  const [progress, setProgress] = useState(0)
  const progressValue = useMotionValue(0)
  const progressScale = useTransform(progressValue, [0, 100], [0, 1])
  const skipRef = useRef<HTMLButtonElement>(null)
  const exitStarted = useRef(false)
  const exitTimer = useRef<number | null>(null)
  const prefersReducedMotion = useReducedMotion()

  useMotionValueEvent(progressValue, 'change', (latest) => setProgress(Math.round(latest)))

  const startExit = useCallback(() => {
    if (exitStarted.current) return
    exitStarted.current = true
    setExiting(true)
    signalIntroDone()
    exitTimer.current = window.setTimeout(() => setVisible(false), EXIT_SECONDS * 1000 + 80)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false)
      signalIntroDone()
      return
    }
    if (!window.location.hash) {
      window.history.scrollRestoration = 'manual'
      window.scrollTo(0, 0)
      window.__lenis?.scrollTo(0, { immediate: true })
    }

    skipRef.current?.focus({ preventScroll: true })
    const progressAnimation = animate(progressValue, 100, {
      duration: 1.8,
      ease: [0.65, 0.05, 0.36, 1],
    })
    const autoExit = window.setTimeout(startExit, 2050)
    return () => {
      progressAnimation.stop()
      window.clearTimeout(autoExit)
    }
  }, [prefersReducedMotion, progressValue, startExit])

  useEffect(() => {
    if (!visible) return
    setScrollLock(true)
    return () => setScrollLock(false)
  }, [visible])

  useEffect(
    () => () => {
      if (exitTimer.current) window.clearTimeout(exitTimer.current)
    },
    [],
  )

  if (!visible) return null

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="RASTFOLIO opening sequence"
      className="fixed inset-0 z-[200] overflow-hidden motion-reduce:hidden"
      initial={false}
      animate={exiting ? { clipPath: 'inset(0% 0% 100% 0%)' } : { clipPath: 'inset(0% 0% 0% 0%)' }}
      transition={{ duration: EXIT_SECONDS, ease: EASE_IN_OUT }}
    >
      <motion.div
        className="absolute inset-0 flex flex-col overflow-hidden bg-primary text-primary-foreground"
        initial={false}
        animate={exiting ? { scale: 1.16 } : { scale: 1 }}
        transition={{ duration: EXIT_SECONDS, ease: EASE_IN_OUT }}
      >
        <Image
          src="/images/hero-brick.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40 mix-blend-multiply"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_28%,rgba(120,72,0,0.38)_100%)]"
          aria-hidden="true"
        />

        <div className="relative z-20 flex items-center justify-between gap-4 p-5 sm:p-8">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] sm:text-[11px]">
            A RASTFOLIO original
          </p>
          <button
            ref={skipRef}
            type="button"
            onClick={startExit}
            className="inline-flex items-center gap-2 rounded-full bg-primary-foreground px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-primary transition hover:scale-105 sm:text-[11px]"
          >
            Skip intro <ArrowRight className="size-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4">
          {PRELOADER_BANANAS.map((banana) => (
            <motion.div
              key={banana.position}
              className={cn('absolute hidden sm:block', banana.position)}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: banana.delay, duration: 0.5, ease: EASE_OUT }}
              aria-hidden="true"
            >
              <motion.div
                animate={{ y: [0, -16, 0], rotate: [-14, 8, -14] }}
                transition={{
                  duration: banana.duration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: banana.delay,
                }}
              >
                <Banana className={cn('text-primary-foreground', banana.size)} strokeWidth={1.8} />
              </motion.div>
            </motion.div>
          ))}

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="text-[10px] font-extrabold uppercase tracking-[0.32em] text-primary-foreground/70 sm:text-xs"
          >
            36 hours · 06 tracks · Infinite bananas
          </motion.p>

          <div className="relative mt-2 flex w-full flex-col items-center justify-center sm:mt-4">
            <div className="overflow-hidden pb-1">
              <motion.p
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.05 }}
                className="font-display text-[19vw] uppercase leading-[0.82] tracking-[-0.01em] sm:text-[17vw] lg:text-[15.5vw]"
              >
                Rastfolio
              </motion.p>
            </div>
            <motion.div
              initial={{ y: '46vh', opacity: 0, rotate: -6 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 110, damping: 15, delay: 0.2 }}
              className="relative z-10 -mt-[4.5vw] h-[24vh] max-h-[240px] min-h-[150px] w-auto sm:-mt-[3.5vw] sm:h-[26vh]"
            >
              <Image
                src="/images/minion-bob.webp"
                alt=""
                width={572}
                height={1000}
                priority
                sizes="30vw"
                className="h-full w-auto drop-shadow-[0_24px_30px_rgba(0,0,0,0.35)]"
              />
            </motion.div>
          </div>
        </div>

        <div className="relative z-20 flex items-end justify-between gap-6 p-5 sm:p-8">
          <div className="w-full max-w-xs sm:max-w-sm">
            <div className="mb-2.5 flex items-end justify-between gap-4">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.24em] sm:text-[11px]">
                {progressLabel(progress)}
              </span>
              <span className="font-display text-xl leading-none sm:text-2xl">{progress}%</span>
            </div>
            <div
              role="progressbar"
              aria-label="Intro progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              className="h-1.5 w-full overflow-hidden rounded-full bg-primary-foreground/15"
            >
              <motion.div
                className="h-full w-full origin-left rounded-full bg-primary-foreground"
                style={{ scaleX: progressScale }}
              />
            </div>
          </div>
          <p className="hidden text-right text-[10px] font-extrabold uppercase leading-relaxed tracking-[0.24em] text-primary-foreground/70 sm:block">
            A little chaos
            <br />
            is on its way
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}
