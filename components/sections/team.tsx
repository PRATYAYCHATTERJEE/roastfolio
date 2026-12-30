import { Banana } from 'lucide-react'
import { SectionLabel } from '@/components/section-label'
import { Reveal } from '@/components/ui/reveal'
import { TEAM, type TeamTone } from '@/lib/data'
import { cn } from '@/lib/utils'

const TONE_CLASS: Record<TeamTone, string> = {
  yellow: 'bg-primary text-primary-foreground',
  blue: 'bg-accent text-accent-foreground',
  paper: 'bg-foreground text-background',
}

export function Team() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="relative overflow-hidden bg-surface py-24 sm:py-32"
    >
      <div
        className="pattern-grid pointer-events-none absolute inset-0 text-foreground opacity-[0.035]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <SectionLabel index="06">Team</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                id="team-heading"
                className="mt-5 font-display text-[clamp(2.6rem,6vw,5rem)] uppercase leading-[0.9]"
              >
                The <span className="text-primary">masterminds.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
              A small crew of organisers, designers and professional chaos coordinators working
              behind the yellow curtain.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((member, index) => (
            <Reveal key={member.name} delay={(index % 3) * 0.06} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-border bg-card p-6 transition duration-500 hover:-translate-y-1.5 hover:border-primary/50 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <div
                    className={cn(
                      'relative flex size-24 shrink-0 items-center justify-center rounded-full font-display text-4xl leading-none',
                      TONE_CLASS[member.tone],
                    )}
                  >
                    {member.initials}
                    <span
                      className="absolute -inset-1.5 rounded-full border border-dashed border-current opacity-25 transition-transform duration-700 group-hover:rotate-45"
                      aria-hidden="true"
                    />
                  </div>
                  <Banana
                    className="size-8 shrink-0 text-border transition duration-500 group-hover:-rotate-12 group-hover:text-primary"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-7 text-2xl font-semibold tracking-tight text-card-foreground">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-primary">{member.role}</p>
                <ul className="mt-6 flex items-center gap-2">
                  {member.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on ${social.label}`}
                        className="flex size-9 items-center justify-center rounded-full border border-border text-[11px] font-extrabold uppercase tracking-wide text-muted-foreground transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
                      >
                        {social.short}
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
