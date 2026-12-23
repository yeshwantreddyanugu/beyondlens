import { Link, Navigate, useParams } from 'react-router-dom'
import { stories } from '../data/site'
import { Cta, Img, Reveal } from '../components/Bits'
import { Gallery } from '../components/Lightbox'
import { useSeo } from '../hooks/useSeo'
export function Stories() {
  useSeo('Stories', 'Photography stories and selected projects from BeyondLensz.')
  return (<div className="pt-36 mx-auto max-w-[1400px] px-5 md:px-10"><p className="eyebrow">Stories</p><h1 className="h text-6xl md:text-9xl mt-4">Told in Light</h1>
    <div className="mt-20 space-y-24">{stories.map((s, n) => (<Reveal key={s.slug}><Link to={`/stories/${s.slug}`} className={`group grid md:grid-cols-2 gap-8 items-center ${n % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
      <div className="overflow-hidden"><Img p={s.photos[0]} className="w-full transition-transform duration-1000 group-hover:scale-105" /></div>
      <div><p className="eyebrow">{s.category}{s.date ? ` · ${s.date}` : ''}</p><h2 className="h text-5xl md:text-7xl mt-3">{s.title}</h2><p className="text-ivory/70 mt-4">{s.blurb}</p><p className="mt-6 text-xs tracking-[.25em] uppercase group-hover:text-gold">Explore Story →</p></div></Link></Reveal>))}</div></div>)
}
export function StoryDetails() {
  const { slug } = useParams(); const s = stories.find(x => x.slug === slug)
  useSeo(s?.title ?? 'Story', s?.blurb ?? '')
  if (!s) return <Navigate to="/stories" replace />
  return (<div>
    <div className="relative h-[80vh]"><Img p={s.photos[0]} eager className="h-full w-full" /><div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
      <div className="absolute bottom-12 px-5 md:px-10"><p className="eyebrow">{s.category}</p><h1 className="h text-6xl md:text-9xl">{s.title}</h1></div></div>
    <div className="mx-auto max-w-2xl px-5 mt-16 space-y-6 text-lg text-ivory/80">{s.text.map(t => <p key={t}>{t}</p>)}</div>
    <div className="mx-auto max-w-[1400px] px-5 md:px-10 mt-16"><Gallery photos={s.photos} /></div>
    <div className="mx-auto max-w-[1400px] px-5 md:px-10 mt-24"><p className="eyebrow mb-4">Related stories</p>
      <div className="flex gap-6 flex-wrap">{stories.filter(x => x.slug !== s.slug).map(r => <Link key={r.slug} to={`/stories/${r.slug}`} className="h text-3xl hover:text-gold">{r.title} →</Link>)}</div></div>
    <div className="text-center mt-20"><Cta to="/contact" solid>Enquire</Cta></div></div>)
}
