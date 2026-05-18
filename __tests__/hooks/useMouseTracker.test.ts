import { renderHook } from '@testing-library/react'
import { useMouseTracker } from '@/hooks/useMouseTracker'

describe('useMouseTracker', () => {
  it('attaches mousemove listener to document on mount', () => {
    const addSpy = jest.spyOn(document, 'addEventListener')
    const dotRef = { current: document.createElement('div') }
    const ringRef = { current: document.createElement('div') }
    const spotlightRef = { current: document.createElement('div') }

    renderHook(() => useMouseTracker(dotRef, ringRef, spotlightRef))

    expect(addSpy).toHaveBeenCalledWith('mousemove', expect.any(Function))
    addSpy.mockRestore()
  })

  it('attaches mouseover listener on mount', () => {
    const addSpy = jest.spyOn(document, 'addEventListener')
    const dotRef = { current: document.createElement('div') }
    const ringRef = { current: document.createElement('div') }
    const spotlightRef = { current: document.createElement('div') }

    renderHook(() => useMouseTracker(dotRef, ringRef, spotlightRef))

    expect(addSpy).toHaveBeenCalledWith('mouseover', expect.any(Function))
    addSpy.mockRestore()
  })

  it('removes mousemove listener on unmount', () => {
    const removeSpy = jest.spyOn(document, 'removeEventListener')
    const dotRef = { current: document.createElement('div') }
    const ringRef = { current: document.createElement('div') }
    const spotlightRef = { current: document.createElement('div') }

    const { unmount } = renderHook(() => useMouseTracker(dotRef, ringRef, spotlightRef))
    unmount()

    expect(removeSpy).toHaveBeenCalledWith('mousemove', expect.any(Function))
    removeSpy.mockRestore()
  })
})
