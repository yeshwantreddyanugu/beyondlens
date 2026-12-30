import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import type { Photo } from '../data/site'
export const Reveal = ({ children, d = 0 }: { children: ReactNode; d?: number }) => (
  <motion.div initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: .9, delay: d, ease: [.2, .7, .2, 1] }}>{children}</motion.div>)
export const Img = ({ p, eager = false, className = '' }: { p: Photo; eager?: boolean; className?: string }) => (
  <img src={p.src} width={p.w} height={p.h} alt={p.alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async"
    className={`bg-char object-cover ${className}`} style={{ aspectRatio: `${p.w}/${p.h}` }} />)
export const Cta = ({ to, children, solid = false }: { to: string; children: ReactNode; solid?: boolean }) => (
  <Link to={to} className={`inline-block px-7 py-3 text-xs uppercase tracking-[.25em] border transition-colors ${solid ? 'bg-gold text-ink border-gold hover:bg-ivory' : 'border-ivory/40 hover:border-gold hover:text-gold'}`}>{children}</Link>)
export const Logo = ({ className = '', light = false }: { className?: string; light?: boolean }) => (
  <img src={light ? '/images/logo/logo-light.png' : '/images/logo/logo-dark.png'} alt="BeyondLensz" width={648} height={223} className={`h-11 md:h-14 w-auto ${className}`} />)
