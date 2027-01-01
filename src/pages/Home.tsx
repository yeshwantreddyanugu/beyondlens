import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Instagram, Youtube, MessageCircle, Mail } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { folder } from '../data/site'
import { social } from '../data/social'
import { Logo } from '../components/Bits'
import { useSeo } from '../hooks/useSeo'
const links: { label: string; href: string; Icon: LucideIcon; external: boolean }[] = [
  { label: 'Instagram', href: social.instagram, Icon: Instagram, external: true },
  { label: 'YouTube', href: social.youtube, Icon: Youtube, external: true },
  { label: 'WhatsApp', href: social.whatsapp, Icon: MessageCircle, external: true },
  { label: 'Email', href: social.email, Icon: Mail, external: false },
]
const rise = (d: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, delay: d, ease: [.2, .7, .2, 1] as [number, number, number, number] } })
export default function Home() {
  useSeo('Luxury Cinematic Photography', 'BeyondLensz by Yash: timeless photography, heartfelt stories and beautiful memories captured with elegance.')
  const hero = folder('hero', 'Cinematic photograph')[0]
  const mobile = folder('hero-mobile', 'Cinematic photograph')[0] // optional portrait photo for phones
  if (!hero) return null
  return (
    <section className="fixed inset-0 h-[100dvh] overflow-hidden bg-black text-white">
      <picture>
        {mobile && <source media="(max-width: 767px)" srcSet={mobile.src} />}
        <img src={hero.src} alt="" width={hero.w} height={hero.h} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-center" />
      </picture>
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/70" />
      <div className="relative z-10 flex h-full flex-col items-center justify-between px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))] text-center">
        <motion.div {...rise(.2)} className="self-start"><Logo light /></motion.div>
        <div className="flex flex-col items-center">
          <motion.p {...rise(.4)} className="text-[.65rem] uppercase tracking-[.4em] text-[#eadcc3] sm:text-xs">Capturing moments that last forever</motion.p>
          <motion.h1 {...rise(.6)} className="h mt-5 text-[clamp(2.4rem,min(10vw,11vh),6.5rem)]">Every Moment Has<br />a <em className="text-[#eadcc3]">Story</em> to Tell</motion.h1>
          <motion.p {...rise(.8)} className="mt-5 max-w-md text-sm text-white/85 sm:text-base">Timeless photography, heartfelt stories, and beautiful memories captured with elegance.</motion.p>
        </div>
        <div className="flex flex-col items-center gap-12">
          <motion.div {...rise(1)}>
            <Link to="/portfolio" className="inline-block border border-white/60 bg-white/5 px-6 py-2.5 text-[.6rem] uppercase tracking-[.3em] text-white backdrop-blur-sm transition-colors duration-500 hover:bg-white/15 hover:text-[#eadcc3]">Explore Portfolio</Link>
          </motion.div>
          <motion.ul {...rise(1.2)} className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
            {links.map(({ label, href, Icon, external }) => (
              <li key={label}><a href={href} aria-label={label} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="flex items-center gap-2 p-2 text-white/85 transition-all duration-300 hover:-translate-y-0.5 hover:text-[#eadcc3]"><Icon size={18} aria-hidden="true" />
                <span className="hidden text-[.65rem] uppercase tracking-[.25em] sm:inline">{label}</span></a></li>))}
          </motion.ul>
        </div>
      </div>
    </section>)
}