import { useState } from 'react'
import type { FormEvent } from 'react'
import { z } from 'zod'
import { Instagram, Mail, Phone } from 'lucide-react'
import { site } from '../data/site'
import { useSeo } from '../hooks/useSeo'

const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined
const emailSchema = z.string().trim().email()

export default function Launch() {
  useSeo('Launching Soon', 'BeyondLensz is launching soon. Sign up to be the first to know.')
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle')
  const [msg, setMsg] = useState('')

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!emailSchema.safeParse(email).success) { setState('err'); setMsg('Please enter a valid email address.'); return }
    if (!endpoint || endpoint.includes('your_form_id')) { setState('err'); setMsg('Sign-up is not set up yet. Please contact us directly.'); return }
    setState('sending')
    try {
      const r = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email: email.trim(), message: 'Launch notification signup' }),
      })
      if (!r.ok) throw new Error()
      setState('ok'); setEmail('')
    } catch { setState('err'); setMsg('Something went wrong. Please try again.') }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-between px-6 py-14 text-center">
      <div />
      <div className="w-full max-w-md">
        <p className="font-serif text-3xl sm:text-4xl tracking-[.3em]">BEYOND<span className="text-gold">LENSZ</span></p>
        <h1 className="h text-5xl sm:text-6xl mt-14">Launching soon.</h1>
        <p className="mt-5 text-ivory/70">Sign up to be the first to know when we launch.</p>
        <p className="eyebrow mt-3">1 January 2027</p>
        <form onSubmit={submit} noValidate className="mt-10 space-y-3">
          <label htmlFor="launch-email" className="sr-only">Email address</label>
          <input id="launch-email" type="email" autoComplete="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)}
            className="w-full bg-transparent border border-ivory/30 px-5 py-4 outline-none focus:border-gold" />
          <button disabled={state === 'sending'} className="w-full bg-gold text-ink py-4 text-xs uppercase tracking-[.25em] disabled:opacity-50">
            {state === 'sending' ? 'Sending…' : 'Sign up'}</button>
          <p role="status" aria-live="polite" className={state === 'ok' ? 'text-gold' : 'text-red-400'}>
            {state === 'ok' ? 'Thank you! We will let you know the moment we launch.' : state === 'err' ? msg : ''}</p>
        </form>
      </div>
      <div className="mt-16 flex flex-col items-center gap-3 text-sm text-ivory/60">
        <div className="flex gap-6">
          <a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-gold"><Instagram size={20} /></a>
          <a href={`mailto:${site.email}`} aria-label="Email" className="hover:text-gold"><Mail size={20} /></a>
          <a href={`tel:${site.phone.replace(/\s/g, '')}`} aria-label="Call" className="hover:text-gold"><Phone size={20} /></a>
        </div>
        <p>© {new Date().getFullYear()} BeyondLensz</p>
      </div>
    </main>
  )
}