import type { Metadata, Viewport } from 'next'
import { site } from './site'
import type { Content, Locale } from './types'

export function pageMetadata(content: Content, locale: Locale): Metadata {
  const path = locale === 'en' ? '/' : '/es'
  const { title, description } = content.meta
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    alternates: { canonical: path, languages: { en: '/', es: '/es', 'x-default': '/' } },
    openGraph: {
      type: 'website',
      url: path,
      title,
      description,
      siteName: site.name,
      locale: locale === 'en' ? 'en_GB' : 'es_ES'
    },
    twitter: { card: 'summary_large_image' }
  }
}

export const pageViewport: Viewport = {
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' }
  ]
}
