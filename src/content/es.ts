import type { Content } from './types'

export const es: Content = {
  meta: {
    title: 'Guillermo Balastegui, ingeniero de software biomédico',
    description:
      'Ingeniero biomédico especializado en software. Desarrollo integraciones y aplicaciones para que los sistemas sanitarios trabajen juntos.'
  },
  skip: 'Saltar al contenido',
  nav: {
    experience: 'Experiencia',
    projects: 'Proyectos',
    skills: 'Habilidades',
    about: 'Sobre mí',
    contact: 'Contacto'
  },
  navLabel: 'Secciones',
  languageLabel: 'Idioma',
  hero: {
    role: 'Ingeniero de software biomédico',
    title: 'Ayudo a que los sistemas sanitarios se entiendan.',
    intro:
      'Soy Guillermo, ingeniero biomédico especializado en software. Desarrollo sistemas robustos e interoperables, desde el motor de integración hasta la pantalla que usa una enfermera.',
    primary: 'Contactar',
    secondary: 'Ver mis proyectos',
    portraitAlt: 'Guillermo Balastegui mirando hacia arriba, con camiseta blanca y mochila'
  },
  experience: {
    title: 'Experiencia',
    jobs: [
      {
        role: 'Consultor de sistemas sanitarios',
        period: '2023 – Actualidad',
        current: true,
        summary:
          'Gestiono el motor de integración: desarrollo y mantengo conectores, streams y brokers de Kafka, y creo integraciones con Camel K y Java.'
      },
      {
        role: 'Consultor de implantación y analista',
        period: '2022 – 2023',
        summary:
          'Probé software y formé a personal sanitario, escribí consultas SQL para sistemas HIS, LIS, PACS y Mirth, participé en migraciones y en el paso de CIE-9 a CIE-10, y automaticé procedimientos.'
      },
      {
        role: 'Prácticas en business intelligence',
        period: '2023',
        summary:
          'Desarrollé y validé procedimientos SQL y paquetes SSIS, y construí modelos de Power BI.'
      },
      {
        role: 'Especialista técnico',
        period: '2022',
        summary:
          'Desarrollé un programa de formación digital para enfermería en el equipo español de un proyecto con otras universidades europeas. Dirigí la grabación de los escenarios y analicé la difusión en redes sociales.'
      },
      {
        role: 'Prácticas en ingeniería de software biomédico',
        period: '2021 – 2022',
        summary:
          'Creé, junto a enfermeras de hospital, una aplicación multiplataforma de ayuda a la prescripción para pacientes crónicos: interfaz, base de datos SQL, aplicación en Node.js y prescripción asistida por IA.'
      },
      {
        role: 'Prácticas en ingeniería biomédica',
        period: '2021',
        summary:
          'Estudié dónde colocar sensores de movimiento y EMG en el brazo, y escribí en MATLAB y Python el software que procesa sus señales.'
      }
    ]
  },
  education: {
    title: 'Formación',
    items: [
      {
        title: 'Máster en Ingeniería Biomédica',
        issuer: 'Universidad Internacional de Valencia',
        date: '2022 – 2023'
      },
      {
        title: 'Grado en Ingeniería Biomédica',
        issuer: 'Universidad de Alicante',
        date: '2018 – 2022'
      }
    ]
  },
  certifications: { title: 'Certificaciones', items: [] },
  projects: {
    title: 'Proyectos',
    items: [
      {
        id: 'gastos',
        kind: 'Proyecto personal, aplicación web para iPhone',
        title: 'Gastos, una app que se rellena sola',
        summary:
          'Pagas con Apple Pay y el gasto queda registrado. La app muestra cuánto te queda este mes, avisa antes de agotar un presupuesto y sigue tus cuentas e inversiones. Los datos van cifrados y se entra con Face ID. La diseñé con AURA, mi propio sistema de diseño, que también usa esta web.',
        tags: ['React', 'Node.js', 'SQLite', 'PWA', 'Passkeys'],
        imageAlt: [
          'Pantalla de inicio con lo que queda este mes y el presupuesto por categoría',
          'Gasto a lo largo del mes comparado con el ritmo ideal',
          'Lista por días de los gastos registrados automáticamente'
        ]
      },
      {
        id: 'cdss',
        kind: 'Aplicación web',
        title: 'Sistema de ayuda a la decisión clínica',
        summary:
          'Ayuda a enfermería a prescribir el fármaco y la dosis adecuados a pacientes con diabetes tipo 2, anticoagulados o con riesgo vascular.',
        highlight: 'Máxima nota del tribunal de la Universidad de Alicante',
        tags: ['Node.js', 'JavaScript', 'SQL'],
        imageAlt: ['Pantalla de un paciente con antecedentes, mediciones y tratamiento en curso']
      },
      {
        id: 'phr',
        kind: 'Aplicación móvil',
        title: 'Registro personal de salud',
        summary:
          'El paciente guarda sus datos clínicos en el móvil y los comparte con los profesionales sanitarios mediante estándares que ambos entienden.',
        tags: ['FHIR', 'CIE-10'],
        imageAlt: [
          'Lista de patologías del paciente con sus códigos',
          'Búsqueda de una patología para añadirla al registro'
        ]
      }
    ]
  },
  skills: {
    title: 'Habilidades',
    intro: 'Estándares clínicos a un lado, software moderno al otro. Trabajo donde se encuentran.',
    groups: [
      { name: 'Estándares sanitarios', items: ['FHIR', 'HL7 v2', 'DICOM'] },
      { name: 'Back end', items: ['Java', 'Kafka', 'Node.js', 'Express', 'MySQL'] },
      {
        name: 'Front end',
        items: ['React', 'Next.js', 'Expo', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS']
      },
      { name: 'Plataforma', items: ['OpenShift', 'Kubernetes', 'Docker', 'Git'] }
    ]
  },
  about: {
    title: 'Sobre mí',
    paragraphs: [
      'Crecí en España, entre el norte y la costa mediterránea. La tecnología me atrapó pronto, y la ingeniería biomédica le dio un propósito.',
      'Lejos de la pantalla me gustan los deportes de equipo por su estrategia, y las pesas por la sensación de mejorar un poco cada vez.',
      'También me atrae el emprendimiento: crear algo desde cero y ver que resulta útil.'
    ],
    languagesTitle: 'Idiomas',
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'Fluido' }
    ]
  },
  contact: {
    title: 'Hablemos',
    text: 'Si estás construyendo algo en sanidad, o crees que encajaría en tu equipo, escríbeme.',
    copy: 'Copiar dirección',
    copied: 'Dirección copiada',
    write: 'Escribir un correo'
  }
}
