import { render, screen } from '@testing-library/react'
import Hero from '@/components/Hero/Hero'

jest.mock('@/hooks/useMagnetic', () => ({ useMagnetic: jest.fn() }))

describe('Hero', () => {
  it('renders name', () => {
    render(<Hero />)
    expect(screen.getByText('M. Ajay.')).toBeInTheDocument()
  })

  it('renders subtitle', () => {
    render(<Hero />)
    expect(screen.getByText('I build things for the web.')).toBeInTheDocument()
  })

  it('renders CTA button', () => {
    render(<Hero />)
    expect(screen.getByText('View My Projects →')).toBeInTheDocument()
  })

  it('renders avatar placeholder label', () => {
    render(<Hero />)
    expect(screen.getByText('your photo here')).toBeInTheDocument()
  })
})
