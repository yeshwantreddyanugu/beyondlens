import { Img, Reveal, Cta } from '../components/Bits'
import { folder, one } from '../data/site'
import { Gallery } from '../components/Lightbox'
import { useSeo } from '../hooks/useSeo'

export default function About() {
  useSeo(
    'About Bhaskar Reddy',
    'Meet Bhaskar Reddy, a Hyderabad-based photographer and the person behind Beyondlensz.'
  )

  return (
    <div className="pt-36 mx-auto max-w-[1400px] px-5 md:px-10">

      {/* Page Heading */}
      <p className="eyebrow">About</p>

      <h1 className="h text-6xl md:text-9xl mt-4">
        Every Frame Has a Story. We Go Beyond the Frame.
      </h1>

      {/* About Section */}
      <div className="grid md:grid-cols-12 gap-10 mt-24">

        {/* Photographer Image */}
        <div className="md:col-span-5">
          <Img
            p={one(
              'about/yash.webp',
              'Portrait of Bhaskar Reddy, photographer'
            )}
            className="w-full"
          />
        </div>

        {/* About Content */}
        <div className="md:col-span-6 md:col-start-7 md:mt-32 space-y-6 text-ivory/80 leading-relaxed">

          <Reveal>

            <h2 className="h text-4xl text-ivory">
              Hi, I'm Bhaskar Reddy.
            </h2>

            <p className="mt-6">
              A photographer based in Hyderabad, I'm the person
              behind Beyondlensz.
            </p>

            <p className="mt-6">
              Fell in love with photography because of what a
              single still frame can hold. You don't need hours
              to remember how a day felt sometimes one honest
              photograph brings back the whole room, the nerves
              before a ceremony, the burst of laughter across
              a crowded mandap, or the quiet glance nobody
              else noticed.
            </p>

            <p className="mt-6">
              To turn that instinct into a disciplined craft,
              I pursued a Bachelor of Fine Arts (BFA) in
              Photography at Sri Venkateshvara College.
              There, I learned to read light, build a frame
              with purpose, and trust patience over guesswork.
            </p>

            <p className="mt-6">
              After college, I spent time sharpening my eye
              on real assignments working as a photographer
              at Infinitum Media, photographing candid weddings
              and commercial projects by my own, and completing
              an internship at Good Storied.
            </p>

            <p className="mt-6">
              Each shoot taught me how to stay calm when
              moments move fast and how to spot the photograph
              before it disappears.
            </p>

            <p className="mt-6">
              That journey led me to start Beyondlensz.
              My entire focus is on still photography nothing
              splits my attention from the moment right in
              front of the lens.
            </p>

            <p className="mt-6">
              I cover weddings, pre-wedding shoots,
              engagements, portraits, and commercial
              assignments.
            </p>

            <p className="mt-6">
              Whether I'm moving quietly through a family
              celebration or lighting a clean commercial
              shot, I keep things relaxed so you never feel
              stiff or overly posed.
            </p>

            <p className="mt-6">
              Good photographs don't come from forcing a
              smile. They come from trusting the moment
              and clicking at the right second.
            </p>

          </Reveal>

        </div>
      </div>

      {/* Behind the Scenes Gallery */}
      <section className="mt-32">

        <p className="eyebrow mb-6">
          Behind the scenes &amp; personal work
        </p>

        <Gallery
          photos={folder(
            'about/gallery',
            'Behind the scenes'
          )}
        />

      </section>

      {/* Contact Button */}
      <div className="text-center mt-24">

        <Cta to="/contact" solid>
          Let's talk
        </Cta>

      </div>

    </div>
  )
}
