import { render, screen } from '@testing-library/react'
import Footer from '@/components/Footer/Footer'

describe('Footer', () => {
  it('renders footer text with name, framework, and host', () => {
    render(<Footer />)
    expect(screen.getByText(/Built by M\. Ajay/)).toBeInTheDocument()
    expect(screen.getByText(/Next\.js/)).toBeInTheDocument()
    expect(screen.getByText(/Vercel/)).toBeInTheDocument()
  })
})
