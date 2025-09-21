// "use client"
// import { useLayoutEffect } from 'react'
// import { useLenisStore } from '@/store/lenis-store'
// import { useGSAP } from '@gsap/react'
// import gsap from 'gsap'
// import Flip from 'gsap/dist/Flip'
// import ScrollTrigger from 'gsap/dist/ScrollTrigger'
// import TextPlugin from 'gsap/dist/TextPlugin'
// import Lenis from 'lenis'
 
// /* Plugins */
// gsap.registerPlugin(ScrollTrigger)
// gsap.registerPlugin(useGSAP)
// gsap.registerPlugin(Flip)
// gsap.registerPlugin(TextPlugin)
 
// ScrollTrigger.normalizeScroll(true)
// gsap.config({ force3D: true })
// ScrollTrigger.config({ ignoreMobileResize: true })
 
// export default function mountLenis() {
// // eslint-disable-next-line react-hooks/rules-of-hooks
// const lenisStore = useLenisStore((state) => state)
 
// // eslint-disable-next-line react-hooks/rules-of-hooks
// useLayoutEffect(() => {
// const lenis = new Lenis({
// duration: 1.2,
// syncTouch: true,
// smoothWheel: true,
// })
// lenisStore.setLenis(lenis)
// lenis.on('scroll', ScrollTrigger.update)
 
// gsap.registerPlugin(ScrollTrigger)
 
// gsap.ticker.add((time) => {
// lenis.raf(time * 600)
// })
 
// gsap.ticker.lagSmoothing(0)
 
// return () => {
// ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
// lenis.destroy()
// }
// // eslint-disable-next-line react-hooks/exhaustive-deps
// }, [])
 
// return null
// } 