import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Instagram,
  Youtube,
  MessageCircle,
  Mail,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import { folder } from '../data/site'
import { social } from '../data/social'
import { Logo } from '../components/Bits'
import { useSeo } from '../hooks/useSeo'

// Social links in the requested order
const links: {
  label: string
  href: string
  Icon: LucideIcon
  external: boolean
}[] = [
    {
      label: 'Instagram',
      href: social.instagram,
      Icon: Instagram,
      external: true,
    },
    {
      label: 'WhatsApp',
      href: social.whatsapp,
      Icon: MessageCircle,
      external: true,
    },
    {
      label: 'Email',
      href: social.email,
      Icon: Mail,
      external: false,
    },
    {
      label: 'YouTube',
      href: social.youtube,
      Icon: Youtube,
      external: true,
    },
  ]

// Existing animation
const rise = (d: number) => ({
  initial: {
    opacity: 0,
    y: 24,
  },
  animate: {
    opacity: 1,
    y: 0,
  },
  transition: {
    duration: 1,
    delay: d,
    ease: [.2, .7, .2, 1] as [
      number,
      number,
      number,
      number
    ],
  },
})

export default function Home() {
  useSeo(
    'Luxury Cinematic Photography',
    'BeyondLensz by Yash: timeless photography, heartfelt stories and beautiful memories captured with elegance.'
  )

  const hero = folder('hero', 'Cinematic photograph')[0]

  const mobile = folder(
    'hero-mobile',
    'Cinematic photograph'
  )[0]

  if (!hero) return null

  return (
    <section className="fixed inset-0 h-[100dvh] overflow-hidden bg-ink text-ivory">

      {/* HERO BACKGROUND */}
      <picture>
        {mobile && (
          <source
            media="(max-width: 767px)"
            srcSet={mobile.src}
          />
        )}

        <img
          src={hero.src}
          alt=""
          width={hero.w}
          height={hero.h}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </picture>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/70" />

      {/* MAIN CONTENT */}
      <div
        className="
          relative z-10
          flex h-full flex-col
          px-5
          pt-[max(1.25rem,env(safe-area-inset-top))]
          pb-[max(1.25rem,env(safe-area-inset-bottom))]
          sm:px-8
        "
      >

        {/* LOGO - TOP LEFT */}
        <motion.div
          {...rise(.2)}
          className="
            self-start
            origin-top-left
            scale-[0.85]
          "
        >
          <Logo />
        </motion.div>

        {/* CENTER HERO CONTENT */}
        <div
          className="
            flex flex-1 flex-col
            items-center justify-center
            text-center
          "
        >

          {/* SMALL HEADING */}
          <motion.p
            {...rise(.4)}
            className="
              text-[.65rem]
              uppercase
              tracking-[.4em]
              text-beige
              sm:text-xs
            "
          >
            Capturing moments that last forever
          </motion.p>

          {/* MAIN HEADING */}
          <motion.h1
            {...rise(.6)}
            className="
              h mt-5
              text-[clamp(2.4rem,min(10vw,11vh),6.5rem)]
            "
          >
            Every Moment Has
            <br />
            a <em className="text-beige">Story</em> to Tell
          </motion.h1>

          {/* DESCRIPTION */}
          <motion.p
            {...rise(.8)}
            className="
              mt-5
              max-w-md
              text-sm
              text-ivory/80
              sm:text-base
            "
          >
            Timeless photography, heartfelt stories,
            and beautiful memories captured with elegance.
          </motion.p>

        </div>

        {/* BOTTOM CONTENT */}
        <div
          className="
            flex flex-col
            items-center
            gap-5
            sm:gap-6
          "
        >

          {/* EXPLORE PORTFOLIO BUTTON */}
          {/* EXPLORE PORTFOLIO BUTTON */}
          <div className="-translate-y-24">
            <motion.div {...rise(1)}>
              <Link
                to="/portfolio"
                className="
                 inline-block
                 border border-ivory/60
                 bg-white/5
        px-8 py-3.5
        text-[.7rem]
        uppercase
        tracking-[.35em]
        text-ivory
        backdrop-blur-sm
        transition-colors
        duration-500
        hover:bg-ivory/15
        hover:text-beige
      "
              >
                Explore Portfolio
              </Link>
            </motion.div>
          </div>

          {/* SOCIAL MEDIA LINKS */}
          <motion.ul
            {...rise(1.2)}
            className="
              flex
              flex-wrap
              items-center
              justify-center
              gap-x-3
              gap-y-2
              sm:gap-x-5
            "
          >
            {links.map(
              ({ label, href, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    {...(external
                      ? {
                        target: '_blank',
                        rel: 'noopener noreferrer',
                      }
                      : {})}
                    className="
                      flex
                      items-center
                      gap-2
                      p-2
                      text-ivory/80
                      transition-all
                      duration-300
                      hover:-translate-y-0.5
                      hover:text-beige
                    "
                  >
                    <Icon
                      size={18}
                      aria-hidden="true"
                    />

                    <span
                      className="
                        hidden
                        text-[.65rem]
                        uppercase
                        tracking-[.25em]
                        sm:inline
                      "
                    >
                      {label}
                    </span>
                  </a>
                </li>
              )
            )}
          </motion.ul>

        </div>

      </div>
    </section>
  )
}