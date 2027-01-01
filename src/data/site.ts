export interface Photo { src: string; thumb: string; alt: string; w: number; h: number }
export interface Category { slug: string; name: string; intro: string; photos: Photo[] }
export interface Story { slug: string; title: string; category: string; date?: string; blurb: string; text: string[]; photos: Photo[] }
export interface Service { name: string; blurb: string; photo: Photo }
export const site = {
  brand: 'BEYONDLENSZ', photographer: 'Bhaskar', phone: '+91 9000145405', phoneRaw: '919000145405',
  email: 'beyondlensess@gmail.com', instagram: 'https://www.instagram.com/beyondlensz/', // TODO: set your Instagram URL
  tagline: 'Beyond What Your Eyes Can See.', closing: 'Some moments pass. The photographs stay forever.',
}
import manifest from './manifest.json'
const M = manifest as Record<string, { w: number; h: number }>
const toPhoto = (key: string, alt: string): Photo => ({ src: `/images/${key}`, thumb: `/thumbs/${key.replace(/\.\w+$/, '.webp')}`, alt, w: M[key].w, h: M[key].h })
// Every image file directly inside public/images/<dir>, sorted by file name. Drop a file in the folder and it appears on the site.
export const folder = (dir: string, label: string): Photo[] => Object.keys(M).filter(k => k.startsWith(dir + '/') && !k.slice(dir.length + 1).includes('/')).sort().map((k, i) => toPhoto(k, `${label} photograph ${i + 1}`))
// One specific image (extension may be .webp, .jpg, .png...)
export const one = (key: string, alt: string): Photo => { const base = key.replace(/\.\w+$/, ''); return toPhoto(Object.keys(M).find(k => k.replace(/\.\w+$/, '') === base) ?? key, alt) }
export const categories: Category[] = [
  ['weddings', 'Weddings', 'Vows, laughter and the quiet seconds between them.'],
  ['pre-weddings', 'Pre-Weddings', 'Before the day arrives, a story begins.'],
  ['portraits', 'Portraits', 'Faces, light and the person beneath.'],
  ['couples', 'Couples', 'Two people, one unhurried frame.'],
  ['birthday', 'Birthday', 'Candles, laughter and the joy of another year.'],
  ['events', 'Events', 'The energy of a room, preserved.'],
  ['fashion', 'Fashion', 'Form, texture and attitude.'],
  ['travel', 'Travel', 'Places and moments found along the way.'],
].map(([slug, name, intro]) => ({ slug, name, intro, photos: folder(`portfolio/${slug}`, name) }))
export const extraCategories = ['Travel', 'Cinematic Photography']
export const extraCover = (n: string): Photo => folder(`portfolio/${n.toLowerCase().split(' ')[0]}`, n)[0]
const story = (slug: string, title: string, category: string, blurb: string, text: string[]): Story => ({ slug, title, category, blurb, text, photos: folder(`stories/${slug}`, title) })
export const stories: Story[] = [
  story('a-quiet-morning', 'A Quiet Morning', 'Weddings', 'The hours before the ceremony.', ['Replace this with the story of the day.', 'Edit src/data/site.ts to add your own stories.']),
  story('golden-hour-for-two', 'Golden Hour for Two', 'Pre-Weddings', 'Light, wind and a long walk.', ['Replace this with the story of the shoot.']),
]
const svc: [string, string][] = [['Wedding', 'wedding'], ['Pre-Wedding', 'pre-wedding'], ['Couple', 'couple'], ['Portrait', 'portrait'], ['Event', 'event'], ['Fashion', 'fashion'], ['Product', 'product']]
export const services: Service[] = svc.map(([n, f]) => ({ name: `${n} Photography`, blurb: `${n} photography told with emotion, light and patience.`, photo: one(`services/${f}.webp`, `${n} photography`) }))
  .concat([{ name: 'Cinematic Videography', blurb: 'Moving frames with the same feeling as the stills.', photo: one('services/videography.webp', 'Cinematic videography') }])
export const nav = [['Home', '/'], ['About', '/about'], ['Portfolio', '/portfolio'], ['Stories', '/stories'], ['Services', '/services'], ['Contact', '/contact']] as const
