import { useEffect, useState } from 'react'
import { LazyMotion, domAnimation, m, useScroll, useSpring } from 'motion/react'
import { NavBar, Content, Foot } from './Content.jsx'
import Hero from './Hero.jsx'

const TITLES = {
  ar: 'اسماعيل محمد — مواقع ويب وتطبيقات فلاتر',
  en: 'Ismael Mohamed — Web & Flutter Developer'
}

export default function App() {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('lang') === 'en' ? 'en' : 'ar' } catch { return 'ar' }
  })
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 })

  /* language: swap every data-en / data-ar node, then document level bits */
  useEffect(() => {
    const en = lang === 'en'
    const root = document.documentElement
    root.setAttribute('lang', en ? 'en' : 'ar')
    root.setAttribute('dir', en ? 'ltr' : 'rtl')
    document.querySelectorAll('[data-en]').forEach((el) => {
      const v = el.getAttribute(en ? 'data-en' : 'data-ar')
      if (v !== null) el.innerHTML = v
    })
    document.title = TITLES[en ? 'en' : 'ar']
    try { localStorage.setItem('lang', lang) } catch {}
  }, [lang])

  /* nav shadow on scroll */
  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        const nav = document.getElementById('nav')
        if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 40)
        raf = 0
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* section reveals */
  useEffect(() => {
    const items = Array.from(document.querySelectorAll('.reveal'))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!('IntersectionObserver' in window) || reduce) {
      items.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) }
      })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    items.forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el) })
    return () => io.disconnect()
  }, [])

  return (
    <LazyMotion features={domAnimation} strict>
      <div className="grain" aria-hidden="true" />
      <div className="progress" aria-hidden="true">
        <m.i style={{ scaleX: bar, transformOrigin: '0 50%' }} />
      </div>
      <NavBar lang={lang} onToggle={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))} />
      <main>
        <Hero />
        <Content />
      </main>
      <Foot />
    </LazyMotion>
  )
}
