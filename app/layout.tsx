import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Paul Fidika | Denver DJ',
  description: 'Denver-based DJ available for club bookings. $150 per 60 min set.',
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
