import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Photo } from '../data/site'
export function Gallery({ photos }: { photos: Photo[] }) {
  const [i, setI] = useState<number | null>(null)
  const x0 = useRef(0)
  const go = useCallback((d: number) => setI(v => v === null ? v : (v + d + photos.length) % photos.length), [photos.length])
  useEffect(() => {
    if (i === null) return
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setI(null); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
    window.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [i, go])
  return (<>
    <ul className="columns-2 md:columns-3 gap-3 md:gap-5 [&>li]:mb-3 md:[&>li]:mb-5">
      {photos.map((p, n) => (<li key={p.src} className="overflow-hidden break-inside-avoid">
        <button onClick={() => setI(n)} className="block w-full group cur" aria-label={`Open ${p.alt}`}>
          <img src={p.thumb} width={p.w} height={p.h} alt={p.alt} loading="lazy" decoding="async" className="w-full bg-char transition-transform duration-700 group-hover:scale-105" style={{ aspectRatio: `${p.w}/${p.h}` }} /></button></li>))}
    </ul>
    <AnimatePresence>{i !== null && (
      <motion.div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-[100] bg-ink/95 flex items-center justify-center"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onTouchStart={e => { x0.current = e.touches[0].clientX }} onTouchEnd={e => { const d = e.changedTouches[0].clientX - x0.current; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1) }}>
        <motion.img key={i} src={photos[i].src} alt={photos[i].alt} initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} className="max-h-[88vh] max-w-[92vw] object-contain" />
        <button onClick={() => setI(null)} aria-label="Close" className="absolute top-5 right-5 p-3"><X /></button>
        <button onClick={() => go(-1)} aria-label="Previous" className="absolute left-2 md:left-6 p-3"><ChevronLeft /></button>
        <button onClick={() => go(1)} aria-label="Next" className="absolute right-2 md:right-6 p-3"><ChevronRight /></button>
        <p className="absolute bottom-5 text-xs tracking-widest text-ivory/60">{i + 1} / {photos.length}</p>
      </motion.div>)}</AnimatePresence></>)
}
