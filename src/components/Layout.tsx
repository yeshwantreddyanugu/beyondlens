import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Instagram, Phone, Mail, MessageCircle } from 'lucide-react'
import { nav, site } from '../data/site'
import { Logo } from './Bits'
export default function Layout() {
  const [scrolled, setS] = useState(false); const [open, setOpen] = useState(false); const loc = useLocation()
  useEffect(() => { const f = () => setS(window.scrollY > 40); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [])
  useEffect(() => setOpen(false), [loc.pathname])
  const wa = `https://wa.me/${site.phoneRaw}?text=${encodeURIComponent('Hi Yash, I found BeyondLensz and would like to enquire about a photography session.')}`
  return (<>
    <a href="#main" className="sr-only focus:not-sr-only fixed z-[200] top-2 left-2 bg-gold text-ink p-2">Skip to content</a>
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled || open ? 'bg-ink/85 backdrop-blur py-3' : 'py-6'}`}>
      <div className="mx-auto max-w-[1600px] px-5 md:px-10 flex items-center justify-between">
        <Link to="/" aria-label="BeyondLens home"><Logo className="text-sm md:text-base" /></Link>
        <nav aria-label="Primary" className="hidden md:flex gap-9 text-[.7rem] uppercase tracking-[.25em]">
          {nav.map(([n, p]) => <NavLink key={p} to={p} end={p === '/'} className={({ isActive }) => `hover:text-gold transition-colors ${isActive ? 'text-gold' : ''}`}>{n}</NavLink>)}</nav>
        <button className="md:hidden p-2" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div>
      <AnimatePresence>{open && <motion.nav aria-label="Mobile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="md:hidden fixed inset-0 top-[60px] bg-ink flex flex-col justify-center gap-6 px-8 h-screen">
        {nav.map(([n, p], i) => <motion.div key={p} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * .05 }}><Link to={p} className="h text-5xl">{n}</Link></motion.div>)}</motion.nav>}</AnimatePresence>
    </header>
    <AnimatePresence mode="wait"><motion.main id="main" key={loc.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .35 }}><Outlet /></motion.main></AnimatePresence>
    <footer className="border-t border-ivory/10 mt-32 px-5 md:px-10 py-16">
      <div className="mx-auto max-w-[1600px] grid md:grid-cols-3 gap-12">
        <div><Logo className="text-lg" /><p className="mt-4 text-ivory/60 text-sm">{site.tagline}</p></div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-2 text-sm text-ivory/70">{nav.map(([n, p]) => <Link key={p} to={p} className="hover:text-gold">{n}</Link>)}</nav>
        <div className="space-y-2 text-sm text-ivory/70">
          <a className="flex gap-2 hover:text-gold" href={`tel:${site.phone.replace(/\s/g, '')}`}><Phone size={16} />{site.phone}</a>
          <a className="flex gap-2 hover:text-gold" href={`mailto:${site.email}`}><Mail size={16} />{site.email}</a>
          <a className="flex gap-2 hover:text-gold" href={site.instagram} target="_blank" rel="noreferrer"><Instagram size={16} />Instagram</a>
          <a className="flex gap-2 hover:text-gold" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={16} />WhatsApp</a></div></div>
      <p className="h text-3xl md:text-5xl text-center mt-20 italic text-beige">{site.closing}</p>
      <p className="text-center text-xs text-ivory/40 mt-10">© {new Date().getFullYear()} BeyondLensz. All rights reserved.</p>
    </footer></>)
}
