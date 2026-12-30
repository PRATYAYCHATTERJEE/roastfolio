'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { SectionLabel } from '@/components/section-label'
import { Reveal } from '@/components/ui/reveal'
import { GALLERY, type GalleryItem, type GalleryTone } from '@/lib/data'
import { EASE_OUT } from '@/lib/motion'
import { setScrollLock } from '@/lib/scroll'
import { cn } from '@/lib/utils'

const TONE_CLASS: Record<GalleryTone, string> = {
  dark: 'bg-card',
  yellow: 'bg-primary',
  blue: 'bg-accent',
  paper: 'bg-foreground',
}

function Lightbox({
  items,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  items: GalleryItem[]
  index: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const item = items[index]

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true })
    setScrollLock(true)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onNext()
      if (event.key === 'ArrowLeft') onPrev()

      if (event.key === 'Tab' && overlayRef.current) {
        const focusable = overlayRef.current.querySelectorAll<HTMLElement>('button')
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      setScrollLock(false)
    }
  }, [onClose, onNext, onPrev])

  return (
    <motion.div
      ref={overlayRef}
      className="fixed inset-0 z-[150] flex items-center justify-center bg-background/95 p-4 backdrop-blur-xl sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Image preview: ${item.caption}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          onClose()
        }}
        aria-label="Close image preview"
        className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition hover:border-primary hover:bg-primary hover:text-primary-foreground sm:right-8 sm:top-8"
      >
        <X className="size-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          onPrev()
        }}
        aria-label="Previous image"
        className="absolute left-2 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/90 text-foreground transition hover:border-primary hover:text-primary sm:left-6"
      >
        <ChevronLeft className="size-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          onNext()
        }}
        aria-label="Next image"
        className="absolute right-2 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/90 text-foreground transition hover:border-primary hover:text-primary sm:right-6"
      >
        <ChevronRight className="size-5" aria-hidden="true" />
      </button>

      <div
        className="flex max-h-full w-full max-w-5xl flex-col items-center"
        onClick={(event) => event.stopPropagation()}
      >
        <motion.div
          key={item.src}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
          className={cn(
            'flex max-h-[74vh] max-w-full items-center justify-center overflow-hidden rounded-2xl border border-border',
            TONE_CLASS[item.tone],
          )}
        >
          <Image
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            sizes="92vw"
            priority
            className="h-auto max-h-[74vh] w-auto max-w-full object-contain"
          />
        </motion.div>
        <div className="mt-4 flex w-full items-center justify-between gap-4">
          <p className="font-display text-xl uppercase text-foreground sm:text-2xl">
            {item.caption}
          </p>
          <p className="shrink-0 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
            {index + 1} / {items.length}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const lastTriggerRef = useRef<HTMLElement | null>(null)

  const closeLightbox = useCallback(() => {
    setActiveIndex(null)
    lastTriggerRef.current?.focus({ preventScroll: true })
  }, [])
  const showPrev = useCallback(
    () =>
      setActiveIndex((current) =>
        current === null ? current : (current - 1 + GALLERY.length) % GALLERY.length,
      ),
    [],
  )
  const showNext = useCallback(
    () => setActiveIndex((current) => (current === null ? current : (current + 1) % GALLERY.length)),
    [],
  )

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative overflow-hidden bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <SectionLabel index="05">Gallery</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                id="gallery-heading"
                className="mt-5 font-display text-[clamp(2.6rem,6vw,5rem)] uppercase leading-[0.9]"
              >
                The energy, <span className="text-primary">captured.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
              Stills from the universe that inspired RASTFOLIO. Tap any frame to explore it
              full-screen.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 columns-2 gap-3 sm:gap-4 lg:columns-3">
          {GALLERY.map((item, index) => (
            <Reveal
              key={item.src}
              delay={(index % 3) * 0.06}
              className="mb-3 break-inside-avoid sm:mb-4"
            >
              <button
                type="button"
                onClick={(event) => {
                  lastTriggerRef.current = event.currentTarget
                  setActiveIndex(index)
                }}
                aria-label={`Open image: ${item.caption}`}
                className={cn(
                  'group relative block w-full overflow-hidden rounded-2xl border border-border/60 text-left sm:rounded-[1.5rem]',
                  TONE_CLASS[item.tone],
                )}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <span
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/15 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 hidden translate-y-3 items-end justify-between gap-2 p-4 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:flex">
                  <span className="font-display text-lg uppercase leading-none text-foreground">
                    {item.caption}
                  </span>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Maximize2 className="size-4" aria-hidden="true" />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-center text-xs leading-relaxed text-muted-foreground/80">
          Stills and characters from Illumination&apos;s Minions &amp; Monsters, used to illustrate
          the RASTFOLIO universe.
        </p>
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <Lightbox
            items={GALLERY}
            index={activeIndex}
            onClose={closeLightbox}
            onPrev={showPrev}
            onNext={showNext}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
