import { render, screen } from '@testing-library/react'
import Contact from '@/components/Contact/Contact'

jest.mock('@/hooks/useMagnetic', () => ({ useMagnetic: jest.fn() }))

describe('Contact', () => {
  it('renders Get In Touch heading', () => {
    render(<Contact />)
    expect(screen.getByText('Get In Touch.')).toBeInTheDocument()
  })

  it('renders email', () => {
    render(<Contact />)
    expect(screen.getByText('ajay333mal@gmail.com')).toBeInTheDocument()
  })

  it('renders GitHub link', () => {
    render(<Contact />)
    expect(screen.getByText('github.com/Ajay019')).toBeInTheDocument()
  })

  it('renders Say Hello button', () => {
    render(<Contact />)
    expect(screen.getByText('Say Hello →')).toBeInTheDocument()
  })
})
