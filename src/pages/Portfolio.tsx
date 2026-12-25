import { Link } from 'react-router-dom'
import { categories, extraCategories, extraCover } from '../data/site'
import { Img, Reveal } from '../components/Bits'
import { useSeo } from '../hooks/useSeo'
export default function Portfolio() {
  useSeo('Portfolio', 'Browse BeyondLensz photography across weddings, pre-weddings, portraits, couples, events and fashion.')
  return (<div className="pt-36 mx-auto max-w-[1600px] px-5 md:px-10">
    <p className="eyebrow">Portfolio</p><h1 className="h text-6xl md:text-9xl mt-4">The Work</h1>
    <div className="mt-16 grid md:grid-cols-12 gap-4 md:gap-6">{categories.map((c, n) => (
      <Reveal key={c.slug}><Link to={`/portfolio/${c.slug}`} className={`group block relative overflow-hidden md:col-span-6 ${n % 2 ? 'md:mt-24' : ''}`}>
        <Img p={c.photos[0]} className="w-full transition-all duration-1000 group-hover:scale-105 group-hover:brightness-75" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-6 pt-16 text-white"><p className="text-xs tracking-[.3em] text-white/80">0{n + 1}</p><h2 className="h text-4xl md:text-6xl">{c.name}</h2></div></Link></Reveal>))}</div>
    <p className="eyebrow mt-24 mb-6">Also</p>
    <div className="flex gap-4 overflow-x-auto pb-4">{extraCategories.map(n => (<div key={n} className="relative shrink-0 w-72"><Img p={extraCover(n)} className="w-full" /><span className="absolute bottom-3 left-3 h text-3xl text-white drop-shadow">{n}</span></div>))}</div>
    <p className="text-ivory/50 text-sm mt-3">Travel and Cinematic pages coming soon.</p></div>)
}
