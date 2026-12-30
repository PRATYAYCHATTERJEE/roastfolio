'use client'

import { ArrowUp, ArrowUpRight, Banana, Mail, MapPin, Phone } from 'lucide-react'
import Image from 'next/image'
import { useRegister } from '@/components/register'
import { NAV_LINKS, SITE, SOCIALS } from '@/lib/data'
import { scrollToId } from '@/lib/scroll'

const EXPLORE_LINKS = [
  { label: 'Events', id: 'events' },
  { label: 'Timeline', id: 'timeline' },
  { label: 'Tracks', id: 'tracks' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'FAQ', id: 'faq' },
]

export function SiteFooter() {
  const { openRegister } = useRegister()

  return (
    <footer className="relative overflow-hidden border-t border-border bg-background pt-20 sm:pt-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-primary text-primary-foreground">
          <Image
            src="/images/hero-brick.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-25 mix-blend-multiply"
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-col gap-8 p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between xl:pr-56">
            <div className="max-w-2xl">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-primary-foreground/70">
                Registrations opening soon
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.4rem,5.4vw,4.6rem)] uppercase leading-[0.9]">
                Ready to cause a little chaos?
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-primary-foreground/80">
                Grab your team, pick a track and bring the weirdest idea you have. We will bring
                the bananas.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <button
                type="button"
                onClick={() => openRegister('RASTFOLIO 2027')}
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-primary-foreground px-7 text-sm font-extrabold uppercase tracking-[0.12em] text-primary transition hover:bg-background hover:text-primary"
              >
                Register now <ArrowUpRight className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToId('events')}
                className="inline-flex h-13 items-center justify-center rounded-full border border-primary-foreground/30 px-7 text-sm font-extrabold uppercase tracking-[0.12em] text-primary-foreground transition hover:border-primary-foreground hover:bg-primary-foreground/10"
              >
                View events
              </button>
            </div>
          </div>
          <Image
            src="/images/minion-bob.webp"
            alt=""
            width={572}
            height={1000}
            sizes="160px"
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 right-8 hidden h-64 w-auto rotate-3 drop-shadow-2xl xl:block"
          />
        </div>

        <div className="mt-16 grid gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1.1fr]">
          <div>
            <button
              type="button"
              onClick={() => scrollToId('home')}
              aria-label="RASTFOLIO — back to top"
              className="group flex items-center gap-2.5"
            >
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-transform duration-300 group-hover:-rotate-6">
                <Banana className="size-5" aria-hidden="true" />
              </span>
              <span className="font-display text-2xl uppercase tracking-wide text-foreground">
                Rastfolio
              </span>
            </button>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              A 36-hour hackathon and innovation festival where creativity, imagination and a little
              yellow chaos collide.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-foreground/75 transition hover:border-primary hover:text-primary"
                  >
                    {social.label}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-foreground/50">
              Navigate
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToId(link.id)}
                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-foreground/50">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToId(link.id)}
                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => openRegister('RASTFOLIO 2027')}
                  className="text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                >
                  Register now
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-foreground/50">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="break-all font-medium text-foreground transition-colors hover:text-primary"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <a
                  href={`tel:${SITE.phone.replace(/\s+/g, '')}`}
                  className="font-medium text-foreground transition-colors hover:text-primary"
                >
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{SITE.location}</span>
              </li>
            </ul>
            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-muted-foreground/70">
              {SITE.edition}
            </p>
          </div>
        </div>
      </div>

      <div className="relative select-none overflow-hidden border-t border-border pb-2 pt-8" aria-hidden="true">
        <p className="text-center font-display text-[clamp(4rem,17vw,15rem)] uppercase leading-[0.82] tracking-[-0.02em] text-foreground/[0.07]">
          Rastfolio
        </p>
      </div>

      <div className="relative border-t border-border py-6">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/images/minion-smile.webp"
              alt=""
              width={900}
              height={915}
              sizes="40px"
              aria-hidden="true"
              className="size-10 shrink-0 rounded-full border-2 border-primary object-cover"
            />
            <p className="text-xs leading-relaxed text-muted-foreground">
              © 2027 RASTFOLIO. Built with chaos, caffeine and a lot of bananas.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <p className="max-w-xs text-[10px] leading-relaxed text-muted-foreground/70">
              Minion characters and film stills © Universal Pictures &amp; Illumination. Used for
              illustrative purposes; confirm licensing before launch.
            </p>
            <button
              type="button"
              onClick={() => scrollToId('home')}
              aria-label="Back to top"
              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              <ArrowUp className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
