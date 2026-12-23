import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { CONTACTO, SITIO } from '@/lib/contenido'

const barlow = localFont({
  src: [
    { path: './fonts/barlow-latin-400-normal.woff2', weight: '400' },
    { path: './fonts/barlow-latin-500-normal.woff2', weight: '500' },
  ],
  variable: '--font-barlow',
})
const barlowCondensed = localFont({
  src: './fonts/barlow-condensed-latin-800-normal.woff2',
  weight: '800',
  variable: '--font-barlow-condensed',
})

const titulo = 'Attle Deportes | Uniformes deportivos en Colombia'
const descripcion =
  'Fabricamos uniformes de fútbol, escuelas de formación y dotación empresarial con diseño personalizado. Pide tu cotización desde 10 unidades.'

export const metadata: Metadata = {
  metadataBase: new URL(SITIO),
  title: titulo,
  description: descripcion,
  alternates: { canonical: '/' },
  openGraph: { title: titulo, description: descripcion, url: '/', siteName: 'Attle Deportes', locale: 'es_CO', type: 'website' },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = { themeColor: '#0b0d10' }

const negocio = {
  '@context': 'https://schema.org',
  '@type': 'ClothingStore',
  name: 'Attle Deportes',
  legalName: CONTACTO.empresa,
  url: SITIO,
  image: `${SITIO}/images/showcase/img1.jpg`,
  email: CONTACTO.email,
  telephone: '+573178888966',
  address: { '@type': 'PostalAddress', streetAddress: CONTACTO.calle, addressLocality: 'Bogotá', addressCountry: 'CO' },
  openingHours: ['Mo-Fr 08:00-18:00', 'Sa 08:00-14:00'],
  sameAs: CONTACTO.redes.slice(0, 2).map(r => r.href),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO" className={`${barlow.variable} ${barlowCondensed.variable}`} data-scroll-behavior="smooth">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(negocio) }} />
        {children}
      </body>
    </html>
  )
}
