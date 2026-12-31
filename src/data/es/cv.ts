import type { CvContent } from '../../types'

// Contenido exclusivo del CV en PDF (scripts/build-cv.mjs). Lo de Claude Code y
// el desarrollo guiado por especificaciones sale de este mismo repositorio
// (specs/, CLAUDE.md, historial de commits): no se afirma nada que no respalde.
export const cv: CvContent = {
  headline: 'Desarrollador de Software · Ingeniero de Sistemas',
  summary:
    'Ingeniero de Sistemas con experiencia desde 2019 en aplicaciones web y móviles, integración con ERP corporativos (Oracle Applications Cloud) mediante Oracle APEX, API REST y SOAP, y reportes en Oracle Analytics. Trabajo ambos extremos del stack: interfaces en React e Ionic, backends en NestJS y .NET, y la capa de datos en Oracle (PL/SQL) y PostgreSQL. Integro Claude Code y Spec Kit en mi flujo de desarrollo con especificaciones previas, planes de tareas verificables y revisión humana de cada cambio.',
  currentRoleExtra: [
    'Desarrollador, dentro del equipo, y administrador de SyTix, sistema interno de tickets y SLA con Flask, React y PostgreSQL; en ocasiones, Resolutor de tickets.',
    'Desarrollo asistido por IA con Claude Code y Spec Kit: especificaciones, criterios de aceptación, planes de tareas y verificación (tsc, lint y build) antes de publicar.',
  ],
  aiTitle: 'Desarrollo asistido por IA',
  aiBullets: [
    'Claude Code como asistente de desarrollo: yo especifico, planifico, dirijo y reviso; la IA implementa tarea por tarea con un commit por cambio.',
    'Especificaciones antes de programar, reglas en CLAUDE.md, skills y agentes, y diagramas interactivos con archify.',
  ],
  extraSkillGroups: [],
  projects: [
    { name: 'Prestly', detail: 'Plataforma web y móvil para gestionar microcréditos. React, React Native, TypeScript, Supabase.' },
    { name: 'SpotBook', detail: 'Plataforma de reserva de canchas deportivas para jugadores y propietarios. NestJS, Next.js, React Native, PostgreSQL.' },
    {
      name: 'Portafolio profesional',
      detail:
        'Sitio bilingüe (ES/EN) con tema claro/oscuro en React 19, TypeScript, Vite y Tailwind CSS; desarrollado con Claude Code y especificaciones. Desplegado en GitHub Pages.',
      url: 'jpmurcia.github.io/portafolio-Jp',
    },
    {
      name: 'Cacao Adventure',
      detail: 'Videojuego didáctico en Unity, C# y SQLite: modelado 3D, desarrollo y documentación. Publicado en Google Play.',
    },
  ],
  labels: {
    summary: 'Resumen profesional',
    experience: 'Experiencia laboral',
    education: 'Educación',
    skills: 'Habilidades técnicas',
    ai: 'Desarrollo asistido por IA',
    certifications: 'Certificaciones y cursos',
    projects: 'Proyectos',
    present: 'Actualidad',
    portfolio: 'Portafolio',
    contact: 'Contacto',
  },
}
