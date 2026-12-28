import '../globals.css'
import { es } from '@/content/es'
import { pageMetadata, pageViewport } from '@/content/metadata'

export const metadata = pageMetadata(es, 'es')
export const viewport = pageViewport

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
