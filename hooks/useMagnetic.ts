// hooks/useMagnetic.ts
import { RefObject, useEffect } from 'react'

export function useMagnetic(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    function onMouseMove(e: MouseEvent) {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < 90) {
        const factor = (90 - dist) / 90 * 0.38
        el.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`
      } else {
        el.style.transform = 'translate(0,0)'
      }
    }

    document.addEventListener('mousemove', onMouseMove)
    return () => document.removeEventListener('mousemove', onMouseMove)
  }, [ref])
}
