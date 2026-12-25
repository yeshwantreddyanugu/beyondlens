import { Suspense, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Instagram, Phone, Mail, MessageCircle } from 'lucide-react'
import { nav, site } from '../data/site'
import { Logo } from './Bits'
export default function Layout() {
  const [scrolled, setS] = useState(false); const [open, setOpen] = useState(false); const loc = useLocation()
  const isHome = loc.pathname === '/'
  useEffect(() => { const f = () => setS(window.scrollY > 40); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [])
  useEffect(() => setOpen(false), [loc.pathname])
  // The Home page never scrolls; other pages scroll normally (locked only while the menu is open).
  useEffect(() => { document.documentElement.style.overflow = isHome || open ? 'hidden' : ''; return () => { document.documentElement.style.overflow = '' } }, [isHome, open])
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [open])
  const wa = `https://wa.me/${site.phoneRaw}?text=${encodeURIComponent('Hi Yash, I found BeyondLensz and would like to enquire about a photography session.')}`
  const link = 'flex items-center gap-3 hover:text-gold transition-colors'
  return (<>
    <a href="#main" className="sr-only focus:not-sr-only fixed z-[200] top-2 left-2 bg-gold text-ink p-2">Skip to content</a>
    <header className={`fixed top-0 inset-x-0 z-[70] transition-all duration-500 ${scrolled && !isHome ? 'bg-ink/90 backdrop-blur py-3' : 'bg-gradient-to-b from-ink/80 to-transparent py-5'}`}>
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 md:px-10">
        <Link to="/" aria-label="BeyondLensz home"><Logo /></Link>
        <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-menu" className="px-2 py-2 text-xs uppercase tracking-[.35em] hover:text-gold">{open ? 'Close' : 'Menu'}</button>
      </div>
    </header>
    {open && (
      <motion.nav id="site-menu" aria-label="Main menu" className="fixed inset-0 z-[60] overflow-y-auto bg-ink" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .4 }}>
        <div className="flex min-h-full flex-col justify-center gap-12 px-8 py-28 md:flex-row md:items-center md:justify-between md:px-20">
          <ul className="space-y-1 md:space-y-3">{nav.map(([n, p], i) => (
            <motion.li key={p} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .1 + i * .06, duration: .6 }}>
              <NavLink to={p} end={p === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `h block text-5xl transition-colors hover:text-gold md:text-8xl ${isActive ? 'italic text-gold' : ''}`}>{n}</NavLink></motion.li>))}</ul>
          <div className="space-y-3 text-sm text-beige">
            <a className={link} href={`tel:${site.phone.replace(/\s/g, '')}`}><Phone size={16} />{site.phone}</a>
            <a className={link} href={`mailto:${site.email}`}><Mail size={16} />{site.email}</a>
            <a className={link} href={site.instagram} target="_blank" rel="noreferrer"><Instagram size={16} />Instagram</a>
            <a className={link} href={wa} target="_blank" rel="noreferrer"><MessageCircle size={16} />WhatsApp</a></div></div>
      </motion.nav>)}
    <motion.main id="main" key={loc.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .35 }}><Suspense fallback={null}><Outlet /></Suspense></motion.main>
    {!isHome && <footer className="mt-32 border-t border-ivory/15 px-5 py-16 md:px-10">
      <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-3">
        <div><Logo /><p className="mt-4 text-sm text-beige">{site.tagline}</p></div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-2 text-sm text-beige">{nav.map(([n, p]) => <Link key={p} to={p} className="hover:text-gold">{n}</Link>)}</nav>
        <div className="space-y-2 text-sm text-beige">
          <a className={link} href={`tel:${site.phone.replace(/\s/g, '')}`}><Phone size={16} />{site.phone}</a>
          <a className={link} href={`mailto:${site.email}`}><Mail size={16} />{site.email}</a>
          <a className={link} href={site.instagram} target="_blank" rel="noreferrer"><Instagram size={16} />Instagram</a>
          <a className={link} href={wa} target="_blank" rel="noreferrer"><MessageCircle size={16} />WhatsApp</a></div></div>
      <p className="h mt-20 text-center text-3xl italic md:text-5xl">{site.closing}</p>
      <p className="mt-10 text-center text-xs text-beige">© {new Date().getFullYear()} BeyondLensz. All rights reserved.</p>
    </footer>}</>)
}
