// __tests__/hooks/useMagnetic.test.ts
import { renderHook } from '@testing-library/react'
import { useMagnetic } from '@/hooks/useMagnetic'

describe('useMagnetic', () => {
  it('attaches mousemove listener on mount', () => {
    const addSpy = jest.spyOn(document, 'addEventListener')
    const ref = { current: document.createElement('div') }

    renderHook(() => useMagnetic(ref))

    expect(addSpy).toHaveBeenCalledWith('mousemove', expect.any(Function))
    addSpy.mockRestore()
  })

  it('removes mousemove listener on unmount', () => {
    const removeSpy = jest.spyOn(document, 'removeEventListener')
    const ref = { current: document.createElement('div') }

    const { unmount } = renderHook(() => useMagnetic(ref))
    unmount()

    expect(removeSpy).toHaveBeenCalledWith('mousemove', expect.any(Function))
    removeSpy.mockRestore()
  })
})
