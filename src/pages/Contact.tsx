import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Phone, Mail, MessageCircle, Instagram } from 'lucide-react'
import { services, site } from '../data/site'
import { useSeo } from '../hooks/useSeo'
const schema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  phone: z.string().trim().regex(/^\+?[0-9\s-]{10,15}$/, 'Enter a valid phone number'),
  email: z.string().trim().email('Enter a valid email'),
  type: z.string().min(1, 'Choose a photography type'),
  date: z.string().optional(), location: z.string().optional(), message: z.string().trim().min(5, 'Tell us a little more'),
})
type Form = z.infer<typeof schema>
const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined
export default function Contact() {
  useSeo('Contact', 'Book a session or send an enquiry to BeyondLensz by Yash.')
  const [params] = useSearchParams(); const [status, setStatus] = useState<'idle' | 'ok' | 'err'>('idle'); const [err, setErr] = useState('')
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<Form>({ resolver: zodResolver(schema), defaultValues: { type: params.get('type') ?? '' } })
  const onSubmit = async (v: Form) => {
    setStatus('idle')
    if (!endpoint || endpoint.includes('your_form_id')) { setErr('The form is not configured yet (set VITE_FORM_ENDPOINT). Please call or WhatsApp instead.'); setStatus('err'); return }
    try { const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(v) })
      if (!r.ok) throw new Error(); setStatus('ok'); reset() } catch { setErr('Something went wrong. Please try again or contact us directly.'); setStatus('err') }
  }
  const wa = `https://wa.me/${site.phoneRaw}?text=${encodeURIComponent('Hi Yash, I would like to enquire about a photography session with BeyondLensz.')}`
  const field = 'w-full bg-transparent border-b border-ivory/30 py-3 focus:border-gold outline-none'
  const L = ({ id, label, e, children }: { id: string; label: string; e?: string; children: React.ReactNode }) => (<div><label htmlFor={id} className="eyebrow">{label}</label>{children}{e && <p role="alert" className="text-sm text-red-400 mt-1">{e}</p>}</div>)
  return (<div className="pt-36 mx-auto max-w-[1400px] px-5 md:px-10 grid md:grid-cols-2 gap-16">
    <div><p className="eyebrow">Contact</p><h1 className="h text-6xl md:text-8xl mt-4">Have a Story Worth Capturing?</h1>
      <p className="mt-6 text-ivory/70">Let's turn your beautiful moments into timeless memories.</p>
      <dl className="mt-10 space-y-2 text-ivory/80"><div><dt className="inline eyebrow">Photographer </dt><dd className="inline">Yash</dd></div><div><dt className="inline eyebrow">Brand </dt><dd className="inline">BeyondLensz</dd></div></dl>
      <div className="mt-6 space-y-3"><a className="flex gap-3 hover:text-gold" href={`tel:${site.phone.replace(/\s/g, '')}`}><Phone size={18} />{site.phone}</a>
        <a className="flex gap-3 hover:text-gold" href={`mailto:${site.email}`}><Mail size={18} />{site.email}</a>
        <a className="flex gap-3 hover:text-gold" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={18} />WhatsApp enquiry</a>
        <a className="flex gap-3 hover:text-gold" href={site.instagram} target="_blank" rel="noreferrer"><Instagram size={18} />Instagram</a></div></div>
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-7">
      <L id="name" label="Full name *" e={errors.name?.message}><input id="name" autoComplete="name" className={field} {...register('name')} /></L>
      <L id="phone" label="Phone *" e={errors.phone?.message}><input id="phone" type="tel" autoComplete="tel" className={field} {...register('phone')} /></L>
      <L id="email" label="Email *" e={errors.email?.message}><input id="email" type="email" autoComplete="email" className={field} {...register('email')} /></L>
      <L id="type" label="Photography type *" e={errors.type?.message}><select id="type" className={`${field} bg-ink`} {...register('type')}><option value="">Select…</option>{services.map(s => <option key={s.name}>{s.name}</option>)}</select></L>
      <div className="grid grid-cols-2 gap-6"><L id="date" label="Event date"><input id="date" type="date" className={field} {...register('date')} /></L><L id="location" label="Location"><input id="location" className={field} {...register('location')} /></L></div>
      <L id="message" label="Message *" e={errors.message?.message}><textarea id="message" rows={4} className={field} {...register('message')} /></L>
      <button disabled={isSubmitting} className="px-8 py-3 bg-gold text-ink text-xs uppercase tracking-[.25em] disabled:opacity-50">{isSubmitting ? 'Sending…' : 'Send Enquiry'}</button>
      <p role="status" aria-live="polite" className={status === 'ok' ? 'text-gold' : 'text-red-400'}>{status === 'ok' ? 'Thank you. Your enquiry has been sent, and Yash will be in touch soon.' : status === 'err' ? err : ''}</p></form></div>)
}
