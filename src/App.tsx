import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { ArrowUp } from 'lucide-react'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

/** Reference-style counter loader (.loadNo row on black). */
function Loader() {
  const [n, setN] = useState(0)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const step = reduced ? 34 : 9
    const id = window.setInterval(() => {
      setN((v) => {
        const next = v + Math.ceil(Math.random() * step)
        if (next >= 100) {
          window.clearInterval(id)
          return 100
        }
        return next
      })
    }, 70)
    return () => window.clearInterval(id)
  }, [])

  return (
    <motion.div
      className="loader"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      aria-hidden="true"
    >
      <div className="loadNo">
        <div className="loadNo__p loadNo__p1"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></div>
        <div className="loadNo__p loadNo__p2"><span>32</span><span>50</span><span>64</span><span>77</span></div>
        <div className="loadNo__p loadNo__p3"><span>82</span><span>93</span><span>97</span><span>100</span></div>
      </div>
      <div className="loader-center">
        <div className="loader-count">{n}</div>
        <div className="loader-bar"><span style={{ width: `${n}%` }} /></div>
        <div className="loader-name">Rohan Shinde</div>
      </div>
    </motion.div>
  )
}

/** Floating back-to-top button (appears after scrolling past the hero). */
function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const top = () => {
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (lenis && !reduced) lenis.scrollTo(0, { duration: 1.4 })
    else window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          className="back-top"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.3 }}
          onClick={top}
          aria-label="Back to top"
        >
          <ArrowUp size={20} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const id = window.setTimeout(() => setLoading(false), reduced ? 350 : 1500)
    return () => window.clearTimeout(id)
  }, [])

  /* Smooth scrolling (Lenis = modern Locomotive successor) wired to GSAP,
     mirroring the reference locomotiveAnimation() + scrollerProxy setup. */
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    ;(window as unknown as { __lenis?: Lenis }).__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    const onRefresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', onRefresh)

    return () => {
      window.removeEventListener('load', onRefresh)
      gsap.ticker.remove(tick)
      lenis.destroy()
      delete (window as unknown as { __lenis?: Lenis }).__lenis
    }
  }, [])

  return (
    <>
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
