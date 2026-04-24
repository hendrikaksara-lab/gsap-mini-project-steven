import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Hero from './sections/Hero'
import Features from './sections/Features'
import Gallery from './sections/Gallery'
import CTA from './sections/CTA'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.panel-track', {
        xPercent: -75,
        ease: 'none',
        scrollTrigger: {
          trigger: '.scroll-section',
          start: 'top top',
          end: '+=3000',
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className="app">
      <Hero />
      <Features />
      <Gallery />
      <CTA />
    </div>
  )
}
