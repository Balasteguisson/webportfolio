import type { Content } from './types'

export const en: Content = {
  meta: {
    title: 'Guillermo Balastegui, biomedical software engineer',
    description:
      'Biomedical engineer specialised in software. I build integrations and applications that help healthcare systems work together.'
  },
  skip: 'Skip to content',
  nav: {
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    about: 'About',
    contact: 'Contact'
  },
  navLabel: 'Sections',
  languageLabel: 'Language',
  hero: {
    role: 'Biomedical software engineer',
    title: 'I help healthcare systems understand each other.',
    intro:
      'I’m Guillermo, a biomedical engineer who specialised in software. I build robust, interoperable systems, from the integration engine to the screen a nurse uses.',
    primary: 'Get in touch',
    secondary: 'See my projects',
    portraitAlt: 'Guillermo Balastegui looking up, wearing a white T-shirt and a backpack'
  },
  experience: {
    title: 'Experience',
    jobs: [
      {
        role: 'Healthcare consultant',
        period: '2023 – Present',
        current: true,
        summary:
          'I run the integration engine: developing and maintaining Kafka connectors, streams and brokers, and building integrations with Camel K and Java.'
      },
      {
        role: 'Implementation consultant and analyst',
        period: '2022 – 2023',
        summary:
          'Tested software and trained medical staff, wrote SQL for HIS, LIS, PACS and Mirth systems, supported application migrations and the move from ICD-9 to ICD-10, and automated system procedures.'
      },
      {
        role: 'Business intelligence trainee',
        period: '2023',
        summary:
          'Developed and validated SQL procedures and SSIS packages, and built Power BI models.'
      },
      {
        role: 'Technical specialist',
        period: '2022',
        summary:
          'Developed a digital training programme for nurses as part of the Spanish team in a project with other European universities. Directed the scenario recordings and analysed how the project spread on social media.'
      },
      {
        role: 'Biomedical software engineering intern',
        period: '2021 – 2022',
        summary:
          'Built a multi-platform decision support application for prescribing to chronic patients, together with hospital nurses: interface, SQL database, Node.js application and AI-assisted prescription.'
      },
      {
        role: 'Biomedical engineering intern',
        period: '2021',
        summary:
          'Worked out where to place motion and EMG sensors on the arm, and wrote the MATLAB and Python software that processes their signals.'
      }
    ]
  },
  education: {
    title: 'Education',
    items: [
      {
        title: 'Master’s degree in Biomedical Engineering',
        issuer: 'Universidad Internacional de Valencia',
        date: '2022 – 2023'
      },
      {
        title: 'Bachelor’s degree in Biomedical Engineering',
        issuer: 'University of Alicante',
        date: '2018 – 2022'
      }
    ]
  },
  certifications: { title: 'Certifications', items: [] },
  projects: {
    title: 'Projects',
    items: [
      {
        id: 'gastos',
        kind: 'Personal project, iPhone web app',
        title: 'Gastos, an expense tracker that fills itself in',
        summary:
          'Pay with Apple Pay and the expense is recorded on its own. The app shows what is left to spend this month, warns before a budget runs out and follows accounts and investments. Data is encrypted and people sign in with Face ID. I designed it with AURA, my own design system, which this site uses too.',
        tags: ['React', 'Node.js', 'SQLite', 'PWA', 'Passkeys'],
        imageAlt: [
          'Home screen with the money left this month and each category’s budget',
          'Spending over the month compared with the ideal pace',
          'List of expenses recorded automatically, by day'
        ]
      },
      {
        id: 'cdss',
        kind: 'Web application',
        title: 'Clinical decision support system',
        summary:
          'Helps nurses prescribe the right drug and dose to patients with type 2 diabetes, on anticoagulants or at vascular risk.',
        highlight: 'Highest mark from the University of Alicante examiners',
        tags: ['Node.js', 'JavaScript', 'SQL'],
        imageAlt: ['Patient screen with medical history, measurements and current treatment']
      },
      {
        id: 'phr',
        kind: 'Mobile application',
        title: 'Personal health record',
        summary:
          'Patients keep their clinical data on their phone and share it with healthcare professionals through standards both sides understand.',
        tags: ['FHIR', 'ICD-10'],
        imageAlt: [
          'List of the patient’s conditions with their codes',
          'Search for a condition and add it to the record'
        ]
      }
    ]
  },
  skills: {
    title: 'Skills',
    intro: 'Clinical standards on one side, modern software on the other. I work where they meet.',
    groups: [
      { name: 'Healthcare standards', items: ['FHIR', 'HL7 v2', 'DICOM'] },
      { name: 'Back end', items: ['Java', 'Kafka', 'Node.js', 'Express', 'MySQL'] },
      {
        name: 'Front end',
        items: ['React', 'Next.js', 'Expo', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS']
      },
      { name: 'Platform', items: ['OpenShift', 'Kubernetes', 'Docker', 'Git'] }
    ]
  },
  about: {
    title: 'About me',
    paragraphs: [
      'I grew up in Spain, between the north and the Mediterranean coast. Technology caught me early, and biomedical engineering gave it a purpose.',
      'Away from the screen I like team sports for their strategy, and lifting for the feeling of getting a little better every time.',
      'I’m also curious about entrepreneurship: creating something from the ground up and seeing it be useful.'
    ],
    languagesTitle: 'Languages',
    languages: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'Fluent' }
    ]
  },
  contact: {
    title: 'Let’s talk',
    text: 'If you’re building something in healthcare, or you think I’d fit in your team, write to me.',
    copy: 'Copy address',
    copied: 'Address copied',
    write: 'Write an email'
  }
}
