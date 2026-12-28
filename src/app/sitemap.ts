import type { MetadataRoute } from 'next'
import { site } from '@/content/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: site.url, es: `${site.url}/es` }
  return [
    { url: languages.en, alternates: { languages } },
    { url: languages.es, alternates: { languages } }
  ]
}
