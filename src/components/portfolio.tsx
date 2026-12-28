import { Fragment } from 'react'
import Image, { type StaticImageData } from 'next/image'
import gastosHomeDark from '../../public/gastos/home-dark.png'
import gastosHome from '../../public/gastos/home-light.png'
import gastosPeriodsDark from '../../public/gastos/periods-dark.png'
import gastosPeriods from '../../public/gastos/periods-light.png'
import gastosListDark from '../../public/gastos/tx-dark.png'
import gastosList from '../../public/gastos/tx-light.png'
import cdss from '../../public/cdss.png'
import phrAdd from '../../public/phr-add.png'
import phrList from '../../public/phr-list.png'
import portrait from '../../public/portrait.png'
import { site } from '@/content/site'
import type { Content, Credential, Locale, Project } from '@/content/types'
import { CopyEmail } from './copy-email'
import { Icon } from './icon'
import { Nav } from './nav'

/** `dark` is the same screen in dark mode, shown when the visitor's device uses it. */
type Screenshot = { light: StaticImageData; dark?: StaticImageData }

const screenshots: Record<Project['id'], Screenshot[]> = {
  gastos: [
    { light: gastosHome, dark: gastosHomeDark },
    { light: gastosPeriods, dark: gastosPeriodsDark },
    { light: gastosList, dark: gastosListDark }
  ],
  cdss: [{ light: cdss }],
  phr: [{ light: phrList }, { light: phrAdd }]
}

const shotSizes: Record<Project['id'], string> = {
  gastos: '(min-width: 900px) 220px, 45vw',
  cdss: '(min-width: 900px) 560px, 90vw',
  phr: '200px'
}

function Credentials({ title, items }: { title: string; items: Credential[] }) {
  if (items.length === 0) return null
  return (
    <div className="stack">
      <h3 className="group-title">{title}</h3>
      <ul className="list">
        {items.map((item) => (
          <li key={item.title} className="row">
            <span className="grow">
              <span className="row-title">
                {item.url ? <a href={item.url}>{item.title}</a> : item.title}
              </span>
              <span className="row-sub">{item.issuer}</span>
              {item.note && <span className="row-sub">{item.note}</span>}
            </span>
            {item.date && <span className="row-date">{item.date}</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Portfolio({ content, locale }: { content: Content; locale: Locale }) {
  const { hero, experience, education, certifications, projects, skills, about, contact } = content
  return (
    <>
      <a className="skip" href="#main">
        {content.skip}
      </a>
      <Nav
        locale={locale}
        labels={content.nav}
        navLabel={content.navLabel}
        languageLabel={content.languageLabel}
      />
      <main id="main">
        <section id="top" className="hero">
          <div className="hero-text">
            <p className="role">{hero.role}</p>
            <h1>{hero.title}</h1>
            <p className="lead">{hero.intro}</p>
            <div className="actions">
              <a className="btn" href="#contact">
                {hero.primary}
              </a>
              <a className="btn secondary" href="#projects">
                {hero.secondary}
              </a>
            </div>
          </div>
          <div className="portrait">
            <Image
              src={portrait}
              alt={hero.portraitAlt}
              preload
              sizes="(min-width: 900px) 460px, 90vw"
            />
          </div>
        </section>

        <section id="experience">
          <h2>{experience.title}</h2>
          <ol className="timeline">
            {experience.jobs.map((job) => (
              <li key={job.period} className={job.current ? 'current' : undefined}>
                <p className="period">{job.period}</p>
                <div>
                  <h3>{job.role}</h3>
                  <p className="company">{job.company}</p>
                  {job.summary && <p>{job.summary}</p>}
                </div>
              </li>
            ))}
          </ol>
          <div className="credentials">
            <Credentials {...education} />
            <Credentials {...certifications} />
          </div>
        </section>

        <section id="projects">
          <h2>{projects.title}</h2>
          <div className="projects">
            {projects.items.map((project) => (
              <article key={project.id} className={`project ${project.id}`}>
                <div className="shots">
                  {screenshots[project.id].map(({ light, dark }, i) => (
                    <Fragment key={light.src}>
                      <Image
                        className={dark && 'only-light'}
                        src={light}
                        alt={project.imageAlt[i]}
                        sizes={shotSizes[project.id]}
                      />
                      {dark && (
                        <Image
                          className="only-dark"
                          src={dark}
                          alt={project.imageAlt[i]}
                          sizes={shotSizes[project.id]}
                        />
                      )}
                    </Fragment>
                  ))}
                </div>
                <div className="project-text">
                  <p className="kind">{project.kind}</p>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  {project.highlight && (
                    <p className="highlight">
                      <Icon name="award" size={20} />
                      {project.highlight}
                    </p>
                  )}
                  <ul className="tags">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills">
          <h2>{skills.title}</h2>
          <p className="lead">{skills.intro}</p>
          <dl className="skills">
            {skills.groups.map((group) => (
              <div key={group.name}>
                <dt>{group.name}</dt>
                <dd>
                  <ul className="tags">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="about" className="about">
          <h2>{about.title}</h2>
          <div className="prose">
            {about.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <div className="stack">
            <h3 className="group-title">{about.languagesTitle}</h3>
            <ul className="list">
              {about.languages.map((language) => (
                <li key={language.name} className="row">
                  <span className="grow row-title">{language.name}</span>
                  <span className="row-date">{language.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="contact">
          <h2>{contact.title}</h2>
          <p className="lead">{contact.text}</p>
          <a className="email" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <div className="actions">
            <a className="btn" href={`mailto:${site.email}`}>
              {contact.write}
            </a>
            <CopyEmail email={site.email} label={contact.copy} done={contact.copied} />
          </div>
          <p className="elsewhere">
            <a href={site.linkedin}>
              LinkedIn <Icon name="external" size={16} />
            </a>
            <a href={site.github}>
              GitHub <Icon name="external" size={16} />
            </a>
          </p>
        </section>
      </main>
    </>
  )
}
