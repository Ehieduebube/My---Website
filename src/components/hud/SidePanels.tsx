import { useEffect, useRef, useState } from 'react'
import type { FormEvent, KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Mail, X } from 'lucide-react'

import { HudButton } from '@/components/hud/HudButton'
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons'
import { profile, socialLinks } from '@/data/profile'
import { useHud } from '@/hooks/useHud'
import { sfx } from '@/lib/sound'
import { cn } from '@/lib/utils'

const copy = {
  hire: { title: 'Open for hire', subtitle: 'I would love to hear about your projects!', subject: 'Project enquiry' },
  connect: { title: 'Connect with me', subtitle: 'Wanna chat? Or just share something cool?', subject: 'Hello' },
} as const

const fieldClasses =
  'block w-full border border-line bg-[rgb(var(--color-card))] px-[19px] font-accent text-sm leading-[17px] tracking-[0.075em] text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-red'

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="font-display text-[1.125rem] font-bold leading-[22px] tracking-hud text-red">{label}</span>
      <span className="mt-[12px] block">{children}</span>
    </label>
  )
}

/** "Open for hire" and "Connect with me": the same three-field form. Sending opens your email app. */
function ContactForm({ kind }: { kind: 'hire' | 'connect' }) {
  const { closeOverlay } = useHud()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const nameRef = useRef<HTMLInputElement>(null)
  const text = copy[kind]

  useEffect(() => {
    nameRef.current?.focus()
  }, [])

  const submit = (event?: FormEvent) => {
    event?.preventDefault()
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email.trim()) || !message.trim()) {
      sfx.close()
      setError('Please fill in your name, a valid email address and a message.')
      return
    }
    const subject = `${text.subject} from ${name.trim()}`
    const body = `${message.trim()}\n\n${name.trim()}\n${email.trim()}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    sfx.confirm()
    setError('')
    setSent(true)
  }

  const handleKey = (event: KeyboardEvent) => {
    const inText = event.target instanceof HTMLTextAreaElement
    if (event.key === 'Enter' && (!inText || event.ctrlKey || event.metaKey)) {
      event.preventDefault()
      submit()
    }
  }

  const links = socialLinks.map((link) => ({
    ...link,
    Icon: link.icon === 'github' ? GithubIcon : link.icon === 'linkedin' ? LinkedinIcon : Mail,
  }))

  return (
    <div onKeyDown={handleKey} className="max-xl:flex max-xl:min-h-full max-xl:flex-1 max-xl:flex-col">
      <div className="max-xl:-mx-[21px] max-xl:border-b max-xl:border-line max-xl:px-[21px] max-xl:pb-4">
        <h2 className="font-display text-[1.75rem] font-bold leading-[1.1] tracking-hud text-ink xl:text-[1.125rem] xl:leading-[22px]">{text.title}</h2>
        <p className="mt-[5px] text-base leading-4 tracking-[0.075em] text-ink-muted max-xl:max-w-[85%]">{text.subtitle}</p>
      </div>

      <form onSubmit={submit} className="mt-6 max-xl:flex max-xl:flex-1 max-xl:flex-col xl:mt-[29px]" noValidate>
        {sent ? (
          <div className="relative flex min-h-[320px] flex-col items-center justify-center p-8 text-center max-xl:flex-1 xl:hud-notch xl:min-h-[552px] xl:border xl:border-ink/[0.13] xl:bg-red/[0.09]">
            <p className="font-display text-[1.75rem] font-bold leading-none tracking-hud text-red">Transmission complete</p>
            <p className="mt-4 max-w-[300px] text-base leading-4 tracking-[0.075em] text-ink-muted">
              Your email app should have opened with the message ready to send. If it did not, write to {profile.email}.
            </p>
          </div>
        ) : (
          <div className="relative xl:hud-notch xl:border xl:border-ink/[0.13] xl:bg-red/[0.09] xl:px-8 xl:pb-8 xl:pt-[27px]">
            <div className="space-y-[25px]">
              <Row label="How should I call you?">
                <input
                  ref={nameRef}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  autoComplete="name"
                  className={cn(fieldClasses, 'h-[45px]')}
                />
              </Row>
              <Row label="Sending from">
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.name@acme.com"
                  type="email"
                  autoComplete="email"
                  className={cn(fieldClasses, 'h-[45px]')}
                />
              </Row>
              <Row label="Transmitted data">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi, I write to you about ..."
                  className={cn(fieldClasses, 'h-[237px] resize-none py-[14px]')}
                />
              </Row>
            </div>
            {error && (
              <p role="alert" className="mt-4 text-sm leading-[14px] tracking-[0.075em] text-red">
                {error}
              </p>
            )}
          </div>
        )}

        <div className="mt-[16px] grid grid-cols-1 gap-[15px] max-xl:mt-auto max-xl:pt-6 xl:grid-cols-2">
          {sent ? (
            <HudButton variant="solid" className="w-full xl:col-span-2" onClick={closeOverlay}>
              Close [esc]
            </HudButton>
          ) : (
            <>
              <HudButton type="submit" variant="solid" className="w-full">
                Send message [enter]
              </HudButton>
              <HudButton variant="quiet" className="w-full" onClick={closeOverlay}>
                Discard [esc]
              </HudButton>
            </>
          )}
        </div>
      </form>

      <div className="mt-6 flex items-center gap-3">
        <span className="text-sm text-ink-faint">Or find me on</span>
        {links.map(({ label, url, icon, Icon }) => (
          <a
            key={label}
            href={url}
            target={icon === 'email' ? undefined : '_blank'}
            rel={icon === 'email' ? undefined : 'noreferrer'}
            aria-label={label}
            className="flex h-[33px] w-[33px] items-center justify-center border border-ink/15 text-red transition-colors hover:border-red hover:bg-red/10"
          >
            <Icon className="h-4 w-4" />
          </a>
        ))}
      </div>
    </div>
  )
}

const creditRows: { label: string; lines: string[] }[] = [
  { label: 'Developed by', lines: [profile.name] },
  { label: 'Designed by', lines: [profile.name] },
  { label: 'Visual assets', lines: [profile.name] },
  { label: 'Audio', lines: [profile.name] },
]

function Credits() {
  const { closeOverlay } = useHud()
  return (
    <div>
      <HudButton variant="outline" icon={<ArrowLeft className="h-4 w-4" />} onClick={closeOverlay} className="mb-8 flex-row-reverse max-xl:hidden">
        Back
      </HudButton>
      <h2 className="font-display text-[1.125rem] font-bold leading-[22px] tracking-hud text-ink">Credits</h2>
      <p className="mt-[5px] text-base leading-4 tracking-[0.075em] text-ink-muted">Everything involved in this project</p>
      <div className="mt-[29px] h-[3px] bg-red" />
      <dl className="mt-[45px] space-y-[28px]">
        {creditRows.map((row) => (
          <div key={row.label} className="grid grid-cols-[155px_1fr] gap-x-0 text-base leading-4 tracking-[0.075em]">
            <dt className="text-ink">{row.label}</dt>
            <dd className="space-y-4 text-ink-muted">
              {row.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

/**
 * The left-hand panels. On desktop they sit beside the tilted HUD, as in the design;
 * on tablet and phone they fill the screen in a bordered box with a close button.
 */
export function SidePanels() {
  const { overlay, closeOverlay } = useHud()
  const open = overlay === 'hire' || overlay === 'connect' || overlay === 'credits'

  useEffect(() => {
    if (!open) return
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') closeOverlay()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, closeOverlay])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key={overlay}
          className="fixed inset-0 z-[65] overflow-y-auto"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="absolute inset-0 bg-base xl:bg-transparent" aria-hidden onClick={closeOverlay} />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={overlay === 'credits' ? 'Credits' : overlay === 'hire' ? 'Open for hire' : 'Connect with me'}
            className="relative min-h-full border border-line bg-card px-[21px] pb-6 pt-5 max-xl:m-2 max-xl:flex max-xl:flex-col max-xl:min-h-[calc(100%-1rem)] md:mx-auto md:max-w-[560px] xl:mb-10 xl:ml-[clamp(24px,8.125vw,156px)] xl:mt-[clamp(24px,17.8vh,192px)] xl:min-h-0 xl:w-[469px] xl:max-w-none xl:border-0 xl:bg-transparent xl:p-0"
          >
            <button
              type="button"
              onClick={closeOverlay}
              aria-label="Close"
              className="absolute right-[21px] top-5 text-ink transition-colors hover:text-red xl:hidden"
            >
              <X className="h-6 w-6" strokeWidth={1.8} />
            </button>
            {overlay === 'credits' ? <Credits /> : <ContactForm kind={overlay === 'hire' ? 'hire' : 'connect'} />}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
