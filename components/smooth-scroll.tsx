'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '@/lib/gsap'

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    window.__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }
    lenis.start()
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    // If a lock was requested before Lenis existed (e.g. by the preloader), honour it.
    if (document.documentElement.classList.contains('scroll-locked')) {
      lenis.stop()
    }

    return () => {
      gsap.ticker.remove(tick)
      delete window.__lenis
      lenis.destroy()
    }
  }, [])

  return null
}
