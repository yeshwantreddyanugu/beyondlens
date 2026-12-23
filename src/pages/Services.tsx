import { Link } from 'react-router-dom'
import { services } from '../data/site'
import { Img, Reveal } from '../components/Bits'
import { useSeo } from '../hooks/useSeo'
export default function Services() {
  useSeo('Services', 'Wedding, pre-wedding, couple, portrait, event, fashion, product photography and cinematic videography by BeyondLensz.')
  return (<div className="pt-36 mx-auto max-w-[1400px] px-5 md:px-10"><p className="eyebrow">Services</p><h1 className="h text-6xl md:text-9xl mt-4">What We Create</h1>
    <ol className="mt-20 space-y-16">{services.map((s, n) => (<li key={s.name}><Reveal><div className="grid md:grid-cols-12 gap-6 items-center border-t border-ivory/15 pt-8">
      <span className="md:col-span-1 eyebrow">0{n + 1}</span>
      <div className="md:col-span-6"><h2 className="h text-4xl md:text-6xl">{s.name}</h2><p className="text-ivory/70 mt-4 max-w-md">{s.blurb}</p>
        <Link to={`/contact?type=${encodeURIComponent(s.name)}`} className="inline-block mt-6 text-xs uppercase tracking-[.25em] text-gold border-b border-gold pb-1">Enquire Now</Link></div>
      <div className="md:col-span-4 md:col-start-9"><Img p={s.photo} className="w-full max-h-96" /></div></div></Reveal></li>))}</ol></div>)
}
