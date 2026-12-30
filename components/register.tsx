'use client'

import { ArrowUpRight, Banana, Mail, X } from 'lucide-react'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { SITE } from '@/lib/data'
import { setScrollLock } from '@/lib/scroll'

type RegisterContextValue = {
  openRegister: (eventName?: string) => void
}

const RegisterContext = createContext<RegisterContextValue | null>(null)

export function useRegister() {
  const context = useContext(RegisterContext)
  if (!context) throw new Error('useRegister must be used inside RegisterProvider')
  return context
}

export function RegisterProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [eventName, setEventName] = useState<string | undefined>(undefined)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const openRegister = useCallback((name?: string) => {
    setEventName(name)
    setOpen(true)
  }, [])

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => {
    if (!open) return
    setScrollLock(true)
    return () => setScrollLock(false)
  }, [open])

  const subject = encodeURIComponent(`RASTFOLIO registration — ${eventName ?? 'General'}`)

  return (
    <RegisterContext.Provider value={{ openRegister }}>
      {children}
      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(event) => {
          if (event.target === dialogRef.current) close()
        }}
        aria-labelledby="register-title"
        className="m-auto w-[min(92vw,34rem)] max-w-none rounded-[2rem] border border-border bg-card p-0 text-card-foreground shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] backdrop:bg-black/75 backdrop:backdrop-blur-md"
      >
        <div className="relative overflow-hidden p-6 sm:p-8">
          <div
            className="pattern-dots pointer-events-none absolute inset-0 text-foreground opacity-[0.05]"
            aria-hidden="true"
          />
          <div className="relative flex items-start justify-between gap-4">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <Banana className="size-6" aria-hidden="true" />
            </span>
            <button
              type="button"
              onClick={close}
              aria-label="Close registration dialog"
              className="flex size-9 items-center justify-center rounded-full border border-border text-foreground transition hover:border-primary hover:text-primary"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
          <p className="relative mt-6 text-[11px] font-extrabold uppercase tracking-[0.24em] text-primary">
            Registrations opening soon
          </p>
          <h2
            id="register-title"
            className="relative mt-3 font-display text-[clamp(2.2rem,5vw,2.9rem)] uppercase leading-[0.92]"
          >
            Save your spot in the chaos.
          </h2>
          <p className="relative mt-4 text-base leading-relaxed text-muted-foreground">
            {eventName ? `You have got your eye on ${eventName}. ` : ''}
            The registration portal is not live just yet. Email the team and we will send a
            banana-shaped nudge the moment it opens.
          </p>
          <div className="relative mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={`mailto:${SITE.email}?subject=${subject}`}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold uppercase tracking-[0.12em] text-primary-foreground transition hover:bg-primary/90"
            >
              <Mail className="size-4" aria-hidden="true" /> Email the team
            </a>
            <button
              type="button"
              onClick={close}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border px-6 text-sm font-bold uppercase tracking-[0.12em] text-foreground transition hover:border-primary hover:text-primary"
            >
              Back to the site <ArrowUpRight className="size-4" aria-hidden="true" />
            </button>
          </div>
          <p className="relative mt-5 text-xs text-muted-foreground">
            Or write to{' '}
            <a
              className="font-semibold text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary"
              href={`mailto:${SITE.email}`}
            >
              {SITE.email}
            </a>
          </p>
        </div>
      </dialog>
    </RegisterContext.Provider>
  )
}
