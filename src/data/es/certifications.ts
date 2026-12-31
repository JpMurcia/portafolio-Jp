import type { Certification } from '../../types'

// Las URL de verificación salen del perfil de LinkedIn. TODO: faltan las de las
// entradas con `credentialUrl: null`.
export const certifications: Certification[] = [
  {
    issuerInitials: 'ORA',
    title: 'Oracle AI Database Certified Foundations Associate',
    issuer: 'Oracle',
    date: 'Diciembre 2026',
    credentialUrl: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=70F40D23E142C45BF698A46489A0D07092797E03CEF4A821387709C75861CA57',
    featured: true,
  },
  {
    issuerInitials: 'ANT',
    title: 'Claude Code 101',
    issuer: 'Anthropic',
    date: 'Septiembre 2026',
    credentialUrl: 'https://verify.skilljar.com/c/7fpcift9x2xg',
  },
  {
    issuerInitials: 'ANT',
    title: 'Claude 101',
    issuer: 'Anthropic',
    date: 'Septiembre 2026',
    credentialUrl: 'https://verify.skilljar.com/c/fxkjkm9w9tiq',
  },
  {
    issuerInitials: 'ANT',
    title: 'AI Capabilities and Limitations',
    issuer: 'Anthropic',
    date: 'Septiembre 2026',
    credentialUrl: 'https://verify.skilljar.com/c/2wnfymaxybxt',
  },
  {
    issuerInitials: 'AWS',
    title: 'AWS Cloud Practitioner Essentials (Second Edition)',
    issuer: 'Amazon Web Services',
    date: 'Enero 2022',
    credentialUrl: null,
  },
  {
    issuerInitials: 'SCR',
    title: 'Scrum Fundamentals Certified',
    issuer: 'SCRUMstudy',
    date: 'Enero 2022',
    credentialUrl: null,
    featured: true,
  },
  {
    issuerInitials: 'UBA',
    title: 'Módulo Gobernanza de Datos',
    issuer: 'UBA IALAB',
    date: 'Marzo 2022',
    credentialUrl: null,
  },
  {
    issuerInitials: 'PLZ',
    title: 'NestJS: Persistencia de Datos con TypeORM',
    issuer: 'Platzi',
    date: 'Junio 2022',
    credentialUrl: 'https://platzi.com/p/jp-murcia/curso/2282-nestjs-typeorm/diploma/detalle/',
  },
  {
    issuerInitials: 'PLZ',
    title: 'Curso Profesional de Git y GitHub',
    issuer: 'Platzi',
    date: 'Mayo 2022',
    credentialUrl: 'https://platzi.com/p/jp-murcia/curso/1557-course/diploma/detalle/',
  },
  {
    issuerInitials: 'PLZ',
    title: 'Fundamentos de Ingeniería de Software',
    issuer: 'Platzi',
    date: 'Mayo 2022',
    credentialUrl: 'https://platzi.com/p/jp-murcia/curso/1098-ingenieria/diploma/detalle/',
  },
  {
    issuerInitials: 'IN',
    title: 'Power BI avanzado',
    issuer: 'LinkedIn Learning',
    date: 'Marzo 2021',
    credentialUrl: null,
  },
  {
    issuerInitials: 'IN',
    title: 'Data scientist: Minería de datos esencial',
    issuer: 'LinkedIn Learning',
    date: 'Abril 2021',
    credentialUrl: null,
  },
  {
    issuerInitials: 'IN',
    title: 'Fundamentos de programación: Diseño orientado a objetos',
    issuer: 'LinkedIn Learning',
    date: 'Mayo 2021',
    credentialUrl: null,
  },
]

// Lista colapsable "Otros cursos completados" (MoreCoursesToggle) — visible
// por defecto en el prototipo (showAllCourses: true), con opción de ocultarla.
export const moreCourses: string[] = [
  'Data scientist: Azure ML y Power BI para minería de datos · LinkedIn · abr 2021',
  'Fundamentos esenciales de la programación · LinkedIn · may 2021',
  'Power BI para principiantes: Análisis de datos · LinkedIn · nov 2020',
  'Introducción a la Nube con Azure · Platzi · dic 2021',
  'Curso Básico de Python · Platzi · oct 2021',
  'Introducción a la Terminal y Línea de Comandos · Platzi · abr 2022',
  'Bitcoin y Blockchain · Platzi · mar 2022',
  'Inglés Básico A1 · Platzi · abr 2022',
]
