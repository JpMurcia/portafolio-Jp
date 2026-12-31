import type { OtherProject } from '../../types'

export const otherProjects: OtherProject[] = [
  {
    title: 'Prestly',
    subtitle: 'React · React Native · TypeScript · Supabase',
    description: 'Plataforma web y móvil para gestionar microcréditos.',
  },
  {
    title: 'SpotBook',
    subtitle: 'NestJS · Next.js · React Native · PostgreSQL',
    description: 'Plataforma de reserva de canchas deportivas para jugadores y propietarios.',
  },
  {
    title: 'Cacao Adventure',
    subtitle: 'Videojuego didáctico · Unity · C# · SQLite',
    description:
      'Diseño y diagramación tecnológica de herramientas didácticas. Modelado y texturizado de assets, entornos y personajes 3D, desarrollo en Unity y documentación del proceso.',
    link: {
      href: 'https://play.google.com/store/apps/details?id=com.Cacao_Adventure.Cacao_Adventure&hl=es_BO',
      label: 'Google Play →',
    },
  },
  {
    title: 'Reporteador de InfoMetal',
    subtitle: 'Oracle Analytics · modelos SQL',
    description:
      'Sistema de supervisión y seguimiento del proceso de báscula. Sistema interno del cliente: se describe en el Caso 01, sin publicar su dirección.',
    status: 'Acceso privado',
  },
  {
    title: 'Congresos TIC para la Amazonia',
    subtitle: '2° edición 2019 · 3ª edición 2021',
    description:
      'Asistencia certificada al 2° Congreso Internacional TIC para la Amazonia y al 3° «Retos para la Transformación Digital».',
    status: 'Certificado',
  },
]
