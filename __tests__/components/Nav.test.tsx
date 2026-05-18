import { render, screen } from '@testing-library/react'
import Nav from '@/components/Nav/Nav'

describe('Nav', () => {
  it('renders logo', () => {
    render(<Nav />)
    expect(screen.getByText('<Ajay />')).toBeInTheDocument()
  })

  it('renders all nav links', () => {
    render(<Nav />)
    expect(screen.getByText('About')).toBeInTheDocument()
    expect(screen.getByText('Experience')).toBeInTheDocument()
    expect(screen.getByText('Projects')).toBeInTheDocument()
    expect(screen.getByText('Education')).toBeInTheDocument()
    expect(screen.getByText('Contact')).toBeInTheDocument()
  })

  it('renders resume button linking to /resume.pdf', () => {
    render(<Nav />)
    const resumeLink = screen.getByRole('link', { name: 'Resume' })
    expect(resumeLink).toHaveAttribute('href', '/resume.pdf')
  })
})
