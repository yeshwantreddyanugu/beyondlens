import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { categories } from '../data/site'
import type { Photo } from '../data/site'
import { Gallery } from '../components/Lightbox'
import { Cta } from '../components/Bits'
import { useSeo } from '../hooks/useSeo'
const mixAll = (): Photo[] => {
  const out: Photo[] = []; const max = Math.max(0, ...categories.map(c => c.photos.length))
  for (let i = 0; i < max; i++) for (const c of categories) if (c.photos[i]) out.push(c.photos[i])
  return out
}
export default function Portfolio() {
  useSeo('Portfolio', 'Browse BeyondLensz photography across weddings, portraits, couples, events and more.')
  const [params, setParams] = useSearchParams()
  const active = params.get('cat') ?? 'all'
  const all = useMemo(mixAll, [])
  const current = categories.find(c => c.slug === active)
  const photos = current ? current.photos : all
  const tabs = [{ slug: 'all', name: 'All Work' }, ...categories.map(c => ({ slug: c.slug, name: c.name }))]
  return (<div className="mx-auto max-w-[1600px] px-5 pt-36 md:px-10">
    <p className="eyebrow">Portfolio</p><h1 className="h mt-4 text-6xl md:text-9xl">The Work</h1>
    <p className="mt-6 max-w-md text-ivory/70">{current ? current.intro : 'Moments, emotions and stories, gathered in one place.'}</p>
    <div role="group" aria-label="Filter by category" className="-mx-5 mt-12 flex gap-8 overflow-x-auto px-5 pb-3 md:mx-0 md:px-0">
      {tabs.map(t => (<button key={t.slug} aria-pressed={active === t.slug || (t.slug === 'all' && !current)} onClick={() => setParams(t.slug === 'all' ? {} : { cat: t.slug })}
        className={`shrink-0 border-b pb-2 text-[.7rem] uppercase tracking-[.3em] transition-colors ${(t.slug === 'all' && !current) || t.slug === active ? 'border-gold text-gold' : 'border-transparent text-ivory/60 hover:text-ivory'}`}>{t.name}</button>))}
    </div>
    <div className="mt-10">{photos.length ? <Gallery key={active} photos={photos} /> : <p className="py-20 text-center text-ivory/60">Photographs coming soon.</p>}</div>
    <div className="mt-24 text-center"><Cta to="/contact" solid>Book a Session</Cta></div></div>)
}
