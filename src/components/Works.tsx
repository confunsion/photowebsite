import { heroSlides, works, type Work } from '../data/works'
import { useColumnCount } from '../hooks/useColumnCount'
import { MaskedHeading } from './MaskedHeading'
import { ScrollReveal } from './ScrollReveal'
import { WorkCard } from './WorkCard'

interface WorksProps {
  onSelect: (index: number, trigger: HTMLButtonElement) => void
}

interface IndexedWork {
  work: Work
  index: number
}

function distributeWorks(columnCount: number) {
  const columns: IndexedWork[][] = Array.from({ length: columnCount }, () => [])
  const heights = Array.from({ length: columnCount }, () => 0)

  works.forEach((work, index) => {
    const shortestColumn = heights.indexOf(Math.min(...heights))
    columns[shortestColumn].push({ work, index })
    heights[shortestColumn] += work.ratio === '2 / 3' ? 1.5 : 2 / 3
  })

  return columns
}

export function Works({ onSelect }: WorksProps) {
  const columnCount = useColumnCount()
  const columns = distributeWorks(columnCount)

  return (
    <section id="works" className="py-24 md:py-36">
      <div className="mx-auto max-w-site px-5 md:px-8 xl:px-10">
        <div className="mb-16 flex items-end justify-between md:mb-24">
          <div className="min-w-0">
            <ScrollReveal
              containerClassName="mb-5 text-[10px] uppercase tracking-[0.22em] text-muted"
              baseOpacity={0.14}
              stagger={0.03}
            >
              01 / Selected works
            </ScrollReveal>
            <div className="w-[70vw] max-w-[820px]">
              <MaskedHeading
                text="Field notes."
                tag="h2"
                src={heroSlides[0].placeholderSrc}
                className="font-serif text-paper"
                align="left"
                weight={400}
                tracking={-0.03}
                lineHeight={0.9}
                textScale={0.15}
                fillScale={1.4}
                parallax={24}
                drift={10}
                brightness={0.92}
                reveal="rise"
                trigger="view"
              />
            </div>
          </div>
          <ScrollReveal
            containerClassName="hidden max-w-[230px] pb-2 text-xs font-light leading-relaxed text-muted md:block"
            baseOpacity={0.16}
            stagger={0.04}
            blurStrength={3}
          >
            A selection of landscapes and encounters, gathered across quiet corners of the world.
          </ScrollReveal>
        </div>

        <div className="grid gap-5 md:gap-7" style={{ gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }}>
          {columns.map((column, columnIndex) => (
            <div
              key={columnIndex}
              className={`flex flex-col gap-5 md:gap-7 ${
                columnCount > 1 && columnIndex === 1 ? 'md:pt-20' : ''
              } ${columnCount === 3 && columnIndex === 2 ? 'lg:pt-10' : ''}`}
            >
              {column.map(({ work, index }) => (
                <WorkCard key={work.id} work={work} index={index} onSelect={onSelect} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
