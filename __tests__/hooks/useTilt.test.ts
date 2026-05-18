import { renderHook, act } from '@testing-library/react'
import { useTilt } from '@/hooks/useTilt'

describe('useTilt', () => {
  it('returns initial empty style', () => {
    const { result } = renderHook(() => useTilt())
    expect(result.current.style).toEqual({})
  })

  it('onMouseLeave resets style', () => {
    const { result } = renderHook(() => useTilt())
    act(() => {
      result.current.onMouseLeave()
    })
    expect(result.current.style).toEqual({
      transform: 'perspective(800px) rotateY(0deg) rotateX(0deg) scale(1)',
      transition: 'transform 0.4s ease',
    })
  })
})
