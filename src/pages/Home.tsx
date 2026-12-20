import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Cta, Img, Reveal } from '../components/Bits'
import Lazy3D from '../components/Lazy3D'
import { categories, folder, site } from '../data/site'
import { useSeo } from '../hooks/useSeo'
import { Link } from 'react-router-dom'
const hero = folder('hero', 'Cinematic photograph')
export default function Home() {
  useSeo('Luxury Cinematic Photography', 'BeyondLens by Yash: cinematic wedding, pre-wedding, portrait and fashion photography. Beyond what your eyes can see.')
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI(v => (v + 1) % hero.length), 6000); return () => clearInterval(t) }, [])
  return (<>
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      <AnimatePresence mode="sync"><motion.div key={i} className="absolute inset-0" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 2 }}>
        <img src={hero[i].src} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl md:hidden" />
<img src={hero[i].src} alt={hero[i].alt} width={hero[i].w} height={hero[i].h} fetchPriority={i === 0 ? 'high' : 'auto'} className="relative h-full w-full object-contain object-[center_22%] md:object-cover md:object-center" /></motion.div></AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/60" />
      <div className="relative z-10 h-full flex flex-col justify-end px-5 md:px-10 pb-16 md:pb-24 max-w-[1600px] mx-auto">
        <p className="eyebrow mb-4">{site.brand}</p>
        <motion.h1 className="h text-[clamp(3rem,10vw,9rem)] max-w-5xl" initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.2, delay: .2 }}>Beyond What Your <em className="text-gold">Eyes</em> Can See.</motion.h1>
        <p className="mt-6 max-w-md text-ivory/75">Every photograph holds an emotion. Every frame tells a story. We capture what words cannot express.</p>
        <div className="mt-8 flex flex-wrap gap-4"><Cta to="/portfolio" solid>Explore Portfolio</Cta><Cta to="/contact">Book a Session</Cta></div></div>
    </section>
    <section className="mx-auto max-w-[1600px] px-5 md:px-10 mt-32 grid md:grid-cols-2 gap-10 items-center">
      <Reveal><p className="eyebrow">The Lens</p><h2 className="h text-5xl md:text-7xl mt-4">We don't just capture moments.</h2>
        <p className="h text-3xl md:text-4xl mt-4 italic text-beige">We preserve the emotions behind them.</p></Reveal>
      <div className="h-[420px] md:h-[560px]"><Lazy3D /></div></section>
    <section className="mx-auto max-w-[1600px] px-5 md:px-10 mt-32">
      <p className="eyebrow mb-8">Selected Work</p>
      <div className="grid grid-cols-2 md:grid-cols-6 gap-3 md:gap-5">{categories.map((c, n) => (
        <Reveal key={c.slug} d={n * .05}><Link to={`/portfolio/${c.slug}`} className={`group relative block overflow-hidden ${n % 3 === 0 ? 'md:col-span-3' : 'md:col-span-3'}`}>
          <img src={c.photos[0].thumb} alt={c.photos[0].alt} loading="lazy" className="aspect-[2/3] w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
          <span className="absolute bottom-4 left-4 h text-3xl md:text-4xl">{c.name}</span></Link></Reveal>))}</div></section>
    <section className="text-center mt-32 px-5"><h2 className="h text-5xl md:text-7xl">Have a story worth capturing?</h2><div className="mt-8"><Cta to="/contact" solid>Enquire</Cta></div></section></>)
}
