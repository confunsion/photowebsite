import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'
import { asset } from '../data/asset'
import { ArrowIcon } from './ArrowIcon'
import { ScrollReveal } from './ScrollReveal'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
    } catch {
      const field = document.createElement('textarea')
      field.value = site.email
      field.setAttribute('readonly', '')
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.appendChild(field)
      field.select()
      document.execCommand('copy')
      document.body.removeChild(field)
    }

    setCopied(true)
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section
      id="contact"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-24 md:pt-32"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={asset('/images/contact/bg.jpg')}
          alt=""
          loading="lazy"
          className="h-full w-full scale-110 object-cover opacity-90 blur-[6px]"
          onError={(event) => {
            event.currentTarget.style.display = 'none'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/100 via-ink/10 to-ink/80" />
      </div>

      <div className="relative mx-auto w-full max-w-site px-5 md:px-8 xl:px-10">
        <div className="flex items-start justify-between">
          <ScrollReveal
            containerClassName="text-[10px] uppercase tracking-[0.22em] text-muted"
            baseOpacity={0.34}
            enableBlur={false}
            mode="enter"
            stagger={0.03}
          >
            04 / Contact
          </ScrollReveal>
          <ScrollReveal
            containerClassName="max-w-[220px] text-right text-xs font-light leading-relaxed text-paper/55"
            baseOpacity={0.36}
            enableBlur={false}
            mode="enter"
            stagger={0.04}
          >
            Have a story worth telling? Let&apos;s talk.
          </ScrollReveal>
        </div>
      </div>

      <div className="relative mx-auto flex w-full max-w-site flex-1 items-end px-5 pt-20 pb-16 md:px-8 md:pt-28 md:pb-4 xl:px-10">
        <ScrollReveal
          containerClassName="max-w-[19ch] font-serif text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.02] tracking-[-0.03em] text-paper/90"
          baseOpacity={0.34}
          enableBlur={false}
          mode="enter"
          stagger={0.04}
        >
          Let&apos;s make something worth looking at.
        </ScrollReveal>
      </div>

      <div className="relative mx-auto w-full max-w-site px-5 pb-16 md:px-8 md:pb-20 xl:px-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <ScrollReveal
              containerClassName="mb-6 text-[10px] uppercase tracking-[0.2em] text-paper/50 md:mb-2"
              baseOpacity={0.55}
              enableBlur={false}
              mode="enter"
              stagger={0.03}
            >
              Start a conversation
            </ScrollReveal>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={copyEmail}
                className="text-left text-[clamp(3rem,4vw,4em)] leading-none text-paper/85 underline-offset-4 transition-colors duration-300 hover:text-accent max-md:break-all"
                aria-label={`Copy email address ${site.email}`}
              >
                {copied ? 'Copied to clipboard' : site.email}
              </button>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.16em] text-paper/45 transition-colors duration-300 hover:text-accent"
              >
                Mail
                <ArrowIcon direction="right" className="h-3 w-3 -rotate-45" />
              </a>
            </div>
          </div>

          <ScrollReveal
            containerClassName="text-[9px] uppercase tracking-[0.16em] leading-relaxed text-paper/45 md:text-right"
            baseOpacity={0.34}
            enableBlur={false}
            mode="enter"
            stagger={0.02}
          >
            Available for commissions · Foshan / Shenzhen
            <br />
            Replies within 48 hours
          </ScrollReveal>
        </div>
      </div>

      <footer className="relative mx-auto w-full max-w-site px-5 pb-7 md:px-8 md:pb-9 xl:px-10">
        <div className="flex flex-col gap-8 border-t border-paper/15 pt-7 md:flex-row md:items-end md:justify-between">
          <div>
            <ScrollReveal
              containerClassName="text-[10px] uppercase tracking-[0.18em] text-paper/70"
              baseOpacity={0.34}
            enableBlur={false}
            mode="enter"
              stagger={0.03}
            >
              {site.name}
            </ScrollReveal>
            <ScrollReveal
              containerClassName="mt-2 text-[9px] uppercase tracking-[0.14em] text-muted"
              baseOpacity={0.34}
            enableBlur={false}
            mode="enter"
              stagger={0.02}
            >
              © {new Date().getFullYear()} / All images reserved
            </ScrollReveal>
          </div>

          <ul className="flex flex-wrap gap-6 md:gap-9">
            {site.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-paper/65 transition-colors duration-300 hover:text-accent"
                >
                  <ScrollReveal as="span" inline baseOpacity={0.5} enableBlur={false} mode="enter" stagger={0.02}>
                    {social.label}
                  </ScrollReveal>
                  <ArrowIcon direction="right" className="h-3.5 w-3.5 -rotate-45" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </section>
  )
}
