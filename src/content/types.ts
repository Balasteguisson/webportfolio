export type Locale = 'en' | 'es'

export type SectionId = 'experience' | 'projects' | 'skills' | 'about' | 'contact'

export type Job = {
  role: string
  company: string
  period: string
  current?: boolean
  summary?: string
}

export type Credential = {
  title: string
  issuer: string
  date?: string
  note?: string
  url?: string
}

export type Project = {
  id: 'gastos' | 'cdss' | 'phr'
  kind: string
  title: string
  summary: string
  highlight?: string
  tags: string[]
  imageAlt: string[]
}

export type Content = {
  meta: { title: string; description: string }
  skip: string
  nav: Record<SectionId, string>
  navLabel: string
  languageLabel: string
  hero: {
    role: string
    title: string
    intro: string
    primary: string
    secondary: string
    portraitAlt: string
  }
  experience: { title: string; jobs: Job[] }
  education: { title: string; items: Credential[] }
  /** The section only shows when it has items. */
  certifications: { title: string; items: Credential[] }
  projects: { title: string; items: Project[] }
  skills: { title: string; intro: string; groups: { name: string; items: string[] }[] }
  about: {
    title: string
    paragraphs: string[]
    languagesTitle: string
    languages: { name: string; level: string }[]
  }
  contact: { title: string; text: string; copy: string; copied: string; write: string }
}
