import type { Content } from './types'

export const en: Content = {
  meta: {
    title: 'Guillermo Balastegui, healthcare interoperability',
    description:
      'Senior Technical Program Manager at Dexcom. Biomedical engineer, HL7 FHIR certified, making clinical data flow between healthcare systems.'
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
    role: 'Senior Technical Program Manager at Dexcom',
    title: 'I help healthcare systems understand each other.',
    intro:
      'I’m Guillermo, a biomedical engineer specialised in interoperability. I lead the technical side of connecting glucose sensor data with Spain’s regional health services, and I research how language models can translate between clinical vocabularies.',
    primary: 'Get in touch',
    secondary: 'See my projects',
    portraitAlt: 'Guillermo Balastegui looking up, wearing a white T-shirt and a backpack'
  },
  experience: {
    title: 'Experience',
    jobs: [
      {
        role: 'Senior Technical Program Manager',
        company: 'Dexcom',
        period: 'Aug 2026 – Present',
        current: true,
        summary:
          'I lead the technical side of Dexcom’s FHIR interoperability programme in Spain, which connects continuous glucose monitoring data with the health services of Valencia, Madrid, Extremadura and Murcia. I am their technical contact from kick-off to connection, and I align Market Access and Cybersecurity with the engineering teams in the US.'
      },
      {
        role: 'Senior clinical integration consultant',
        company: 'TICH Consulting',
        period: 'Feb 2026 – Aug 2026',
        summary:
          'Led healthcare data integrations from requirements to production, between clients, vendors and the development team. Delivered three end to end, with around 20 Mirth Connect channels over HL7 v2, FHIR and REST APIs, and mentored a junior engineer.'
      },
      {
        role: 'Healthcare consultant',
        company: 'Minsait',
        period: 'Sep 2023 – Feb 2026',
        summary:
          'Ran the integration engine: developed and maintained Kafka connectors, streams and brokers, and built integrations with Camel K and Java.'
      },
      {
        role: 'Implementation consultant and analyst',
        company: 'Futurs',
        period: 'Oct 2022 – Sep 2023',
        summary:
          'Took part in application migrations and rollouts, trained medical staff, managed databases for HIS, LIS and PACS systems, worked on the move from ICD‑9 to ICD‑10 and automated procedures.'
      },
      {
        role: 'Business intelligence trainee',
        company: 'Futurs',
        period: 'Apr 2023 – Jul 2023',
        summary:
          'Developed and validated SQL procedures and SSIS packages, and built Power BI models.'
      },
      {
        role: 'Technical specialist',
        company: 'University of Alicante',
        period: 'Jul 2022 – Oct 2022',
        summary:
          'Developed a digital training programme for nurses as part of the Spanish team in a project with other European universities. Directed the scenario recordings and analysed how the project spread on social media.'
      },
      {
        role: 'Biomedical software engineering intern',
        company: 'HLA Vistahermosa hospital',
        period: 'Jul 2021 – Jun 2022',
        summary:
          'Built a multi-platform decision support application for prescribing to chronic patients, together with hospital nurses: interface, SQL database, Node.js application and AI-assisted prescription.'
      },
      {
        role: 'Biomedical engineering intern',
        company: 'University of Alicante',
        period: 'Feb 2021 – Jun 2021',
        summary:
          'Joined the biomechanics team of the ARMIA project. Measured arm movement and muscle activity with inertial and EMG sensors, and wrote the MATLAB and Python software that processes their signals.'
      }
    ]
  },
  education: {
    title: 'Education',
    items: [
      {
        title: 'PhD in Computer Science',
        issuer: 'University of Alicante',
        date: '2025 – Present',
        note: 'Adapting large language models to translate between clinical ontologies'
      },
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
  certifications: {
    title: 'Certifications',
    items: [
      { title: 'HL7 FHIR Implementer: Foundational Certification', issuer: 'HL7 International' }
    ]
  },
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
      { name: 'Healthcare standards', items: ['FHIR', 'HL7 v2', 'DICOM', 'SNOMED CT', 'ICD-10'] },
      { name: 'Data and AI', items: ['Generative AI', 'ETL', 'SQL', 'Python', 'Power BI'] },
      { name: 'Back end', items: ['Java', 'Kafka', 'Camel K', 'Node.js', 'Express', 'MySQL'] },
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
      'I’m also working on a PhD about adapting large language models to translate between SNOMED, ICD and local catalogues, the kind of mapping interoperability depends on.',
      'Away from the screen I like team sports for their strategy, and lifting for the feeling of getting a little better every time.',
      'I’m curious about entrepreneurship: creating something from the ground up and seeing it be useful.'
    ],
    languagesTitle: 'Languages',
    languages: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'Fluent' }
    ]
  },
  contact: {
    title: 'Let’s talk',
    text: 'If you’re working on health interoperability or clinical AI, or you think I’d fit in your team, write to me.',
    copy: 'Copy address',
    copied: 'Address copied',
    write: 'Write an email'
  }
}
