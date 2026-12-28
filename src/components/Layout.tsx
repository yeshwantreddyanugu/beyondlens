import { Suspense, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, X, Instagram, Phone, Mail, MessageCircle } from 'lucide-react'
import { nav, site } from '../data/site'
import { social } from '../data/social'
import { Logo } from './Bits'
export default function Layout() {
  const [scrolled, setS] = useState(false); const [open, setOpen] = useState(false); const loc = useLocation()
  const isHome = loc.pathname === '/'
  useEffect(() => { const f = () => setS(window.scrollY > 40); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [])
  useEffect(() => setOpen(false), [loc.pathname])
  // The Home page never scrolls; other pages scroll normally (locked only while the menu is open).
  useEffect(() => { document.documentElement.style.overflow = isHome || open ? 'hidden' : ''; return () => { document.documentElement.style.overflow = '' } }, [isHome, open])
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [open])
  const link = 'flex items-center gap-3 hover:text-gold transition-colors'
  return (<>
    <a href="#main" className="sr-only focus:not-sr-only fixed z-[200] top-2 left-2 bg-gold text-ink p-2">Skip to content</a>
    {!isHome && <header className={`fixed inset-x-0 top-0 z-[70] transition-all duration-500 ${scrolled || open ? 'bg-ink/90 py-3 backdrop-blur' : 'py-6'}`}>
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 md:px-10">
        <Link to="/" aria-label="BeyondLensz home"><Logo /></Link>
        <nav aria-label="Primary" className="hidden gap-9 text-[.7rem] uppercase tracking-[.25em] md:flex">
          {nav.map(([n, p]) => <NavLink key={p} to={p} end={p === '/'} className={({ isActive }) => `transition-colors hover:text-gold ${isActive ? 'text-gold' : ''}`}>{n}</NavLink>)}</nav>
        <button className="p-2 md:hidden" aria-label="Menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div></header>}
    {!isHome && open && (
      <motion.nav id="mobile-menu" aria-label="Mobile" className="fixed inset-0 z-[60] flex flex-col justify-center gap-5 bg-ink px-8 md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .3 }}>
        {nav.map(([n, p], i) => <motion.div key={p} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * .05 }}><Link to={p} onClick={() => setOpen(false)} className="h text-5xl">{n}</Link></motion.div>)}
      </motion.nav>)}
    <motion.main id="main" key={loc.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .35 }}><Suspense fallback={null}><Outlet /></Suspense></motion.main>
    {!isHome && <footer className="mt-32 border-t border-ivory/10 px-5 py-16 md:px-10">
      <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-3">
        <div><Logo /><p className="mt-4 text-sm text-ivory/60">{site.tagline}</p></div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-2 text-sm text-ivory/70">{nav.map(([n, p]) => <Link key={p} to={p} className="hover:text-gold">{n}</Link>)}</nav>
        <div className="space-y-2 text-sm text-ivory/70">
          <a className={link} href={`tel:${site.phone.replace(/\s/g, '')}`}><Phone size={16} />{site.phone}</a>
          <a className={link} href={social.email}><Mail size={16} />{site.email}</a>
          <a className={link} href={social.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={16} />Instagram</a>
          <a className={link} href={social.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} />WhatsApp</a></div></div>
      <p className="h mt-20 text-center text-3xl italic text-beige md:text-5xl">{site.closing}</p>
      <p className="mt-10 text-center text-xs text-ivory/40">© {new Date().getFullYear()} BeyondLensz. All rights reserved.</p>
    </footer>}</>)
}
