import type { Metadata, Viewport } from 'next'
import { Ubuntu_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { PixelLoader } from '@/components/portfolio/pixel-loader'
import './globals.css'

const ubuntuMono = Ubuntu_Mono({
  variable: '--font-ubuntu-mono',
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  title: 'Jairo Teran — Information Technology Engineer',
  description:
    'Portfolio of Jairo Teran, Information Technology Engineer and web developer based in Ambato, Ecuador.',
  icons: {
    icon: '/icon.svg',
  },
  alternates: {
    languages: {
      en: '/',
      es: '/es',
    },
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#000000',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${ubuntuMono.variable} bg-background`}>
      <body>
        <PixelLoader />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
