// import { Suspense, lazy, useEffect, useRef, useState } from 'react'
// import { useReduced } from '../hooks/useReduced'
// const Scene = lazy(() => import('./Scene3D'))
// // Mounts the WebGL scene only when visible, on capable, non-reduced-motion devices; unmounts when offscreen to stop rendering.
// export default function Lazy3D() {
//   const ref = useRef<HTMLDivElement>(null); const [on, setOn] = useState(false); const reduced = useReduced()
//   const ok = !reduced && window.matchMedia('(min-width:768px)').matches
//   useEffect(() => { const el = ref.current; if (!el || !ok) return
//     const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: '100px' }); io.observe(el); return () => io.disconnect() }, [ok])
//   return (<div ref={ref} className="h-full w-full">{on && ok ? <Suspense fallback={null}><Scene /></Suspense> :
//     <div className="h-full w-full grid place-items-center" aria-hidden="true"><div className="h-40 w-40 rounded-full border border-gold/60 grid place-items-center"><div className="h-16 w-16 rounded-full bg-gold/70" /></div></div>}</div>)
// }



import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { useReduced } from '../hooks/useReduced'
const Scene = lazy(() => import('./Scene3D'))
// Mounts the WebGL scene only when visible, on capable, non-reduced-motion devices; otherwise shows the logo.
export default function Lazy3D() {
  const ref = useRef<HTMLDivElement>(null); const [on, setOn] = useState(false); const reduced = useReduced()
  const ok = !reduced && window.matchMedia('(min-width:768px)').matches
  useEffect(() => { const el = ref.current; if (!el || !ok) return
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: '100px' }); io.observe(el); return () => io.disconnect() }, [ok])
  return (<div ref={ref} className="h-full w-full">{on && ok ? <Suspense fallback={null}><Scene /></Suspense> :
    <div className="h-full w-full grid place-items-center">
      <img src="/images/logo/logo-light.png" alt="BeyondLensz" width={648} height={223} loading="lazy" className="w-64 md:w-96 h-auto opacity-90" />
    </div>}</div>)
}