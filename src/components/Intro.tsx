import { motion } from 'framer-motion'
import { categories } from '../data/site'
import type { Photo } from '../data/site'
const tiles: Photo[] = categories.flatMap(c => c.photos.slice(0, 3)).slice(0, 14)
// 15 cells: the centre cell (index 7) holds the logo and the STEP IN button, for both the 5x3 and 3x5 layouts.
export default function Intro({ onEnter }: { onEnter: () => void }) {
  const cells: (Photo | null)[] = [...tiles.slice(0, 7), null, ...tiles.slice(7, 14)]
  return (
    <motion.div className="fixed inset-0 z-[300] grid grid-cols-3 grid-rows-5 overflow-hidden bg-ink md:grid-cols-5 md:grid-rows-3"
      exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: .9, ease: [.4, 0, .2, 1] }}>
      {cells.map((p, i) => p ? (
        <motion.img key={p.src} src={p.thumb} alt="" width={p.w} height={p.h} loading={i < 6 ? 'eager' : 'lazy'} decoding="async"
          className="h-full min-h-0 w-full min-w-0 object-cover" initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: i * .06 }} />
      ) : (
        <div key="center" className="flex min-h-0 flex-col items-center justify-center gap-5 bg-char px-3 text-center">
          <img src="/images/logo/logo-purple.png" alt="BeyondLensz" width={648} height={223} className="h-auto w-28 md:w-44" />
          <button autoFocus onClick={onEnter} className="rounded-full bg-ivory px-7 py-3 font-serif text-sm tracking-[.2em] text-ink transition-colors hover:bg-gold md:text-lg">STEP IN</button>
        </div>
      ))}
    </motion.div>)
}
