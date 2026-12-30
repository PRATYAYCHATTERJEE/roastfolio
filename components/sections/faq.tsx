'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Mail, Plus } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { SectionLabel } from '@/components/section-label'
import { Reveal } from '@/components/ui/reveal'
import { FAQS, SITE } from '@/lib/data'
import { EASE_OUT } from '@/lib/motion'
import { cn } from '@/lib/utils'

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-hidden bg-foreground py-24 text-background sm:py-32"
    >
      <div
        className="pattern-dots pointer-events-none absolute inset-0 text-background opacity-[0.06]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-[1360px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <Reveal>
            <SectionLabel index="08">FAQ</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="faq-heading"
              className="mt-5 font-display text-[clamp(2.6rem,5.6vw,4.75rem)] uppercase leading-[0.9]"
            >
              Good questions.{' '}
              <span className="text-accent">Better answers.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-background/70 sm:text-lg">
              Everything you need to know before you pack your sleeping bag and your weirdest idea.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-col gap-4 rounded-[1.75rem] bg-background p-6 text-foreground sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold">Still stuck?</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  The team replies faster than a Minion spots a banana.
                </p>
              </div>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-full bg-primary px-5 text-sm font-extrabold uppercase tracking-[0.1em] text-primary-foreground transition hover:bg-primary/90"
              >
                <Mail className="size-4" aria-hidden="true" /> Email us
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="relative mt-10 hidden w-fit -rotate-2 lg:block">
              <Image
                src="/images/minion-trio.webp"
                alt="Three Minions huddled together, one waving"
                width={800}
                height={497}
                sizes="380px"
                className="h-auto w-[22rem] drop-shadow-2xl"
              />
            </div>
          </Reveal>
        </div>

        <div>
          <div className="divide-y divide-background/15 border-y border-background/15">
            {FAQS.map((faq, index) => {
              const open = openIndex === index
              const panelId = `faq-panel-${index}`
              const triggerId = `faq-trigger-${index}`

              return (
                <div key={faq.question}>
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(open ? null : index)}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-accent sm:py-6"
                    >
                      <span className="font-display text-xl uppercase leading-tight sm:text-2xl">
                        {faq.question}
                      </span>
                      <span
                        className={cn(
                          'flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                          open
                            ? 'rotate-45 border-background bg-background text-primary'
                            : 'border-background/25 text-background',
                        )}
                        aria-hidden="true"
                      >
                        <Plus className="size-4" />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        key="content"
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-6 pr-10 text-base leading-relaxed text-background/75">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
