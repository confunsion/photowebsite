import { site } from '../data/site'

const navigation = [
  { label: 'Works', href: '#works', index: '01' },
  { label: 'Gallery', href: '#gallery', index: '02' },
  { label: 'About', href: '#about', index: '03' },
  { label: 'Contact', href: '#contact', index: '04' },
]

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex h-24 max-w-site items-center justify-between px-5 md:px-8 xl:px-10">
        <a
          href="#top"
          className="text-[11px] font-medium uppercase tracking-[0.2em] text-paper transition-colors duration-300 hover:text-accent"
          aria-label={`${site.name}, back to top`}
        >
          {site.name}
        </a>
        <nav aria-label="Primary navigation">
          <ul className="flex items-center gap-5 md:gap-10">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="group flex items-baseline gap-1.5 text-[10px] uppercase tracking-[0.16em] text-paper/75 transition-colors duration-300 hover:text-accent md:text-[11px]"
                >
                  <span className="hidden text-[8px] text-paper/40 group-hover:text-accent md:inline">
                    {item.index}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
