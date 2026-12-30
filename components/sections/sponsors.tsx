import {
  ArrowUpRight,
  Banana,
  Blocks,
  Code2,
  Cpu,
  Globe,
  Layers,
  Rocket,
  Sparkles,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { SectionLabel } from '@/components/section-label'
import { Reveal } from '@/components/ui/reveal'
import {
  COMMUNITY_PARTNERS,
  SITE,
  SPONSOR_TIERS,
  type SponsorIcon,
} from '@/lib/data'
import { cn } from '@/lib/utils'

const SPONSOR_ICONS: Record<SponsorIcon, LucideIcon> = {
  banana: Banana,
  code: Code2,
  sparkles: Sparkles,
}

const PARTNER_ICONS: LucideIcon[] = [Banana, Sparkles, Globe, Cpu, Blocks, Zap, Rocket, Layers]

const [titleTier, poweredTier] = SPONSOR_TIERS

export function Sponsors() {
  const partners = [...COMMUNITY_PARTNERS, ...COMMUNITY_PARTNERS]

  return (
    <section
      id="sponsors"
      aria-labelledby="sponsors-heading"
      className="relative overflow-hidden bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <SectionLabel index="07">Partners</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                id="sponsors-heading"
                className="mt-5 max-w-3xl font-display text-[clamp(2.6rem,6vw,5rem)] uppercase leading-[0.9]"
              >
                Powered by fellow <span className="text-primary">chaos makers.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
              The brands and communities making RASTFOLIO possible — and the reason the bananas
              keep coming all weekend.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 space-y-10">
          <div>
            <Reveal>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-muted-foreground">
                {titleTier.tier}
              </p>
            </Reveal>
            {titleTier.sponsors.map((sponsor) => {
              const Icon = SPONSOR_ICONS[sponsor.icon]
              return (
                <Reveal key={sponsor.name} delay={0.05} className="mt-4">
                  <div className="relative flex flex-col gap-6 overflow-hidden rounded-[2.25rem] border border-border bg-card p-8 sm:flex-row sm:items-center sm:gap-8 sm:p-10">
                    <div
                      className="pattern-dots pointer-events-none absolute inset-0 text-foreground opacity-[0.06]"
                      aria-hidden="true"
                    />
                    <span className="relative flex size-16 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                      <Icon className="size-8" aria-hidden="true" />
                    </span>
                    <div className="relative flex-1">
                      <p className="font-display text-4xl uppercase leading-none sm:text-5xl">
                        {sponsor.name}
                      </p>
                      <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
                        {sponsor.tagline}
                      </p>
                    </div>
                    <span className="relative w-fit shrink-0 rounded-full border border-primary/40 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-primary">
                      Official partner
                    </span>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <div>
            <Reveal>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-muted-foreground">
                {poweredTier.tier}
              </p>
            </Reveal>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {poweredTier.sponsors.map((sponsor, index) => {
                const Icon = SPONSOR_ICONS[sponsor.icon]
                return (
                  <Reveal key={sponsor.name} delay={0.05 + index * 0.05} className="h-full">
                    <div className="flex h-full items-start gap-4 rounded-[1.75rem] border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/40 sm:items-center sm:p-7">
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary text-primary">
                        <Icon className="size-6" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-display text-2xl uppercase leading-none sm:text-3xl">
                          {sponsor.name}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {sponsor.tagline}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>

          <div>
            <Reveal>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-muted-foreground">
                Community partners
              </p>
            </Reveal>
            <div className="marquee mt-4">
              <div className="marquee-track gap-3">
                {partners.map((name, index) => {
                  const Icon = PARTNER_ICONS[index % PARTNER_ICONS.length]
                  const duplicate = index >= COMMUNITY_PARTNERS.length
                  return (
                    <span
                      key={`${name}-${index}`}
                      aria-hidden={duplicate ? true : undefined}
                      className={cn(
                        'flex shrink-0 items-center gap-2.5 rounded-2xl border border-border bg-card px-6 py-4 font-display text-lg uppercase tracking-wide text-foreground/80',
                        duplicate && 'marquee-dup',
                      )}
                    >
                      <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                      {name}
                    </span>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        <Reveal delay={0.05}>
          <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-[2rem] border border-dashed border-border p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-display text-2xl uppercase leading-none sm:text-3xl">
                Want your logo here?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Partner with RASTFOLIO and put your brand in front of 500+ builders.
              </p>
            </div>
            <a
              href={`mailto:${SITE.email}?subject=${encodeURIComponent('RASTFOLIO partnership')}`}
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full border border-primary px-6 text-sm font-extrabold uppercase tracking-[0.12em] text-primary transition hover:bg-primary hover:text-primary-foreground"
            >
              Become a partner <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
