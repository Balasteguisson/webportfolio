import '../globals.css'
import { en } from '@/content/en'
import { pageMetadata, pageViewport } from '@/content/metadata'

export const metadata = pageMetadata(en, 'en')
export const viewport = pageViewport

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
