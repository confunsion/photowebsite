import type { Work } from '../data/works'
import { ResponsiveImage } from './ResponsiveImage'

interface WorkCardProps {
  work: Work
  index: number
  onSelect: (index: number, trigger: HTMLButtonElement) => void
}

export function WorkCard({ work, index, onSelect }: WorkCardProps) {
  return (
    <article className="work-card group">
      <button
        type="button"
        className="cursor-target block w-full text-left"
        data-cursor-label="VIEW"
        onClick={(event) => onSelect(index, event.currentTarget)}
        aria-label={`View ${work.title}, ${work.location}`}
      >
        <div className="relative overflow-hidden bg-[#151515]" style={{ aspectRatio: work.ratio }}>
          <ResponsiveImage
            localSrc={work.cover}
            placeholderSrc={work.placeholderSrc}
            alt={work.alt}
            className="h-full w-full object-cover"
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
          />
          <div className="work-card__shade pointer-events-none absolute inset-0" />
          <div className="work-card__meta pointer-events-none absolute inset-0 flex flex-col justify-between p-4 md:p-6">
            <span className="text-[10px] tabular-nums tracking-[0.18em] text-paper/75">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <h3 className="font-serif text-2xl leading-none text-paper sm:text-3xl md:text-4xl">{work.title}</h3>
              <p className="mt-2 text-[9px] uppercase tracking-[0.18em] text-paper/70 md:text-[10px]">
                {work.location}
              </p>
            </div>
          </div>
        </div>
      </button>
    </article>
  )
}
