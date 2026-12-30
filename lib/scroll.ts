import type Lenis from 'lenis'

declare global {
  interface Window {
    __lenis?: Lenis
    __introDone?: boolean
  }
}

let scrollLocks = 0

export function scrollToId(id: string) {
  if (typeof window === 'undefined') return
  const target = document.getElementById(id)
  if (!target) return

  if (window.__lenis) {
    window.__lenis.scrollTo(target, { offset: -88, duration: 1.25 })
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  window.history.replaceState(null, '', `#${id}`)
}

export function setScrollLock(locked: boolean) {
  if (typeof document === 'undefined') return
  scrollLocks = Math.max(0, scrollLocks + (locked ? 1 : -1))
  const isLocked = scrollLocks > 0
  document.documentElement.classList.toggle('scroll-locked', isLocked)
  if (isLocked) window.__lenis?.stop()
  else window.__lenis?.start()
}

export function signalIntroDone() {
  if (typeof window === 'undefined') return
  window.__introDone = true
  window.dispatchEvent(new Event('rastfolio:intro-done'))
}
