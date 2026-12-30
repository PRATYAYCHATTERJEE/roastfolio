import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Anton, Manrope } from 'next/font/google'
import './globals.css'

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

const description =
  'RASTFOLIO is a 36-hour hackathon and innovation festival where creativity, imagination and innovation come together. Six tracks, real minions and one gloriously chaotic weekend.'

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'RASTFOLIO — The World Is Better With A Little Chaos',
  description,
  generator: 'v0.app',
  keywords: [
    'RASTFOLIO',
    'hackathon',
    'innovation festival',
    'technology event',
    'student hackathon',
    'artificial intelligence',
    'web development',
    'robotics',
    'cybersecurity',
    'blockchain',
  ],
  openGraph: {
    title: 'RASTFOLIO — The World Is Better With A Little Chaos',
    description,
    type: 'website',
    siteName: 'RASTFOLIO',
    images: [
      {
        url: '/og.jpg',
        width: 1200,
        height: 630,
        alt: 'RASTFOLIO — The world is better with a little chaos.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RASTFOLIO — The World Is Better With A Little Chaos',
    description,
    images: ['/og.jpg'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0b0b0d',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${anton.variable} ${manrope.variable} bg-background`}>
      <body className="min-h-svh bg-background font-sans text-foreground antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
