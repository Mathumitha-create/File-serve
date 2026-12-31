import { useLayoutEffect } from 'react'
import type { RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HORIZONTAL_STORY_QUERY } from '../utils/storyScroll'

gsap.registerPlugin(ScrollTrigger)

/** Inner cards own the entrance; separate wrappers own the scroll transforms. */
export function useFilingFan(stage: RefObject<HTMLDivElement | null>, reduced: boolean | null) {
  useLayoutEffect(() => {
    const element = stage.current
    if (!element) return
    const context = gsap.context(() => {
      const wrappers = gsap.utils.toArray<HTMLElement>('.card-parallax', element)
      const cards = wrappers.map(wrapper => wrapper.querySelector<HTMLElement>('.filing-art')!)
      const lead = cards.findIndex(card => card.classList.contains('latest-art'))
      const front = lead < 0 ? Math.floor(cards.length / 2) : lead
      const angle = (i: number) => (i - (cards.length - 1) / 2) * 7
      const centerX = (i: number) => element.clientWidth / 2 - wrappers[i].offsetLeft - wrappers[i].offsetWidth / 2
      const centerY = (i: number) => (element.clientHeight - wrappers[i].offsetHeight) / 2 - wrappers[i].offsetTop
      wrappers.forEach((wrapper, i) => gsap.set(wrapper, { zIndex: i === front ? 10 : i + 1 }))

      if (reduced) {
        cards.forEach((card, i) => gsap.set(card, { opacity: 1, x: 0, y: 0, scale: 1, rotation: angle(i) }))
      } else {
        cards.forEach((card, i) => gsap.set(card, {
          opacity: 0, x: centerX(i), y: centerY(i) + 20,
          scale: .82, rotation: -16 + (i - front) * 2,
        }))
        const opening = gsap.timeline()
        opening.to(cards[front], { opacity: 1, y: centerY(front), scale: .96, rotation: -12, duration: .45, ease: 'power2.out' }, .08)
        opening.to(cards[front], { rotation: 0, scale: 1, duration: .35, ease: 'power2.inOut' }, .5)
        cards.forEach((card, i) => {
          if (i !== front) opening.to(card, { opacity: 1, duration: .12 }, .8)
          opening.to(card, { x: 0, y: 0, scale: 1, rotation: angle(i), duration: 1.05, ease: 'power3.inOut' }, .86 + Math.abs(i - front) * .035)
        })
        // Finish the opening if the user navigates away immediately; never block scrolling.
        ScrollTrigger.create({ trigger: element, start: 'top top', once: true, onEnter: () => opening.progress(1) })
      }

      if (!reduced) {
        const media = gsap.matchMedia()
        media.add({horizontal:HORIZONTAL_STORY_QUERY,all:'(min-width: 768px) and (prefers-reduced-motion: no-preference)'},condition=>{
          if(condition.conditions?.horizontal){
            const update=()=>{
              const hero=element.closest('section')
              const progress=Math.max(0,Math.min(1,-(hero?.getBoundingClientRect().left||0)/window.innerWidth))
              gsap.to(wrappers,{x:i=>centerX(i)*progress,y:i=>centerY(i)*progress,scale:1-progress*.2,
                rotation:i=>(-angle(i)+(i-front)*2)*progress,duration:.25,ease:'power1.out',overwrite:'auto'})
            }
            window.addEventListener('story-horizontal-scroll',update)
            return ()=>window.removeEventListener('story-horizontal-scroll',update)
          }
          gsap.to(wrappers, {
            x: i => centerX(i), y: i => centerY(i), scale: .8,
            rotation: i => -angle(i) + (i - front) * 2,
            ease: 'none',
            scrollTrigger: { trigger: element, start: 'top 22%', end: 'bottom top', scrub: .65, invalidateOnRefresh: true },
          })
        })
        return () => media.revert()
      }
    }, element)
    return () => context.revert()
  }, [stage, reduced])
}
