import { render, screen } from '@testing-library/react'
import Projects from '@/components/Projects/Projects'

jest.mock('@/hooks/useTilt', () => ({
  useTilt: () => ({ style: {}, onMouseMove: jest.fn(), onMouseLeave: jest.fn() }),
}))

describe('Projects', () => {
  it('renders section heading', () => {
    render(<Projects />)
    expect(screen.getByText('Projects')).toBeInTheDocument()
  })

  it('renders all 3 projects', () => {
    render(<Projects />)
    expect(screen.getByText('CCTV-Based Crime Detection System')).toBeInTheDocument()
    expect(screen.getByText('Leaf Disease Detection')).toBeInTheDocument()
    expect(screen.getByText('XML-to-JSON Converter')).toBeInTheDocument()
  })

  it('renders 1st place badge for CCTV project', () => {
    render(<Projects />)
    expect(screen.getByText('🏆 1st Place')).toBeInTheDocument()
  })
})
