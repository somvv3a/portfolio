import { useEffect, useRef, useState } from 'react'
import {
  m, useScroll, useTransform, useSpring, useMotionValue,
  useMotionTemplate, useReducedMotion
} from 'motion/react'

const EASE = [0.22, 0.72, 0.18, 1]

const section = {
  hidden: {},
  show: { transition: { staggerChildren: 0.075, delayChildren: 0.06 } }
}
const lineUp = {
  hidden: { y: '114%' },
  show: { y: '0%', transition: { duration: 1.05, ease: EASE } }
}
const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } }
}

export default function Hero() {
  const ref = useRef(null)
  const sceneRef = useRef(null)
  const reduce = useReducedMotion()
  const [settled, setSettled] = useState(false)

  /* the reveal masks each name line with overflow:hidden; once the entrance is
     over the mask must go, or the display glyphs stay cropped at the top */
  useEffect(() => {
    if (reduce) { setSettled(true); return }
    const t = setTimeout(() => setSettled(true), 1600)
    return () => clearTimeout(t)
  }, [reduce])
  /* three.js depth layer: fetched only after the page is usable, skipped for
     reduced motion, save-data and very slow connections, disposed on unmount */
  useEffect(() => {
    if (reduce) return
    const canvas = sceneRef.current
    if (!canvas) return
    const conn = navigator.connection || {}
    if (conn.saveData) return
    if (conn.effectiveType && /(^|\W)2g$/.test(conn.effectiveType)) return

    let dispose = null
    let cancelled = false
    let idleId = 0

    const boot = () => {
      import('./heroScene.js')
        .then((mod) => { if (!cancelled) dispose = mod.default(canvas) })
        .catch(() => {})
    }
    const schedule = () => {
      if ('requestIdleCallback' in window) idleId = window.requestIdleCallback(boot, { timeout: 2200 })
      else idleId = window.setTimeout(boot, 1200)
    }

    if (document.readyState === 'complete') schedule()
    else window.addEventListener('load', schedule, { once: true })

    return () => {
      cancelled = true
      window.removeEventListener('load', schedule)
      if (idleId && 'cancelIdleCallback' in window) window.cancelIdleCallback(idleId)
      if (idleId && !('cancelIdleCallback' in window)) window.clearTimeout(idleId)
      if (dispose) dispose()
    }
  }, [reduce])

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const nameY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-7%'])
  const hintOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])

  const mx = useMotionValue(50)
  const my = useMotionValue(44)
  const sx = useSpring(mx, { stiffness: 80, damping: 20, mass: 0.5 })
  const sy = useSpring(my, { stiffness: 80, damping: 20, mass: 0.5 })
  const spot = useMotionTemplate`radial-gradient(430px circle at ${sx}% ${sy}%, rgba(236,227,205,0.11), transparent 66%)`

  function onPointerMove(e) {
    if (reduce) return
    const r = ref.current && ref.current.getBoundingClientRect()
    if (!r) return
    mx.set(((e.clientX - r.left) / r.width) * 100)
    my.set(((e.clientY - r.top) / r.height) * 100)
  }

  return (
    <m.section
      ref={ref}
      className="hero"
      id="top"
      onPointerMove={onPointerMove}
      variants={section}
      initial={reduce ? false : 'hidden'}
      animate="show"
    >
      <div className="hero__glow" aria-hidden="true" />
      <m.div className="hero__spot" aria-hidden="true" style={{ background: spot }} />
      <canvas ref={sceneRef} className="hero__scene" aria-hidden="true" />

      <div className="hero__top">
        <m.p className="status" variants={fadeUp}>
          <i /><span data-en="Available for new work" data-ar="متاح لمشاريع جديدة">متاح لمشاريع جديدة</span>
        </m.p>
        <m.p
          className="hero__role"
          variants={fadeUp}
          data-en="Full-Stack Web Developer · Flutter Apps"
          data-ar="مطوّر ويب Full-Stack · تطبيقات فلاتر"
        >مطوّر ويب Full-Stack · تطبيقات فلاتر</m.p>
      </div>

      <div className="hero__stage">
        <m.h1 className={"hero__name" + (settled ? " is-settled" : "")} style={{ y: nameY }} aria-label="اسماعيل محمد">
          <span className="line"><m.span variants={lineUp}><span data-en="ISMAEL" data-ar="اسماعيل">اسماعيل</span></m.span></span>
          <span className="line"><m.span variants={lineUp}><span data-en="MOHAMED" data-ar="محمد">محمد</span></m.span></span>
        </m.h1>

      </div>

      <div className="hero__bottom">
        <m.p
          className="hero__tag"
          variants={fadeUp}
          data-en="I build sites, stores and apps that actually run — from the first sketch to the last line of code."
          data-ar="بابني مواقع ومتاجر وتطبيقات بتشتغل فعلاً — من أول رسمة لآخر سطر كود."
        >بابني مواقع ومتاجر وتطبيقات بتشتغل فعلاً — من أول رسمة لآخر سطر كود.</m.p>
        <m.p className="hero__loc" variants={fadeUp} data-en="Banha, Egypt" data-ar="بنها، مصر">بنها، مصر</m.p>
        <m.p className="hero__hint" style={{ opacity: hintOpacity }} aria-hidden="true">
          <span data-en="MOVE THE LIGHT" data-ar="حرّك الضوء">حرّك الضوء</span>
        </m.p>
      </div>
    </m.section>
  )
}
