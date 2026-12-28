'use client'

import { useEffect, useState } from 'react'
import type { Content, Locale, SectionId } from '@/content/types'
import { Icon } from './icon'

const sections: SectionId[] = ['experience', 'projects', 'skills', 'about', 'contact']

/** The section crossing the middle of the screen, or null while the introduction is. */
function useActiveSection() {
  const [active, setActive] = useState<SectionId | null>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId
          setActive((current) => (entry.isIntersecting ? id : current === id ? null : current))
        }
      },
      { rootMargin: '-50% 0px -50% 0px' }
    )
    sections.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])
  return active
}

type Props = { locale: Locale; labels: Content['nav']; navLabel: string; languageLabel: string }

export function Nav({ locale, labels, navLabel, languageLabel }: Props) {
  const active = useActiveSection()
  const index = active ? sections.indexOf(active) : -1
  const hash = active ? `#${active}` : ''

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#top">
          Guillermo<span aria-hidden="true">.</span>
        </a>
        <nav className="languages" aria-label={languageLabel}>
          <a
            href={`/${hash}`}
            lang="en"
            hrefLang="en"
            aria-label="English"
            aria-current={locale === 'en' ? 'true' : undefined}
          >
            EN
          </a>
          <a
            href={`/es${hash}`}
            lang="es"
            hrefLang="es"
            aria-label="Español"
            aria-current={locale === 'es' ? 'true' : undefined}
          >
            ES
          </a>
        </nav>
      </header>
      <nav className="tabbar glass" aria-label={navLabel}>
        <span
          className="tab-indicator"
          style={{
            transform: `translateX(${Math.max(index, 0) * 100}%)`,
            opacity: index < 0 ? 0 : 1
          }}
        />
        {sections.map((id) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
            <Icon name={id} />
            {labels[id]}
          </a>
        ))}
      </nav>
    </>
  )
}
