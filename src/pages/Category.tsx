import { Navigate } from 'react-router-dom'
import { categories } from '../data/site'
import { Gallery } from '../components/Lightbox'
import { Cta, Img, Reveal } from '../components/Bits'
import { useSeo } from '../hooks/useSeo'
export default function Category({ slug }: { slug: string }) {
  const c = categories.find(x => x.slug === slug)
  useSeo(c?.name ?? 'Portfolio', c?.intro ?? '')
  if (!c) return <Navigate to="/portfolio" replace />
  return (<div className="pt-36 mx-auto max-w-[1600px] px-5 md:px-10">
    <p className="eyebrow">Portfolio</p><h1 className="h text-7xl md:text-[11rem] mt-4">{c.name}</h1>
    <p className="max-w-lg text-ivory/70 mt-6 text-lg">{c.intro}</p>
    <Reveal><Img p={c.photos[1]} eager className="w-full mt-16 max-h-[85vh]" /></Reveal>
    <div className="mt-16"><Gallery photos={c.photos} /></div>
    <div className="text-center mt-24"><Cta to="/contact" solid>Enquire about {c.name}</Cta></div></div>)
}
