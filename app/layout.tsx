import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Coda - Code Reading Practice',
  description: 'Practice reading and understanding code snippets',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
