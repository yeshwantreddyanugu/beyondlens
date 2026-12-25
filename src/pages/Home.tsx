import { motion } from 'framer-motion'
import { folder } from '../data/site'
import { useSeo } from '../hooks/useSeo'
export default function Home() {
  useSeo('Luxury Cinematic Photography', 'BeyondLensz by Yash: cinematic wedding, pre-wedding, portrait and fashion photography. Beyond what your eyes can see.')
  const hero = folder('hero', 'Cinematic photograph')[0]
  const mobile = folder('hero-mobile', 'Cinematic photograph')[0] // optional portrait photo for phones
  if (!hero) return null
  return (
    <section className="fixed inset-0 overflow-hidden bg-char">
      <h1 className="sr-only">BeyondLensz. Beyond What Your Eyes Can See.</h1>
      <motion.picture className="block h-full w-full" initial={{ scale: 1.06, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.6, ease: [.2, .7, .2, 1] }}>
        {mobile && <source media="(max-width: 767px)" srcSet={mobile.src} />}
        <img src={hero.src} alt={hero.alt} width={hero.w} height={hero.h} fetchPriority="high" className="h-full w-full object-cover object-center" />
      </motion.picture>
    </section>)
}
