import { useEffect } from 'react'
export function useSeo(title: string, desc: string): void {
  useEffect(() => {
    document.title = `${title} | BEYONDLENSZ`
    const set = (sel: string, make: () => HTMLElement, attr: string, val: string) => {
      let el = document.head.querySelector<HTMLElement>(sel); if (!el) { el = make(); document.head.appendChild(el) } ; el.setAttribute(attr, val) }
    const meta = (k: string, n: string) => () => { const m = document.createElement('meta'); m.setAttribute(k, n); return m }
    set('meta[name=description]', meta('name', 'description'), 'content', desc)
    set('meta[property="og:title"]', meta('property', 'og:title'), 'content', title)
    set('meta[property="og:description"]', meta('property', 'og:description'), 'content', desc)
    set('link[rel=canonical]', () => { const l = document.createElement('link'); l.rel = 'canonical'; return l }, 'href', window.location.href)
    window.scrollTo(0, 0)
  }, [title, desc])
}
