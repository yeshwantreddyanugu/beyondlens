import { Suspense, lazy } from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import { categories } from './data/site'
const Home = lazy(() => import('./pages/Home')); const About = lazy(() => import('./pages/About'))
const Portfolio = lazy(() => import('./pages/Portfolio')); const Category = lazy(() => import('./pages/Category'))
const Stories = lazy(() => import('./pages/Stories').then(m => ({ default: m.Stories })))
const StoryDetails = lazy(() => import('./pages/Stories').then(m => ({ default: m.StoryDetails })))
const Services = lazy(() => import('./pages/Services')); const Contact = lazy(() => import('./pages/Contact'))
export default function App() {
  return (<Suspense fallback={<div className="h-screen bg-ink" />}><Routes><Route element={<Layout />}>
    <Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/portfolio" element={<Portfolio />} />
    {categories.map(c => <Route key={c.slug} path={`/portfolio/${c.slug}`} element={<Category slug={c.slug} />} />)}
    <Route path="/stories" element={<Stories />} /><Route path="/stories/:slug" element={<StoryDetails />} />
    <Route path="/services" element={<Services />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<Navigate to="/" replace />} /></Route></Routes></Suspense>)
}
