import type { AccordionItem, SkillTab, SummaryMetric } from '../types/portfolio'
import { projects } from './projects'

export const skillRadarData = [
  { subject: 'Frontend', expertise: 92, fullMark: 100 },
  { subject: 'Backend', expertise: 76, fullMark: 100 },
  { subject: 'DataViz', expertise: 81, fullMark: 100 },
  { subject: 'UX Engineering', expertise: 88, fullMark: 100 },
  { subject: 'DevOps', expertise: 63, fullMark: 100 },
]

export const skillTabs: SkillTab[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    tagline: 'Componentes escalables y performance-first.',
    skills: ['React', 'TypeScript', 'Vite', 'CSS Modules', 'Storybook'],
  },
  {
    id: 'backend',
    label: 'Backend',
    tagline: 'APIs limpias y observables.',
    skills: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Prisma'],
  },
  {
    id: 'data',
    label: 'Data & Visualización',
    tagline: 'Narrativas con datos accionables.',
    skills: ['Recharts', 'D3.js', 'WebGL', 'Cypress', 'Testing Library'],
  },
  {
    id: 'tooling',
    label: 'Tooling',
    tagline: 'Automatización y DX.',
    skills: ['GitHub Actions', 'Docker', 'Nx', 'Vitest', 'Playwright'],
  },
]

export const experienceTimeline: AccordionItem[] = [
  {
    id: '2024-products',
    title: 'Tech Lead · Studio Remix',
    subtitle: '2024 — Presente',
    body: 'Dirigí un equipo de 4 personas lanzando experiencias interactivas para retail. Implementé análisis de uso y experimentos A/B con mejoras de conversión del 18%.',
  },
  {
    id: '2023-banking',
    title: 'Senior Frontend · Fintek',
    subtitle: '2022 — 2023',
    body: 'Migré dashboards legacy a React + TypeScript, agregando módulos de accesibilidad y pruebas end-to-end. El tiempo de carga se redujo de 6s a 1.8s.',
  },
  {
    id: '2021-labs',
    title: 'Product Engineer · Maker Labs',
    subtitle: '2020 — 2022',
    body: 'Construí librerías internas de componentes y pipelines CI/CD reutilizados por 12 squads.',
  },
]

export const summaryMetrics: SummaryMetric[] = [
  {
    id: 'projects',
    label: 'Proyectos entregados',
    value: `${projects.length}+`,
    detail: '6 casos destacados documentados',
  },
  {
    id: 'impact',
    label: 'Impacto promedio',
    value: '28% ↑',
    detail: 'Mejoras en métricas de negocio',
  },
  {
    id: 'mentoring',
    label: 'Mentorías',
    value: '40h',
    detail: 'Sesiones 1:1 en 2024',
  },
  {
    id: 'testing',
    label: 'Cobertura pruebas',
    value: '82%',
    detail: 'Promedio en proyectos activos',
  },
]
