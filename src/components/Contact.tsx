import { site } from '../data/site'
import { ArrowIcon } from './ArrowIcon'
import { ScrollReveal } from './ScrollReveal'

export function Contact() {
  return (
    <section id="contact" className="flex min-h-[100svh] flex-col justify-between pt-24 md:pt-32">
      <div className="mx-auto w-full max-w-site px-5 md:px-8 xl:px-10">
        <div className="flex items-start justify-between">
          <ScrollReveal
            containerClassName="text-[10px] uppercase tracking-[0.22em] text-muted"
            baseOpacity={0.14}
            stagger={0.03}
          >
            04 / Contact
          </ScrollReveal>
          <ScrollReveal
            containerClassName="max-w-[220px] text-right text-xs font-light leading-relaxed text-paper/55"
            baseOpacity={0.16}
            stagger={0.04}
          >
            Have a story worth telling? Let&apos;s talk.
          </ScrollReveal>
        </div>

        <div className="my-24 md:my-32">
          <ScrollReveal
            containerClassName="mb-7 text-[10px] uppercase tracking-[0.2em] text-paper/50"
            baseOpacity={0.14}
            stagger={0.03}
          >
            Start a conversation
          </ScrollReveal>
          <a
            href={`mailto:${site.email}`}
            data-cursor-label="WRITE"
            className="email-link cursor-target font-serif text-[clamp(2.65rem,7.4vw,8.4rem)] leading-[0.9] tracking-[-0.035em] text-paper transition-colors duration-300 hover:text-accent"
          >
            <ScrollReveal as="span" inline baseOpacity={0.12} smoothing={0.1}>
              <span>{site.email}</span>
            </ScrollReveal>
          </a>
        </div>
      </div>

      <footer className="mx-auto w-full max-w-site px-5 pb-7 md:px-8 md:pb-9 xl:px-10">
        <div className="flex flex-col gap-8 border-t border-paper/15 pt-7 md:flex-row md:items-end md:justify-between">
          <div>
            <ScrollReveal
              containerClassName="text-[10px] uppercase tracking-[0.18em] text-paper/70"
              baseOpacity={0.14}
              stagger={0.03}
            >
              {site.name}
            </ScrollReveal>
            <ScrollReveal
              containerClassName="mt-2 text-[9px] uppercase tracking-[0.14em] text-muted"
              baseOpacity={0.14}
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
                  <ScrollReveal as="span" inline baseOpacity={0.14} stagger={0.02}>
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
