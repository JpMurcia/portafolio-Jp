import type { OtherProject } from '../../types'

export const otherProjects: OtherProject[] = [
  {
    title: 'Prestly',
    subtitle: 'React · React Native · TypeScript · Supabase',
    description: 'Web and mobile platform for managing microloans.',
  },
  {
    title: 'SpotBook',
    subtitle: 'NestJS · Next.js · React Native · PostgreSQL',
    description: 'Sports court booking platform for players and owners.',
  },
  {
    title: 'Cacao Adventure',
    subtitle: 'Educational video game · Unity · C# · SQLite',
    description:
      'Design and technical layout of educational tools. Modeling and texturing of 3D assets, environments, and characters, Unity development, and process documentation.',
    link: {
      href: 'https://play.google.com/store/apps/details?id=com.Cacao_Adventure.Cacao_Adventure&hl=es_BO',
      label: 'Google Play →',
    },
  },
  {
    title: 'Reporteador de InfoMetal',
    subtitle: 'Oracle Analytics · SQL models',
    description:
      "Monitoring and tracking system for the weighbridge process. The client's internal system: described in Case 01, without publishing its address.",
    status: 'Private access',
  },
  {
    title: 'Congresos TIC para la Amazonia',
    subtitle: '2nd edition 2019 · 3rd edition 2021',
    description:
      'Certified attendance at the 2nd International TIC para la Amazonia Congress and the 3rd "Challenges for Digital Transformation".',
    status: 'Certified',
  },
]
