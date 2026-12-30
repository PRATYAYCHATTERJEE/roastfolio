'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { SectionLabel } from '@/components/section-label'
import { Reveal } from '@/components/ui/reveal'
import { TRACKS, type TrackPattern, type TrackTheme } from '@/lib/data'
import { EASE_OUT } from '@/lib/motion'
import { cn } from '@/lib/utils'

const THEME: Record<
  TrackTheme,
  {
    card: string
    kicker: string
    body: string
    iconWrap: string
    chip: string
    pattern: string
  }
> = {
  yellow: {
    card: 'border-transparent bg-primary text-primary-foreground',
    kicker: 'text-primary-foreground/70',
    body: 'text-primary-foreground/80',
    iconWrap: 'bg-primary-foreground text-primary',
    chip: 'border-primary-foreground/25 text-primary-foreground/80',
    pattern: 'text-primary-foreground',
  },
  blue: {
    card: 'border-transparent bg-accent text-accent-foreground',
    kicker: 'text-white/75',
    body: 'text-white/85',
    iconWrap: 'bg-white text-accent',
    chip: 'border-white/30 text-white/85',
    pattern: 'text-white',
  },
  dark: {
    card: 'border-border bg-card text-card-foreground',
    kicker: 'text-primary',
    body: 'text-muted-foreground',
    iconWrap: 'bg-primary text-primary-foreground',
    chip: 'border-border text-foreground/80',
    pattern: 'text-foreground',
  },
  paper: {
    card: 'border-transparent bg-foreground text-background',
    kicker: 'text-background/70',
    body: 'text-background/80',
    iconWrap: 'bg-background text-foreground',
    chip: 'border-background/25 text-background/80',
    pattern: 'text-background',
  },
  banner: {
    card: 'border-border bg-card text-card-foreground',
    kicker: 'text-primary',
    body: 'text-muted-foreground',
    iconWrap: 'bg-primary text-primary-foreground',
    chip: 'border-border text-foreground/80',
    pattern: 'text-primary',
  },
}

const PATTERN_CLASS: Record<TrackPattern, string> = {
  dots: 'pattern-dots',
  grid: 'pattern-grid',
  rings: 'pattern-rings',
  diagonal: 'pattern-diagonal',
}

export function Tracks() {
  return (
    <section
      id="tracks"
      aria-labelledby="tracks-heading"
      className="relative overflow-hidden bg-surface py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <SectionLabel index="04">Tracks</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                id="tracks-heading"
                className="mt-5 font-display text-[clamp(2.6rem,6vw,5rem)] uppercase leading-[0.9]"
              >
                Choose your <span className="text-primary">chaos.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
              Six domains, one weekend. Pick the problem space that keeps you up at night — or
              invent a seventh.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {TRACKS.map((track, index) => {
            const Icon = track.icon
            const theme = THEME[track.theme]
            const isBanner = track.id === 'open'

            return (
              <motion.article
                key={track.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.65, ease: EASE_OUT, delay: (index % 3) * 0.06 }}
                whileHover={{
                  y: -6,
                  transition: { type: 'spring', stiffness: 300, damping: 24 },
                }}
                className={cn(
                  'group relative isolate flex flex-col overflow-hidden rounded-[2rem] border p-7 transition-shadow duration-300 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)] sm:p-8',
                  theme.card,
                  track.layout,
                )}
              >
                <div
                  className={cn(
                    'pointer-events-none absolute inset-0 opacity-[0.09]',
                    PATTERN_CLASS[track.pattern],
                    theme.pattern,
                  )}
                  aria-hidden="true"
                />
                <Icon
                  className={cn(
                    'pointer-events-none absolute -bottom-10 -right-8 size-56 opacity-[0.08] transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110',
                    theme.pattern,
                  )}
                  strokeWidth={1}
                  aria-hidden="true"
                />

                {isBanner && (
                  <Image
                    src="/images/minion-eye.webp"
                    alt=""
                    width={800}
                    height={621}
                    sizes="280px"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-6 right-4 hidden w-64 opacity-90 drop-shadow-2xl lg:block"
                  />
                )}

                <div className="relative z-10 flex items-center justify-between gap-4">
                  <span
                    className={cn(
                      'text-[11px] font-extrabold uppercase tracking-[0.24em]',
                      theme.kicker,
                    )}
                  >
                    Track {track.index}
                  </span>
                  <span
                    className={cn(
                      'flex size-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110',
                      theme.iconWrap,
                    )}
                  >
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                </div>

                <div
                  className={cn(
                    'relative z-10 flex flex-1 flex-col',
                    isBanner ? 'mt-6 max-w-2xl lg:mt-8 lg:max-w-[58%]' : 'mt-14',
                  )}
                >
                  <h3 className="font-display text-[clamp(2.25rem,3.3vw,3.3rem)] uppercase leading-[0.92]">
                    {track.title}
                  </h3>
                  <p className={cn('mt-4 max-w-md text-base leading-relaxed', theme.body)}>
                    {track.description}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {track.focus.map((item) => (
                      <li
                        key={item}
                        className={cn(
                          'rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em]',
                          theme.chip,
                        )}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
