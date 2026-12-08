import { site } from '../data/site'
import { Lanyard } from './Lanyard'
import { ScrollReveal } from './ScrollReveal'
import { SplitText } from './SplitText'

export function About() {
  return (
    <section id="about" className="py-24 md:py-36">
      <div className="mx-auto max-w-site px-5 md:px-8 xl:px-10">
        <ScrollReveal
          containerClassName="mb-16 text-[10px] uppercase tracking-[0.22em] text-muted md:mb-24"
          baseOpacity={0.34}
          enableBlur={false}
          mode="enter"
          stagger={0.03}
        >
          03 / About
        </ScrollReveal>

        <div className="grid items-start gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5 lg:col-span-4">
            <Lanyard
              localSrc={site.portrait.localSrc}
              placeholderSrc={site.portrait.placeholderSrc}
              alt={site.portrait.alt}
              name={site.name}
              role={site.role}
            />
            <ScrollReveal
              containerClassName="!mt-10 text-[9px] uppercase tracking-[0.18em] text-muted"
              baseOpacity={0.34}
          enableBlur={false}
          mode="enter"
              stagger={0.03}
            >
              {site.location}
            </ScrollReveal>
          </div>

          <div className="flex flex-col md:col-span-7 md:col-start-7 md:pt-12 lg:col-span-6 lg:col-start-7">
            <ScrollReveal
              as="h2"
              containerClassName="max-w-[760px] font-serif text-5xl leading-[0.95] tracking-[-0.025em] text-paper md:text-7xl lg:text-8xl"
              baseOpacity={0.34}
              enableBlur={false}
              mode="enter"
              stagger={0.05}
              blurStrength={5}
              smoothing={0.1}
            >
              Looking for the<br /><span className="italic">honest frame.</span>
            </ScrollReveal>

            <div className="mt-10 max-w-xl space-y-4 md:mt-16">
              {site.about.map((paragraph) => (
                <SplitText
                  key={paragraph}
                  text={paragraph}
                  tag="p"
                  effect="pop"
                  splitType="chars"
                  delay={18}
                  duration={0.85}
                  staggerFrom="start"
                  trigger="view"
                  threshold={0.15}
                  rootMargin="-60px"
                  textAlign="left"
                  className="text-sm font-light leading-7 text-paper/65 md:text-base"
                />
              ))}
            </div>

            <dl className="mt-16 grid grid-cols-3 gap-4 border-t border-paper/15 pt-8 md:mt-24 md:pt-10">
              {site.stats.map((stat) => (
                <div key={stat.label}>
                  <ScrollReveal
                    as="dt"
                    containerClassName="order-2 mt-3 max-w-[130px] text-[9px] uppercase leading-relaxed tracking-[0.14em] text-muted md:text-[10px]"
                    baseOpacity={0.34}
          enableBlur={false}
          mode="enter"
                    stagger={0.02}
                  >
                    {stat.label}
                  </ScrollReveal>
                  <ScrollReveal
                    as="dd"
                    containerClassName="order-1 font-serif text-5xl leading-none text-paper md:text-7xl"
                    baseOpacity={0.34}
              enableBlur={false}
              mode="enter"
                    stagger={0.02}
                  >
                    {stat.value}
                  </ScrollReveal>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
