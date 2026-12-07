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

export const heroSlides: HeroSlide[] = [
  {
    id: 'silent-altitudes',
    title: ['Silent', 'Altitudes'],
    location: 'Bernese Oberland, Switzerland',
    description: 'High places, quiet light. A study of scale and solitude in the Swiss Alps.',
    localSrc: asset('/images/hero/hero-01.jpg'),
    placeholderSrc: heroPlaceholder,
    thumbnailPlaceholderSrc: heroPlaceholder,
    alt: 'Mountain range rising above a quiet alpine valley',
  },
  {
    id: 'northern-stillness',
    title: ['Northern', 'Stillness'],
    location: 'Lofoten, Norway',
    description: 'Tracing the soft silence of Norway’s northern coastline.',
    localSrc: asset('/images/hero/hero-02.jpg'),
    placeholderSrc: heroPlaceholder,
    thumbnailPlaceholderSrc: heroPlaceholder,
    alt: 'Snow covered mountain beneath a starry northern sky',
  },
  {
    id: 'quiet-passages',
    title: ['Quiet', 'Passages'],
    location: 'Kyoto, Japan',
    description: 'Fleeting moments and patient frames from a city between old and new.',
    localSrc: asset('/images/hero/hero-03.jpg'),
    placeholderSrc: heroPlaceholder,
    thumbnailPlaceholderSrc: heroPlaceholder,
    alt: 'A still lake surrounded by trees and distant mountains',
  },
  {
    id: 'where-earth-meets-light',
    title: ['Where Earth', 'Meets Light'],
    location: 'Reykjanes, Iceland',
    description: 'Following the last light across Iceland’s raw and open terrain.',
    localSrc: asset('/images/hero/hero-04.jpg'),
    placeholderSrc: heroPlaceholder,
    thumbnailPlaceholderSrc: heroPlaceholder,
    alt: 'Warm evening light falling across an open desert landscape',
  },
  {
    id: 'above-the-silence',
    title: ['Above the', 'Silence'],
    location: 'Cappadocia, Türkiye',
    description: 'A quiet ascent above carved valleys and the colours of early morning.',
    localSrc: asset('/images/hero/hero-05.jpg'),
    placeholderSrc: heroPlaceholder,
    thumbnailPlaceholderSrc: heroPlaceholder,
    alt: 'Hot air balloons rising above the valleys of Cappadocia',
  },
]

export const works: Work[] = [
  createWork({
    id: 'the-last-light',
    title: 'The Last Light',
    location: 'Dolomites, Italy',
    ratio: '3 / 2',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&h=933&q=85',
    alt: 'Last light over a remote mountain landscape',
  }),
  createWork({
    id: 'still-waters',
    title: 'Still Waters',
    location: 'Hallstatt, Austria',
    ratio: '2 / 3',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&h=1500&q=85',
    alt: 'Still water reflecting a cabin and mountain',
  }),
  createWork({
    id: 'beyond-the-pines',
    title: 'Beyond the Pines',
    location: 'Oregon, USA',
    ratio: '3 / 2',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&h=933&q=85',
    alt: 'Sunlight filtering through a dense pine forest',
  }),
  createWork({
    id: 'desert-hymns',
    title: 'Desert Hymns',
    location: 'Namib Desert, Namibia',
    ratio: '2 / 3',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1000&h=1500&q=85',
    alt: 'Sculpted desert dunes under a clear sky',
  }),
  createWork({
    id: 'solitude',
    title: 'Solitude',
    location: 'Lofoten, Norway',
    ratio: '2 / 3',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1000&h=1500&q=85',
    alt: 'A solitary tree in a quiet northern forest',
  }),
  createWork({
    id: 'silent-peaks',
    title: 'Silent Peaks',
    location: 'Banff, Canada',
    ratio: '3 / 2',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&h=933&q=85',
    alt: 'Alpine peaks beyond a clear mountain lake',
  }),
  createWork({
    id: 'coastal-study',
    title: 'Coastal Study',
    location: 'Big Sur, USA',
    ratio: '3 / 2',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&h=933&q=85',
    alt: 'A minimal study of sea and sky',
  }),
  createWork({
    id: 'deep-green',
    title: 'Deep Green',
    location: 'Yakushima, Japan',
    ratio: '2 / 3',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&h=1500&q=85',
    alt: 'Dense green forest disappearing into soft mist',
  }),
  createWork({
    id: 'open-road',
    title: 'Open Road',
    location: 'Atacama, Chile',
    ratio: '3 / 2',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1400&h=933&q=85',
    alt: 'An open landscape beneath dramatic light',
  }),
  createWork({
    id: 'after-the-rain',
    title: 'After the Rain',
    location: 'Faroe Islands',
    ratio: '2 / 3',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1000&h=1500&q=85',
    alt: 'Green hills and a winding river after rainfall',
  }),
  createWork({
    id: 'still-becoming',
    title: 'Still Becoming',
    location: 'Kyoto, Japan',
    ratio: '2 / 3',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&h=1500&q=85',
    alt: 'A quiet landscape in the gentle morning light',
  }),
  createWork({
    id: 'blue-hour',
    title: 'Blue Hour',
    location: 'Skógafoss, Iceland',
    ratio: '3 / 2',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=1400&h=933&q=85',
    alt: 'A waterfall beneath cool blue evening light',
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
    title: 'The Last Light',
    location: 'Dolomites, Italy',
    files: ['01.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&h=933&q=85',
    alt: 'Last light over a remote mountain landscape',
  }),
  createGalleryItem({
    id: 'frame-02',
    title: 'Still Waters',
    location: 'Hallstatt, Austria',
    files: ['02.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&h=1500&q=85',
    alt: 'Still water reflecting a cabin and mountain',
  }),
  createGalleryItem({
    id: 'frame-03',
    title: 'Beyond the Pines',
    location: 'Oregon, USA',
    files: ['03.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&h=933&q=85',
    alt: 'Sunlight filtering through a dense pine forest',
  }),
  createGalleryItem({
    id: 'frame-04',
    title: 'Desert Hymns',
    location: 'Namib Desert, Namibia',
    files: ['04.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1000&h=1500&q=85',
    alt: 'Sculpted desert dunes under a clear sky',
  }),
  createGalleryItem({
    id: 'frame-05',
    title: 'Solitude',
    location: 'Lofoten, Norway',
    files: ['05.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1000&h=1500&q=85',
    alt: 'A solitary tree in a quiet northern forest',
  }),
  createGalleryItem({
    id: 'frame-06',
    title: 'Silent Peaks',
    location: 'Banff, Canada',
    files: ['06.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&h=933&q=85',
    alt: 'Alpine peaks beyond a clear mountain lake',
  }),
  createGalleryItem({
    id: 'frame-07',
    title: 'Coastal Study',
    location: 'Big Sur, USA',
    files: ['07.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&h=933&q=85',
    alt: 'A minimal study of sea and sky',
  }),
  createGalleryItem({
    id: 'frame-08',
    title: 'Deep Green',
    location: 'Yakushima, Japan',
    files: ['08.jpg'],
    placeholderSrc: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&h=1500&q=85',
    alt: 'Dense green forest disappearing into soft mist',
  }),
]

export const galleryItems = galleryWorks.map((work) => ({
  image: work.cover,
  fallback: work.placeholderSrc,
  text: work.title,
  alt: work.alt,
}))
