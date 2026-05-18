// app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'M. Ajay — Software Engineer',
  description: 'Software Engineer at Kriyadocs. React, Node.js, automation pipelines, and ML.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
