import { render, screen } from '@testing-library/react'
import Experience from '@/components/Experience/Experience'

describe('Experience', () => {
  it('renders section heading', () => {
    render(<Experience />)
    expect(screen.getByText('Experience')).toBeInTheDocument()
  })

  it('renders SDE role', () => {
    render(<Experience />)
    expect(screen.getByText('Software Development Engineer')).toBeInTheDocument()
  })

  it('renders intern role', () => {
    render(<Experience />)
    expect(screen.getByText('Software Engineering Intern')).toBeInTheDocument()
  })

  it('renders both Kriyadocs mentions', () => {
    render(<Experience />)
    const mentions = screen.getAllByText('Kriyadocs')
    expect(mentions).toHaveLength(2)
  })
})
