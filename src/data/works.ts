import media from 'virtual:media'
import { asset } from './asset'

export type ImageRatio = '3 / 2' | '2 / 3'

export interface HeroSlide {
  id: string
  title: [string, string]
  location: string
  description: string
  localSrc: string
  placeholderSrc: string
  thumbnailPlaceholderSrc: string
  alt: string
}

export interface Portfolio {
  id: string
  title: string
  location: string
  folder: string
  images: string[]
  cover: string
  placeholderSrc: string
  alt: string
}

export interface Work extends Portfolio {
  ratio: ImageRatio
}

interface WorkSource {
  id: string
  title: string
  location: string
  ratio: ImageRatio
  files: string[]
  placeholderSrc: string
  alt: string
}

function resolveFiles(folder: string, declared: string[]): string[] {
  const scanned = media[folder]
  return scanned?.length ? scanned : declared
}

function createWork({ files, ...work }: WorkSource): Work {
  const folder = asset(`/images/works/${work.id}`)
  const images = resolveFiles(`works/${work.id}`, files).map((file) => `${folder}/${file}`)

  return { ...work, folder, images, cover: images[0] }
}

const heroPlaceholder = 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2400&q=88'

export const HERO_WIDTHS = [960, 1440, 2400] as const

export function heroVariant(src: string, width: number): string {
  if (width >= 2400) return src
  return src.replace(/\.jpg$/, `-${width}.jpg`)
}

export function heroSrcSet(src: string): string {
  return HERO_WIDTHS.map((width) => `${heroVariant(src, width)} ${width}w`).join(', ')
}

export function heroSrcFor(src: string, requiredWidth: number): string {
  const width = HERO_WIDTHS.find((candidate) => candidate >= requiredWidth) ?? 2400
  return heroVariant(src, width)
}

export const heroSlides: HeroSlide[] = [
  {
    id: 'silent-altitudes',
    title: ['Marigold', 'Season'],
    location: 'Foshan, Guangdong',
    description: 'A low field of marigolds in late summer light — colour treated as ground, not subject.',
    localSrc: asset('/images/hero/hero-01.jpg'),
    placeholderSrc: heroPlaceholder,
    thumbnailPlaceholderSrc: heroPlaceholder,
    alt: 'Orange marigolds filling the frame in a low garden bed',
  },
  {
    id: 'northern-stillness',
    title: ['Quiet', 'Current'],
    location: 'Foshan, Guangdong',
    description: 'Banyan roots over a slow canal after rain; the city holding its breath at the waterline.',
    localSrc: asset('/images/hero/hero-02.jpg'),
    placeholderSrc: heroPlaceholder,
    thumbnailPlaceholderSrc: heroPlaceholder,
    alt: 'Rain-soaked canal with banyan branches and an empty stone bench',
  },
  {
    id: 'quiet-passages',
    title: ['Lattice', 'Light'],
    location: 'Foshan TV Tower, Guangdong',
    description: 'Sunset filtered through a steel arch — structure becomes shade, sky becomes texture.',
    localSrc: asset('/images/hero/hero-03.jpg'),
    placeholderSrc: heroPlaceholder,
    thumbnailPlaceholderSrc: heroPlaceholder,
    alt: 'Steel arch structure silhouetted against a sunset sky',
  },
  {
    id: 'where-earth-meets-light',
    title: ['Tower in', 'the Park'],
    location: 'Foshan TV Tower, Guangdong',
    description: 'A landmark seen from the lawn: white steel, glass sphere, evening warmth.',
    localSrc: asset('/images/hero/hero-04.jpg'),
    placeholderSrc: heroPlaceholder,
    thumbnailPlaceholderSrc: heroPlaceholder,
    alt: 'White steel television tower with a spherical cabin above a park lawn',
  },
  {
    id: 'above-the-silence',
    title: ['White', 'Terraces'],
    location: 'Nanhai Library, Foshan',
    description: 'Stone fins and folded rooflines of a civic library under flat midday light.',
    localSrc: asset('/images/hero/hero-05.jpg'),
    placeholderSrc: heroPlaceholder,
    thumbnailPlaceholderSrc: heroPlaceholder,
    alt: 'White stone facade of a library with vertical fins and stepped terraces',
  },
]

