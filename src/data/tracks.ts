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
    id: 'aurora-drift',
    title: 'Aurora Drift',
    artist: 'Elias North',
    src: asset('/audio/01-aurora-drift.mp3'),
    cover: asset('/images/covers/cover-01.jpg'),
  },
  {
    id: 'northern-static',
    title: 'Northern Static',
    artist: 'Elias North',
    src: asset('/audio/02-northern-static.mp3'),
    cover: asset('/images/covers/cover-02.jpg'),
  },
  {
    id: 'slow-tide',
    title: 'Slow Tide',
    artist: 'Elias North',
    src: asset('/audio/03-slow-tide.mp3'),
    cover: asset('/images/covers/cover-03.jpg'),
  },
  {
    id: 'field-recording',
    title: 'Field Recording',
    artist: 'Elias North',
    src: asset('/audio/04-field-recording.mp3'),
    cover: asset('/images/covers/cover-04.jpg'),
  },
]
