import { useState, useCallback } from 'react'

interface TiltResult {
  style: React.CSSProperties
  onMouseMove: (e: React.MouseEvent<HTMLDivElement>) => void
  onMouseLeave: () => void
}

export function useTilt(): TiltResult {
  const [style, setStyle] = useState<React.CSSProperties>({})

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    setStyle({
      transform: `perspective(800px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) scale(1.012)`,
      transition: 'transform 0.05s',
    })
  }, [])

  const onMouseLeave = useCallback(() => {
    setStyle({ transform: 'perspective(800px) rotateY(0deg) rotateX(0deg) scale(1)', transition: 'transform 0.4s ease' })
  }, [])

  return { style, onMouseMove, onMouseLeave }
}
