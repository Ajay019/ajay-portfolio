import { render } from '@testing-library/react'
import DecoCircle from '@/components/DecoCircle/DecoCircle'

describe('DecoCircle', () => {
  it('renders with data-deco-circle attribute', () => {
    const { container } = render(<DecoCircle variant="dot" size={8} top={10} left={20} />)
    expect(container.firstChild).toHaveAttribute('data-deco-circle')
  })

  it('applies inline size and position styles', () => {
    const { container } = render(<DecoCircle variant="filled" size={60} top={24} right={40} />)
    const el = container.firstChild as HTMLElement
    expect(el.style.width).toBe('60px')
    expect(el.style.height).toBe('60px')
    expect(el.style.top).toBe('24px')
    expect(el.style.right).toBe('40px')
  })
})
