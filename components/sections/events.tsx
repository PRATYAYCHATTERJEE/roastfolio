'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, CalendarDays, MapPin } from 'lucide-react'
import Image from 'next/image'
import { useRegister } from '@/components/register'
import { SectionLabel } from '@/components/section-label'
import { Reveal } from '@/components/ui/reveal'
import { EVENTS, type EventItem } from '@/lib/data'

function EventCard({ event }: { event: EventItem }) {
  const { openRegister } = useRegister()

  if (event.featured) {
    return (
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="group relative flex h-full flex-col overflow-hidden rounded-[2.25rem] border border-border/70 bg-background p-7 text-foreground shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55)] transition-colors duration-300 hover:border-primary/50 sm:p-10"
      >
        <div
          className="pattern-dots pointer-events-none absolute inset-0 text-foreground opacity-[0.07]"
          aria-hidden="true"
        />
        <div className="relative z-10 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-primary px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-primary-foreground">
            Flagship
          </span>
          <span className="rounded-full border border-border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
            {event.kicker}
          </span>
        </div>

        <div className="relative z-10 mt-8 flex flex-1 flex-col gap-6 lg:flex-row lg:items-end">
          <div className="flex flex-1 flex-col lg:self-start">
            <h3 className="max-w-md font-display text-[clamp(2.6rem,4.6vw,4.25rem)] uppercase leading-[0.9]">
              {event.title}
            </h3>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
              {event.description}
            </p>
            <dl className="mt-8 flex flex-col gap-2 text-sm sm:flex-row sm:flex-wrap sm:gap-x-6">
              <div className="flex items-center gap-2">
                <CalendarDays className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <dt className="sr-only">Date</dt>
                <dd className="font-semibold">{event.date}</dd>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <dt className="sr-only">Venue</dt>
                <dd>{event.venue}</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={() => openRegister(event.title)}
              className="mt-6 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-primary px-6 text-sm font-extrabold uppercase tracking-[0.12em] text-primary-foreground transition hover:bg-primary/90"
            >
              Register now
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="relative w-full shrink-0 lg:-mb-4 lg:-mr-4 lg:w-[52%]">
            <div className="transition-transform duration-700 ease-out group-hover:-rotate-2 group-hover:scale-[1.03]">
              <Image
                src={event.image}
                alt={event.imageAlt}
                width={event.imageWidth}
                height={event.imageHeight}
                sizes="(max-width: 1024px) 90vw, 34vw"
                className="h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]"
              />
            </div>
          </div>
        </div>
      </motion.article>
    )
  }

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="group relative flex flex-1 flex-col overflow-hidden rounded-[2.25rem] border border-border/70 bg-background p-7 text-foreground shadow-[0_24px_50px_-28px_rgba(0,0,0,0.5)] transition-colors duration-300 hover:border-primary/50 sm:flex-row sm:items-center sm:gap-6"
    >
      <div className="relative z-10 flex flex-1 flex-col">
        <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary">
          {event.kicker}
        </span>
        <h3 className="mt-3 font-display text-3xl uppercase leading-none sm:text-4xl">
          {event.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{event.description}</p>
        <dl className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-foreground/80">
          <div className="flex items-center gap-1.5">
            <CalendarDays className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
            <dt className="sr-only">Date</dt>
            <dd>{event.date}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
            <dt className="sr-only">Venue</dt>
            <dd>{event.venue}</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={() => openRegister(event.title)}
          className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-extrabold uppercase tracking-[0.12em] text-primary underline-offset-4 transition hover:underline"
        >
          Register
          <ArrowUpRight
            className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="relative mt-6 flex shrink-0 justify-center sm:mt-0 sm:w-[34%]">
        <div className="transition-transform duration-700 ease-out group-hover:-rotate-3 group-hover:scale-105">
          <Image
            src={event.image}
            alt={event.imageAlt}
            width={event.imageWidth}
            height={event.imageHeight}
            sizes="(max-width: 640px) 50vw, 180px"
            className="h-auto max-h-52 w-auto max-w-[220px] object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.35)]"
          />
        </div>
      </div>
    </motion.article>
  )
}

export function Events() {
  const [featured, ...secondary] = EVENTS

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="relative overflow-hidden bg-primary py-24 text-primary-foreground sm:py-32"
    >
      <Image
        src="/images/hero-brick.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-[0.16] mix-blend-multiply"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <SectionLabel index="02">Events</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                id="events-heading"
                className="mt-5 max-w-3xl font-display text-[clamp(2.5rem,6vw,5rem)] uppercase leading-[0.9]"
              >
                Three days. Zero sleep.{' '}
                <span className="text-accent">Total chaos.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:max-w-sm">
            <p className="text-base leading-relaxed text-primary-foreground/80">
              One flagship hackathon and two warm-up rituals. Pick your chaotic good — every event
              is free and open to registered participants.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7" delay={0.05}>
            <EventCard event={featured} />
          </Reveal>
          <div className="flex flex-col gap-5 lg:col-span-5">
            {secondary.map((event, index) => (
              <Reveal key={event.id} delay={0.1 + index * 0.06} className="flex flex-1">
                <EventCard event={event} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
