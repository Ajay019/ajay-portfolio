import { render, screen } from '@testing-library/react'
import Page from '@/app/page'

jest.mock('@/hooks/useMouseTracker', () => ({ useMouseTracker: jest.fn() }))
jest.mock('@/hooks/useMagnetic', () => ({ useMagnetic: jest.fn() }))
jest.mock('@/hooks/useTilt', () => ({
  useTilt: () => ({ style: {}, onMouseMove: jest.fn(), onMouseLeave: jest.fn() }),
}))

describe('Page', () => {
  it('renders all major sections', () => {
    render(<Page />)
    expect(screen.getByText('<Ajay />')).toBeInTheDocument()
    expect(screen.getByText('M. Ajay.')).toBeInTheDocument()
    expect(screen.getAllByText('About')[0]).toBeInTheDocument()
    expect(screen.getAllByText('Experience')[0]).toBeInTheDocument()
    expect(screen.getAllByText('Projects')[0]).toBeInTheDocument()
    expect(screen.getAllByText('Education')[0]).toBeInTheDocument()
    expect(screen.getByText('Get In Touch.')).toBeInTheDocument()
    expect(screen.getByText(/Built by M\. Ajay/)).toBeInTheDocument()
  })
})
