export interface Photo { src: string; thumb: string; alt: string; w: number; h: number }
export interface Category { slug: string; name: string; intro: string; photos: Photo[] }
export interface Story { slug: string; title: string; category: string; date?: string; blurb: string; text: string[]; photos: Photo[] }
export interface Service { name: string; blurb: string; photo: Photo }
export const site = {
  brand: 'BEYONDLENS', photographer: 'Yash', phone: '+91 7995532779', phoneRaw: '917995532779',
  email: 'yeshwantreddyanugu@gmail.com', instagram: 'https://www.instagram.com/', // TODO: set your Instagram URL
  tagline: 'Beyond What Your Eyes Can See.', closing: 'Some moments pass. The photographs stay forever.',
}
// Placeholder photos: replace with your own files in /public/images (src: '/images/x.webp').
export const photo = (seed: string, alt: string, w = 1200, h = 1500): Photo => ({
  src: `https://picsum.photos/seed/${seed}/${w}/${h}`, thumb: `https://picsum.photos/seed/${seed}/${Math.round(w / 3)}/${Math.round(h / 3)}`, alt, w, h })
const set = (key: string, label: string, n = 8): Photo[] =>
  Array.from({ length: n }, (_, i) => photo(`${key}${i}`, `${label} photograph ${i + 1}`, i % 3 === 1 ? 1500 : 1200, i % 3 === 1 ? 1000 : 1500))
export const categories: Category[] = [
  ['weddings', 'Weddings', 'Vows, laughter and the quiet seconds between them.'],
  ['pre-weddings', 'Pre-Weddings', 'Before the day arrives, a story begins.'],
  ['portraits', 'Portraits', 'Faces, light and the person beneath.'],
  ['couples', 'Couples', 'Two people, one unhurried frame.'],
  ['events', 'Events', 'The energy of a room, preserved.'],
  ['fashion', 'Fashion', 'Form, texture and attitude.'],
].map(([slug, name, intro]) => ({ slug, name, intro, photos: set(slug, name) }))
export const extraCategories = ['Travel', 'Cinematic Photography']
export const stories: Story[] = [
  { slug: 'a-quiet-morning', title: 'A Quiet Morning', category: 'Weddings', blurb: 'The hours before the ceremony.', text: ['Replace this with the story of the day.', 'Edit src/data/site.ts to add your own stories.'], photos: set('qm', 'A Quiet Morning', 6) },
  { slug: 'golden-hour-for-two', title: 'Golden Hour for Two', category: 'Pre-Weddings', blurb: 'Light, wind and a long walk.', text: ['Replace this with the story of the shoot.'], photos: set('gh', 'Golden Hour', 6) },
]
export const services: Service[] = ['Wedding', 'Pre-Wedding', 'Couple', 'Portrait', 'Event', 'Fashion', 'Product'].map((n, i) => ({
  name: `${n} Photography`, blurb: `${n} photography told with emotion, light and patience.`, photo: photo(`svc${i}`, `${n} photography`, 1000, 1250) }))
  .concat([{ name: 'Cinematic Videography', blurb: 'Moving frames with the same feeling as the stills.', photo: photo('vid', 'Cinematic videography', 1000, 1250) }])
export const nav = [['Home', '/'], ['About', '/about'], ['Portfolio', '/portfolio'], ['Stories', '/stories'], ['Services', '/services'], ['Contact', '/contact']] as const
