import { asset } from './asset'

export interface Track {
  id: string
  title: string
  artist: string
  src: string
  cover?: string
}

export const tracks: Track[] = [
  {
    id: 'little-things',
    title: 'Little Things',
    artist: 'Elias North',
    src: asset('/audio/01-Little Things.mp3'),
    cover: asset('/images/covers/cover-01.jpg'),
  },
  {
    id: 'future-love',
    title: 'Future Love',
    artist: 'Elias North',
    src: asset('/audio/02-Future Love.mp3'),
    cover: asset('/images/covers/cover-02.jpg'),
  },
  {
    id: 'always',
    title: 'Always',
    artist: 'Elias North',
    src: asset('/audio/03-Always.mp3'),
    cover: asset('/images/covers/cover-03.jpg'),
  },
  {
    id: 'only-one',
    title: 'Only One',
    artist: 'Elias North',
    src: asset('/audio/04-Only One.mp3'),
    cover: asset('/images/covers/cover-04.jpg'),
  },
]
