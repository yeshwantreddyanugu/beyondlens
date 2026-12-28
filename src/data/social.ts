import { site } from './site'
export interface SocialLinks { instagram: string; youtube: string; whatsapp: string; email: string }
// One place to update every social/contact link on the site.
export const social: SocialLinks = {
  instagram: 'https://www.instagram.com/YOUR_INSTAGRAM_HANDLE', // TODO: replace with your Instagram profile
  youtube: 'https://www.youtube.com/@YOUR_YOUTUBE_CHANNEL', // TODO: replace with your YouTube channel
  whatsapp: `https://wa.me/${site.phoneRaw}?text=${encodeURIComponent('Hi Yash, I would like to enquire about a photography session with BeyondLensz.')}`,
  email: `mailto:${site.email}`,
}
