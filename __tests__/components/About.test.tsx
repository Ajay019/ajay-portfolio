import { render, screen } from '@testing-library/react'
import About from '@/components/About/About'

describe('About', () => {
  it('renders section heading', () => {
    render(<About />)
    expect(screen.getByText('About')).toBeInTheDocument()
  })

  it('renders Kriyadocs mention', () => {
    render(<About />)
    expect(screen.getByText(/Kriyadocs/)).toBeInTheDocument()
  })

  it('renders key skills', () => {
    render(<About />)
    expect(screen.getByText('React.js')).toBeInTheDocument()
    expect(screen.getByText('Node.js')).toBeInTheDocument()
    expect(screen.getByText('Machine Learning')).toBeInTheDocument()
  })
})
