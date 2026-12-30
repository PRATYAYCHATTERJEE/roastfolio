'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Banana, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useRegister } from '@/components/register'
import { NAV_LINKS } from '@/lib/data'
import { EASE_OUT } from '@/lib/motion'
import { scrollToId, setScrollLock } from '@/lib/scroll'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const { openRegister } = useRegister()

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 24)

      const probe = window.scrollY + window.innerHeight * 0.35
      let current = ''
      for (const link of NAV_LINKS) {
        const section = document.getElementById(link.id)
        if (!section) continue
        const top = section.offsetTop
        if (probe >= top && probe < top + section.offsetHeight) {
          current = link.id
          break
        }
      }
      setActive(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    setScrollLock(true)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      setScrollLock(false)
    }
  }, [open])

  const navigate = (id: string) => {
    if (open) {
      setOpen(false)
      window.setTimeout(() => scrollToId(id), 140)
    } else {
      scrollToId(id)
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
      <div
        className={cn(
          'relative z-50 mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-3 rounded-full border px-3 pl-4 transition-all duration-300 sm:px-5 sm:pl-5',
          scrolled
            ? 'border-border/80 bg-background/85 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl'
            : 'border-white/10 bg-background/45 backdrop-blur-md',
        )}
      >
        <button
          type="button"
          onClick={() => navigate('home')}
          aria-label="RASTFOLIO — back to top"
          className="group flex items-center gap-2.5"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-transform duration-300 group-hover:-rotate-6">
            <Banana className="size-5" aria-hidden="true" />
          </span>
          <span className="font-display text-xl uppercase tracking-wide text-foreground sm:text-2xl">
            Rastfolio
          </span>
        </button>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => navigate(link.id)}
                  aria-current={active === link.id ? 'location' : undefined}
                  className={cn(
                    'relative rounded-full px-3.5 py-2 text-sm font-semibold transition-colors hover:bg-foreground/5',
                    active === link.id ? 'text-primary' : 'text-foreground/70 hover:text-foreground',
                  )}
                >
                  {link.label}
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-primary"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openRegister('RASTFOLIO 2027')}
            className="hidden h-10 items-center gap-1.5 rounded-full bg-primary px-5 text-xs font-extrabold uppercase tracking-[0.12em] text-primary-foreground transition hover:bg-primary/90 sm:inline-flex"
          >
            Register now <ArrowUpRight className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition hover:border-primary hover:text-primary lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-background/80 backdrop-blur-md lg:hidden"
          >
            <motion.nav
              aria-label="Mobile"
              onClick={(event) => event.stopPropagation()}
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className="mx-3 mt-20 max-h-[calc(100svh-6.5rem)] overflow-y-auto rounded-[2rem] border border-border bg-card p-4 shadow-2xl sm:mx-5"
            >
              <ul className="divide-y divide-border/70">
                {NAV_LINKS.map((link, index) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => navigate(link.id)}
                      className="flex w-full items-center justify-between py-3.5 text-left font-display text-2xl uppercase text-foreground transition hover:text-primary"
                    >
                      {link.label}
                      <span className="font-sans text-xs font-bold tracking-widest text-muted-foreground">
                        0{index + 1}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    openRegister('RASTFOLIO 2027')
                  }}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-extrabold uppercase tracking-[0.12em] text-primary-foreground"
                >
                  Register now <ArrowUpRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
