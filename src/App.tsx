import { Suspense, lazy, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Route, Routes, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Intro from './components/Intro'
import { categories } from './data/site'
const Launch = lazy(() => import('./pages/Launch'))
const Home = lazy(() => import('./pages/Home')); const About = lazy(() => import('./pages/About'))
const Portfolio = lazy(() => import('./pages/Portfolio')); const Category = lazy(() => import('./pages/Category'))
const Stories = lazy(() => import('./pages/Stories').then(m => ({ default: m.Stories })))
const StoryDetails = lazy(() => import('./pages/Stories').then(m => ({ default: m.StoryDetails })))
const Services = lazy(() => import('./pages/Services')); const Contact = lazy(() => import('./pages/Contact'))

const launchAt = new Date((import.meta.env.VITE_LAUNCH_DATE as string | undefined) ?? '2027-01-01T11:00:00+05:30')
const PREVIEW_WORD = 'beyondlensz-preview' // change this to your own secret word
const isPreview = (): boolean => {
  try {
    if (new URLSearchParams(window.location.search).get('preview') === PREVIEW_WORD) sessionStorage.setItem('bl-preview', '1')
    return sessionStorage.getItem('bl-preview') === '1'
  } catch { return false }
}
// The intro shows on a visit that starts at the Home address; direct links to other pages skip it.
const introSeen = (): boolean => {
  try { return sessionStorage.getItem('bl-entered') === '1' || window.location.pathname !== '/' } catch { return window.location.pathname !== '/' }
}

export default function App() {
  const [entered, setEntered] = useState(introSeen)
  if (Date.now() < launchAt.getTime() && !isPreview() && !import.meta.env.DEV) {
    return <Suspense fallback={<div className="h-screen bg-ink" />}><Launch target={launchAt.getTime()} /></Suspense>
  }
  const enter = () => { try { sessionStorage.setItem('bl-entered', '1') } catch { /* storage unavailable */ } setEntered(true) }
  return (
    <AnimatePresence mode="wait">
      {!entered ? <Intro key="intro" onEnter={enter} /> : (
        <motion.div key="site" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .9 }}>
          <Suspense fallback={<div className="h-screen bg-ink" />}><Routes><Route element={<Layout />}>
            <Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/portfolio" element={<Portfolio />} />
            {categories.map(c => <Route key={c.slug} path={`/portfolio/${c.slug}`} element={<Category slug={c.slug} />} />)}
            <Route path="/stories" element={<Stories />} /><Route path="/stories/:slug" element={<StoryDetails />} />
            <Route path="/services" element={<Services />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<Navigate to="/" replace />} /></Route></Routes></Suspense>
        </motion.div>)}
    </AnimatePresence>)
}
