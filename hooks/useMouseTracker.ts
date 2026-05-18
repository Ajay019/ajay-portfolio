import { RefObject, useEffect } from 'react'

export function useMouseTracker(
  dotRef: RefObject<HTMLDivElement | null>,
  ringRef: RefObject<HTMLDivElement | null>,
  spotlightRef: RefObject<HTMLDivElement | null>
) {
  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0
    let rafId: number

    function onMouseMove(e: MouseEvent) {
      mx = e.clientX
      my = e.clientY

      if (dotRef.current) {
        dotRef.current.style.left = `${mx}px`
        dotRef.current.style.top = `${my}px`
      }
      if (spotlightRef.current) {
        spotlightRef.current.style.left = `${mx}px`
        spotlightRef.current.style.top = `${my}px`
      }

      document.querySelectorAll<HTMLElement>('[data-deco-circle]:not(:hover)').forEach(el => {
        const r = el.getBoundingClientRect()
        const cx = r.left + r.width / 2
        const cy = r.top + r.height / 2
        const dist = Math.sqrt((mx - cx) ** 2 + (my - cy) ** 2)
        const prox = Math.max(0, 1 - dist / 140)
        el.style.transform = prox > 0 ? `scale(${1 + prox * 0.14})` : 'scale(1)'
      })
    }

    // event delegation: cursor grows when over any [data-hoverable] element
    function onMouseOver(e: MouseEvent) {
      const hoverable = (e.target as HTMLElement).closest('[data-hoverable]')
      document.body.classList.toggle('hovering', !!hoverable)
    }

    function loop() {
      rx += (mx - rx) * 0.1
      ry += (my - ry) * 0.1
      if (ringRef.current) {
        ringRef.current.style.left = `${rx}px`
        ringRef.current.style.top = `${ry}px`
      }
      rafId = requestAnimationFrame(loop)
    }

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseover', onMouseOver)
    rafId = requestAnimationFrame(loop)

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseOver)
      cancelAnimationFrame(rafId)
    }
  }, [dotRef, ringRef, spotlightRef])
}
