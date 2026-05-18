import { render, screen } from '@testing-library/react'
import Education from '@/components/Education/Education'

describe('Education', () => {
  it('renders section heading', () => {
    render(<Education />)
    expect(screen.getByText('Education')).toBeInTheDocument()
  })

  it('renders degree', () => {
    render(<Education />)
    expect(screen.getByText('B.E. Computer Science')).toBeInTheDocument()
  })

  it('renders college', () => {
    render(<Education />)
    expect(screen.getByText(/KCG College of Technology/)).toBeInTheDocument()
  })

  it('renders certifications', () => {
    render(<Education />)
    expect(screen.getByText(/Google Cloud Foundations/)).toBeInTheDocument()
    expect(screen.getByText(/Introduction to AI/)).toBeInTheDocument()
  })
})
