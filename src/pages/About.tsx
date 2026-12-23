import { Img, Reveal, Cta } from '../components/Bits'
import { folder, one } from '../data/site'
import { Gallery } from '../components/Lightbox'
import { useSeo } from '../hooks/useSeo'
export default function About() {
  useSeo('About Yash', 'Meet Yash, the photographer behind BeyondLens, and the philosophy of visual storytelling.')
  return (<div className="pt-36 mx-auto max-w-[1400px] px-5 md:px-10">
    <p className="eyebrow">About</p><h1 className="h text-6xl md:text-9xl mt-4">Every Frame Has a Story. We Go Beyond the Frame.</h1>
    <div className="grid md:grid-cols-12 gap-10 mt-24">
      <div className="md:col-span-5"><Img p={one('about/yash.webp', 'Portrait of Yash, photographer')} className="w-full" /></div>
      <div className="md:col-span-6 md:col-start-7 md:mt-32 space-y-6 text-ivory/80 leading-relaxed"><Reveal>
        <h2 className="h text-4xl text-ivory">Hello, I'm Yash.</h2>
        <p className="mt-6">BeyondLensz is my way of looking past the pose and into the feeling. I believe a photograph should be remembered for what it made you feel, not only what it showed.</p>
        <p className="mt-6">My approach is quiet and observant: natural light, honest moments and a patient eye for the in-between seconds.</p></Reveal></div></div>
    <section className="mt-32"><p className="eyebrow mb-6">Behind the scenes &amp; personal work</p><Gallery photos={folder('about/gallery', 'Behind the scenes')} /></section>
    <div className="text-center mt-24"><Cta to="/contact" solid>Let's talk</Cta></div></div>)
}
