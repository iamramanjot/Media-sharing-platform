import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Eyevinn Media Platform',
  description: 'Share videos, seminars, and posts within Eyevinn',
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
