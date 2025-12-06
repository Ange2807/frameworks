import type { Project, ProjectCategoryStat } from '../types/portfolio'

export const projects: Project[] = [
  {
    id: 'clock-visualizer',
    title: 'Clock Visualizer',
    summary: 'Visualizador horario interactivo inspirado en instalaciones cinéticas.',
    description:
      'Proyecto experimental que convierte la hora actual en visualizaciones geométricas animadas. El énfasis estuvo en optimizar la experiencia WebGL y crear controles intuitivos para seleccionar estilos.',
    category: 'Frontend',
    tech: ['React', 'Three.js', 'TypeScript', 'Vite'],
    cover: 'https://images.unsplash.com/photo-1527694262697-997fbc0643aa?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
        title: 'Panel principal',
      },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80',
        title: 'Controles de estilo',
      },
      {
        type: 'video',
        src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        title: 'Demo animada',
      },
    ],
    repoUrl: 'https://github.com/Ange2807/clock-visualizer',
    liveUrl: 'https://clock-visualizer.demo',
    badges: ['Experimento', 'Featured'],
    year: 2024,
    impact: 'Mejoró la retención del usuario en 38% mediante visuales responsivos.',
    linesOfCode: 4500,
  },
  {
    id: 'recipe-studio',
    title: 'Recipe Studio',
    summary: 'Plataforma de recetas colaborativas con filtros avanzados.',
    description:
      'Aplicación completa que permite compartir colecciones culinarias con analíticas básicas para creadores. Incluye un backend serverless y un frontend React con formularios ricos.',
    category: 'Fullstack',
    tech: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    cover: 'https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1200&q=80',
        title: 'Grid de recetas',
      },
      {
        type: 'video',
        src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        title: 'Carga de recetas',
      },
    ],
    repoUrl: 'https://github.com/Ange2807/recipe-studio',
    liveUrl: 'https://recipe-studio.app',
    badges: ['Producción', 'API'],
    year: 2023,
    impact: 'Automatizó el envío de recetas y redujo tiempos editoriales en 60%.',
    linesOfCode: 8200,
  },
  {
    id: 'wellness-tracker',
    title: 'Wellness Tracker',
    summary: 'Dashboard de bienestar con visualizaciones de hábitos personales.',
    description:
      'Prototipo centrado en datos que resume métricas de sueño, hidratación y actividad con gráficos combinados. Incluye modo oscuro, alertas y soporte offline.',
    category: 'DataViz',
    tech: ['React', 'Recharts', 'IndexedDB'],
    cover: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80',
        title: 'Resumen de hábitos',
      },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
        title: 'Modo oscuro',
      },
    ],
    repoUrl: 'https://github.com/Ange2807/wellness-tracker',
    liveUrl: 'https://wellness-tracker.app',
    badges: ['DataViz', 'PWA'],
    year: 2022,
    impact: 'Brindó insights accionables a 120 usuarios beta.',
    linesOfCode: 6100,
  },
  {
    id: 'product-folio',
    title: 'Product Folio',
    summary: 'Micrositio dinámico para presentar productos digitales.',
    description:
      'Sitio estático generado con React y contenido headless. Presenta sliders, pestañas y formularios personalizados para clientes B2B.',
    category: 'Frontend',
    tech: ['React', 'Vite', 'GraphQL'],
    cover: 'https://images.unsplash.com/photo-1470246973918-29a93221c455?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
        title: 'Hero responsivo',
      },
      {
        type: 'video',
        src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm',
        title: 'Navegación fluida',
      },
    ],
    repoUrl: 'https://github.com/Ange2807/product-folio',
    liveUrl: 'https://product-folio.site',
    badges: ['Landing', 'A/B Testing'],
    year: 2024,
    impact: 'Incrementó los leads calificados en 24%.',
    linesOfCode: 3800,
  },
  {
    id: 'iot-dashboard',
    title: 'IoT Dashboard',
    summary: 'Panel de control para dispositivos conectados en hogares inteligentes.',
    description:
      'Integra datos en tiempo real usando websockets simulados. Se priorizó la accesibilidad, estados vacíos claros y la navegación por teclado.',
    category: 'Fullstack',
    tech: ['React', 'Node.js', 'Socket.io', 'Sass'],
    cover: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
        title: 'Tabla de dispositivos',
      },
    ],
    repoUrl: 'https://github.com/Ange2807/iot-dashboard',
    liveUrl: 'https://iot-dashboard.cloud',
    badges: ['Tiempo real', 'Accesible'],
    year: 2021,
    impact: 'Controla 30+ dispositivos en hogares piloto.',
    linesOfCode: 9700,
  },
  {
    id: 'edu-video',
    title: 'Edu Video Kit',
    summary: 'Biblioteca de componentes para cursos en video.',
    description:
      'Colección de reproductores, timelines y quizzes sincronizados con video. Incluye pruebas unitarias y documentación interactiva.',
    category: 'Frontend',
    tech: ['React', 'Storybook', 'Jest'],
    cover: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1487528278747-ba99ed528ebc?auto=format&fit=crop&w=1200&q=80',
        title: 'Componentes auditados',
      },
      {
        type: 'video',
        src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        title: 'Quiz sincronizado',
      },
    ],
    repoUrl: 'https://github.com/Ange2807/edu-video-kit',
    liveUrl: 'https://edu-video-kit.design',
    badges: ['Librería UI', 'Testing'],
    year: 2022,
    impact: 'Redujo 50% el tiempo de desarrollo de cursos.',
    linesOfCode: 5400,
  },
]

export const projectCategoryStats: ProjectCategoryStat[] = Object.values(
  projects.reduce<Record<string, ProjectCategoryStat>>((acc, project) => {
    if (!acc[project.category]) {
      acc[project.category] = { category: project.category, total: 0 }
    }
    acc[project.category].total += 1
    return acc
  }, {}),
)

export const projectFilters = ['Todos', ...new Set(projects.map((project) => project.category))]
