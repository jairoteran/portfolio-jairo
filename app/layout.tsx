import type { Metadata, Viewport } from 'next'
import { Ubuntu_Mono } from 'next/font/google'
import { PixelLoader } from '@/components/portfolio/pixel-loader'
import './globals.css'

const ubuntuMono = Ubuntu_Mono({
  variable: '--font-ubuntu-mono',
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  title: 'Jairo Teran — Ingeniero en Tecnologías de la Información',
  description:
    'Portafolio de Jairo Teran, Ingeniero en Tecnologías de la Información y desarrollador web en Ambato, Ecuador.',
  icons: {
    icon: '/icon.svg',
  },
  alternates: {
    languages: {
      es: '/',
      en: '/en',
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
    <html lang="es" className={`${ubuntuMono.variable} bg-background`}>
      <body>
        <PixelLoader />
        {children}
      </body>
    </html>
  )
}
