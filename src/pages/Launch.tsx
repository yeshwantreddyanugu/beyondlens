import { useEffect, useState } from 'react'
import { Instagram, Mail, Phone } from 'lucide-react'
import { site } from '../data/site'
import { useSeo } from '../hooks/useSeo'

const EMAIL = 'beyondlensess@gmail.com'
const PHONE = '9000145405'
const pad = (n: number): string => String(n).padStart(2, '0')

function useCountdown(target: number) {
  const [left, setLeft] = useState(() => Math.max(0, target - Date.now()))
  useEffect(() => {
    const t = setInterval(() => {
      const v = Math.max(0, target - Date.now())
      setLeft(v)
      if (v === 0) window.location.reload()
    }, 1000)
    return () => clearInterval(t)
  }, [target])
  const s = Math.floor(left / 1000)
  return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 }
}

export default function Launch({ target }: { target: number }) {
  useSeo('Launching Soon', 'BeyondLensz is launching soon.')
  const c = useCountdown(target)
  useEffect(() => {
    const prev = document.documentElement.style.background
    document.documentElement.style.background = '#f8f5ee'
    return () => { document.documentElement.style.background = prev }
  }, [])
  const units: [string, number][] = [['Days', c.days], ['Hours', c.hours], ['Minutes', c.minutes], ['Seconds', c.seconds]]
  return (
    <main className="min-h-screen flex flex-col items-center justify-between px-6 py-12 text-center bg-[#f8f5ee] text-[#4a4a4a]">
      <div />
      <div className="w-full max-w-xl">
        <img src="/images/logo/logo-dark.png" alt="BeyondLensz" width={648} height={223} className="mx-auto w-64 sm:w-80 h-auto" />
        <h1 className="font-serif text-5xl sm:text-6xl mt-12">Launching soon.</h1>
        <p className="mt-4 text-[#4a4a4a]/70">Something beautiful is on its way.</p>
        <div className="mt-10 grid grid-cols-4 gap-3 sm:gap-6" role="timer" aria-label="Time left until launch">
          {units.map(([label, v]) => (
            <div key={label} className="border border-[#4a4a4a]/20 py-5">
              <p className="font-serif text-4xl sm:text-6xl tabular-nums">{pad(v)}</p>
              <p className="mt-2 text-[.6rem] sm:text-xs uppercase tracking-[.25em] text-[#4a4a4a]/60">{label}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-xs uppercase tracking-[.3em] text-[#8a6f3a]">1 January 2027</p>
      </div>
      <div className="mt-14 flex flex-col items-center gap-4 text-sm text-[#4a4a4a]/70">
        <div className="flex gap-7">
          <a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-[#8a6f3a]"><Instagram size={22} /></a>
          <a href={`mailto:${EMAIL}`} aria-label="Email" className="hover:text-[#8a6f3a]"><Mail size={22} /></a>
          <a href={`tel:+91${PHONE}`} aria-label="Call" className="hover:text-[#8a6f3a]"><Phone size={22} /></a>
        </div>
        <p>© {new Date().getFullYear()} BeyondLensz</p>
      </div>
    </main>
  )
}