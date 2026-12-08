import { asset } from './asset'

export const site = {
  name: '陈凯鹏',
  role: 'Photographer & Visual Storyteller',
  location: 'Based in Foshan, working across Guangdong',
  email: '13674012312@163.com',
  portrait: {
    localSrc: asset('/images/about/portrait.jpg'),
    placeholderSrc: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&h=1500&q=85',
    alt: 'Portrait of photographer Elias North',
  },
  about: [
    '从一台旧相机开始，我学会慢下来看。',
    '我拍日常里容易被忽略的瞬间，一束斜光、一个停顿的表情、一条在变旧的街。',
    '不追求宏大，只希望照片能让人多停留两秒。',
  ],
  stats: [
    { value: '03', label: 'YEARS OF PRACTICE' },
    { value: '03', label: 'CITIES PHOTOGRAPHED' },
    { value: '08', label: 'SERIES COMPLETED' },
  ],
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Behance', href: 'https://www.behance.net/' },
    { label: 'Vimeo', href: 'https://vimeo.com/' },
  ],
}
