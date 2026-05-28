import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'icoremarket — Equipos tecnológicos de nivel profesional',
    template: '%s | icoremarket',
  },
  description: 'Laptops, componentes, gadgets y servidores con garantía de fábrica, soporte técnico post-venta y envío rápido.',
  keywords: ['laptops', 'servidores', 'componentes pc', 'hardware', 'tecnología empresarial'],
  openGraph: {
    siteName: 'icoremarket',
    type: 'website',
    locale: 'es_CO',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}