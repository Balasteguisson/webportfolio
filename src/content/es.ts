import type { Content } from './types'

export const es: Content = {
  meta: {
    title: 'Guillermo Balastegui, interoperabilidad sanitaria',
    description:
      'Senior Technical Program Manager en Dexcom. Ingeniero biomédico con certificación HL7 FHIR: consigo que los datos clínicos circulen entre sistemas sanitarios.'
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
    role: 'Senior Technical Program Manager en Dexcom',
    title: 'Ayudo a que los sistemas sanitarios se entiendan.',
    intro:
      'Soy Guillermo, ingeniero biomédico especializado en interoperabilidad. Dirijo la parte técnica de conectar los datos de sensores de glucosa con los servicios de salud autonómicos, e investigo cómo los modelos de lenguaje pueden traducir entre vocabularios clínicos.',
    primary: 'Contactar',
    secondary: 'Ver mis proyectos',
    portraitAlt: 'Guillermo Balastegui mirando hacia arriba, con camiseta blanca y mochila'
  },
  experience: {
    title: 'Experiencia',
    jobs: [
      {
        role: 'Senior Technical Program Manager',
        company: 'Dexcom',
        period: 'ago 2026 – actualidad',
        current: true,
        summary:
          'Dirijo la parte técnica del programa de interoperabilidad FHIR de Dexcom en España, que conecta los datos de monitorización continua de glucosa con los servicios de salud de la Comunitat Valenciana, Madrid, Extremadura y Murcia. Soy su contacto técnico desde el arranque hasta la conexión, y coordino a Market Access y ciberseguridad con los equipos de ingeniería de EE. UU.'
      },
      {
        role: 'Consultor sénior de integraciones clínicas',
        company: 'TICH Consulting',
        period: 'feb 2026 – ago 2026',
        summary:
          'Dirigí integraciones de datos sanitarios desde los requisitos hasta producción, entre clientes, proveedores y el equipo de desarrollo. Entregué tres completas, con unos 20 canales de Mirth Connect sobre HL7 v2, FHIR y API REST, y tutoricé a un perfil júnior.'
      },
      {
        role: 'Consultor de sanidad',
        company: 'Minsait',
        period: 'sept 2023 – feb 2026',
        summary:
          'Gestioné el motor de integración: desarrollé y mantuve conectores, streams y brokers de Kafka, y creé integraciones con Camel K y Java.'
      },
      {
        role: 'Consultor de implantación y analista',
        company: 'Futurs',
        period: 'oct 2022 – sept 2023',
        summary:
          'Participé en migraciones e implantaciones de aplicaciones, formé a personal sanitario, gestioné bases de datos de sistemas HIS, LIS y PACS, trabajé en el paso de CIE‑9 a CIE‑10 y automaticé procedimientos.'
      },
      {
        role: 'Prácticas en business intelligence',
        company: 'Futurs',
        period: 'abr 2023 – jul 2023',
        summary:
          'Desarrollé y validé procedimientos SQL y paquetes SSIS, y construí modelos de Power BI.'
      },
      {
        role: 'Especialista técnico',
        company: 'Universidad de Alicante',
        period: 'jul 2022 – oct 2022',
        summary:
          'Desarrollé un programa de formación digital para enfermería en el equipo español de un proyecto con otras universidades europeas. Dirigí la grabación de los escenarios y analicé la difusión en redes sociales.'
      },
      {
        role: 'Prácticas en ingeniería de software biomédico',
        company: 'Hospital HLA Vistahermosa',
        period: 'jul 2021 – jun 2022',
        summary:
          'Creé, junto a enfermeras de hospital, una aplicación multiplataforma de ayuda a la prescripción para pacientes crónicos: interfaz, base de datos SQL, aplicación en Node.js y prescripción asistida por IA.'
      },
      {
        role: 'Prácticas en ingeniería biomédica',
        company: 'Universidad de Alicante',
        period: 'feb 2021 – jun 2021',
        summary:
          'Formé parte del equipo de biomecánica del proyecto ARMIA. Medí el movimiento y la actividad muscular del brazo con sensores inerciales y EMG, y escribí en MATLAB y Python el software que procesa sus señales.'
      }
    ]
  },
  education: {
    title: 'Formación',
    items: [
      {
        title: 'Doctorado en Ingeniería Informática',
        issuer: 'Universidad de Alicante',
        date: '2025 – actualidad',
        note: 'Adaptación de modelos de lenguaje para traducir entre ontologías clínicas'
      },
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
  certifications: {
    title: 'Certificaciones',
    items: [
      { title: 'HL7 FHIR Implementer: Foundational Certification', issuer: 'HL7 International' }
    ]
  },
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
      { name: 'Estándares sanitarios', items: ['FHIR', 'HL7 v2', 'DICOM', 'SNOMED CT', 'CIE-10'] },
      { name: 'Datos e IA', items: ['IA generativa', 'ETL', 'SQL', 'Python', 'Power BI'] },
      { name: 'Back end', items: ['Java', 'Kafka', 'Camel K', 'Node.js', 'Express', 'MySQL'] },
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
      'También hago un doctorado sobre cómo adaptar grandes modelos de lenguaje para traducir entre SNOMED, CIE y catálogos locales, la correspondencia de la que depende la interoperabilidad.',
      'Lejos de la pantalla me gustan los deportes de equipo por su estrategia, y las pesas por la sensación de mejorar un poco cada vez.',
      'Me atrae el emprendimiento: crear algo desde cero y ver que resulta útil.'
    ],
    languagesTitle: 'Idiomas',
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'Fluido' }
    ]
  },
  contact: {
    title: 'Hablemos',
    text: 'Si trabajas en interoperabilidad sanitaria o IA clínica, o crees que encajaría en tu equipo, escríbeme.',
    copy: 'Copiar dirección',
    copied: 'Dirección copiada',
    write: 'Escribir un correo'
  }
}
