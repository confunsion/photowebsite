import { asset } from './asset'

export const site = {
  name: 'Elias North',
  role: 'Photographer & Visual Storyteller',
  location: 'Based in Foshan, working across Guangdong',
  email: 'hello@eliasnorth.studio',
  portrait: {
    localSrc: asset('/images/about/portrait.jpg'),
    placeholderSrc: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&h=1500&q=85',
    alt: 'Portrait of photographer Elias North',
  },
  about: [
    'I photograph the spaces between movement and stillness.',
    'Drawn to natural light, street rituals and the people who keep a city moving.',
    'Available across Guangdong for editorial, commercial and personal projects.',
  ],
  stats: [
    { value: '12', label: 'Years photographing' },
    { value: '18', label: 'Countries explored' },
    { value: '24', label: 'Brands collaborated with' },
  ],
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Behance', href: 'https://www.behance.net/' },
    { label: 'Vimeo', href: 'https://vimeo.com/' },
  ],
}