export const works: Work[] = [
  createWork({
    id: 'the-last-light',
    title: 'Balloon Chase',
    location: 'Foshan, Guangdong',
    ratio: '3 / 2',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&h=933&q=85',
    alt: 'A boy chasing an orange balloon across a park lawn at dusk',
  }),
  createWork({
    id: 'still-waters',
    title: 'Civic Facade',
    location: 'Nanhai Library, Foshan',
    ratio: '2 / 3',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&h=1500&q=85',
    alt: 'Looking up at the white louvred facade of Nanhai Library',
  }),
  createWork({
    id: 'beyond-the-pines',
    title: 'Ginger on Brick',
    location: 'Foshan, Guangdong',
    ratio: '3 / 2',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&h=933&q=85',
    alt: 'An orange cat walking away along a wet brick path',
  }),
  createWork({
    id: 'desert-hymns',
    title: 'Dragon Float',
    location: 'Nanhai, Foshan',
    ratio: '2 / 3',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1000&h=1500&q=85',
    alt: 'A glowing dragon head float in a night parade',
  }),
  createWork({
    id: 'solitude',
    title: 'Through the Lattice',
    location: 'Foshan, Guangdong',
    ratio: '2 / 3',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1000&h=1500&q=85',
    alt: 'A child pressed against a red lattice fence looking at an adult',
  }),
  createWork({
    id: 'silent-peaks',
    title: 'Smoke and Years',
    location: 'Foshan, Guangdong',
    ratio: '3 / 2',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&h=933&q=85',
    alt: 'Close portrait of an elderly man holding a cigarette',
  }),
  createWork({
    id: 'coastal-study',
    title: 'The Bicycle Push',
    location: 'Foshan, Guangdong',
    ratio: '3 / 2',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&h=933&q=85',
    alt: 'An elderly man in a cap pushing a bicycle through a shaded plaza',
  }),
  createWork({
    id: 'deep-green',
    title: 'Signal Tower',
    location: 'Foshan TV Tower, Guangdong',
    ratio: '2 / 3',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&h=1500&q=85',
    alt: 'The TV tower framed by bare branches under a blue sky',
  }),
  createWork({
    id: 'open-road',
    title: 'Lantern Parade',
    location: 'Nanhai, Foshan',
    ratio: '3 / 2',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1400&h=933&q=85',
    alt: 'Dancers in pale pink dresses carrying fish lanterns in a night parade',
  }),
  createWork({
    id: 'after-the-rain',
    title: 'Under the Canopy',
    location: 'Foshan, Guangdong',
    ratio: '2 / 3',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1000&h=1500&q=85',
    alt: 'A mother sitting on wet grass while a toddler runs between two trees',
  }),
  createWork({
    id: 'still-becoming',
    title: 'Street Kitten',
    location: 'Foshan, Guangdong',
    ratio: '2 / 3',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&h=1500&q=85',
    alt: 'An orange and white kitten stretched out on grey paving',
  }),
  createWork({
    id: 'blue-hour',
    title: 'Watering the Beds',
    location: 'Foshan, Guangdong',
    ratio: '3 / 2',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=1400&h=933&q=85',
    alt: 'A worker watering bands of purple and yellow flowers at dusk',
  }),
]

interface GallerySource {
  id: string
  title: string
  location: string
  files: string[]
  placeholderSrc: string
  alt: string
}

function createGalleryItem({ files, ...item }: GallerySource): Portfolio {
  const folder = asset(`/images/gallery/${item.id}`)
  const images = resolveFiles(`gallery/${item.id}`, files).map((file) => `${folder}/${file}`)

  return { ...item, folder, images, cover: images[0] }
}

export const galleryWorks: Portfolio[] = [
  createGalleryItem({
    id: 'frame-01',
    title: 'Autumn Calf',
    location: 'Foshan, Guangdong',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&h=933&q=85',
    alt: 'A brown calf standing among fallen leaves',
  }),
  createGalleryItem({
    id: 'frame-02',
    title: 'Late Sun Talk',
    location: 'Foshan, Guangdong',
    files: ['02.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&h=1500&q=85',
    alt: 'An elderly man in a green jacket seated by a window',
  }),
  createGalleryItem({
    id: 'frame-03',
    title: 'Touch the Lion',
    location: 'Foshan, Guangdong',
    files: ['03.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&h=933&q=85',
    alt: 'Crowd reaching out to touch a golden lion dance head at night',
  }),
  createGalleryItem({
    id: 'frame-04',
    title: 'Library Steps',
    location: 'Nanhai Library, Foshan',
    files: ['04.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1000&h=1500&q=85',
    alt: 'White louvred library facade above a stepped plaza',
  }),
  createGalleryItem({
    id: 'frame-05',
    title: 'Black Swallowtail',
    location: 'Foshan, Guangdong',
    files: ['05.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1000&h=1500&q=85',
    alt: 'A black swallowtail butterfly resting on purple flowers',
  }),
  createGalleryItem({
    id: 'frame-06',
    title: 'One Camellia',
    location: 'Foshan, Guangdong',
    files: ['06.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&h=933&q=85',
    alt: 'A single red camellia among dark green leaves',
  }),
  createGalleryItem({
    id: 'frame-07',
    title: 'Ink and Gold',
    location: 'Foshan, Guangdong',
    files: ['07.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&h=933&q=85',
    alt: 'A brush writing gold characters on red spring couplet paper',
  }),
  createGalleryItem({
    id: 'frame-08',
    title: 'Temple Gold',
    location: 'Foshan, Guangdong',
    files: ['08.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&h=1500&q=85',
    alt: 'Detail of a carved gilt temple ornament lit by warm light',
  }),
]

export const galleryItems = galleryWorks.map((work) => ({
  image: work.cover,
  fallback: work.placeholderSrc,
  text: work.title,
  alt: work.alt,
}))
