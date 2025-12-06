import type { CodeSnippet, PersonalProfile, SkillTab, SummaryMetric, AccordionItem, VisualAsset } from '../types/portfolio'
import rawInfo from '../../../info.txt?raw'

const imageModules = import.meta.glob<{ default: string }>(
  '../../../Ejemplos_Codigos/imagenes/**/*',
  { eager: true, import: 'default' },
)

const codeModules = import.meta.glob<string>(
  '../../../Ejemplos_Codigos/codigos/**/*',
  { eager: true, query: '?raw', import: 'default' },
)

type ParsedSection = {
  title: string
  body: string
}

const normalizeLine = (line: string) => line.trim()

const parseInfo = (input: string): PersonalProfile => {
  if (!input?.trim()) {
    return {
      name: 'Tu nombre',
      status: 'Comparte tu perfil en info.txt',
      bio: 'Completa el archivo info.txt para personalizar el portafolio.',
      traits: [],
      highlights: [],
      sections: [],
    }
  }

  const lines = input.split(/\r?\n/).map(normalizeLine).filter(Boolean)
  const keyValue: Record<string, string> = {}
  const sections: ParsedSection[] = []
  let currentSection: ParsedSection | null = null

  lines.forEach((line) => {
    if (line.includes(':')) {
      const [rawKey, ...rest] = line.split(':')
      keyValue[rawKey.toLowerCase()] = rest.join(':').trim()
      currentSection = null
      return
    }

    if (line.endsWith('?')) {
      if (currentSection) sections.push(currentSection)
      currentSection = { title: line.replace('?', '').trim(), body: '' }
      return
    }

    if (currentSection) {
      currentSection.body = currentSection.body ? `${currentSection.body} ${line}` : line
    }
  })

  if (currentSection) sections.push(currentSection)

  const traitsSource = keyValue['como soy'] ?? sections.find((section) => section.title.toLowerCase().includes('como soy'))?.body
  const traits = traitsSource
    ? traitsSource
        .replace(/soy/i, '')
        .split(/,|\./)
        .map((trait) => trait.trim())
        .filter(Boolean)
    : []

  const highlights = Object.entries(keyValue)
    .filter(([key]) => !['mi nombre', 'nombre', 'edad', 'estado', 'como soy'].includes(key))
    .map(([, value]) => value)

  return {
    name: keyValue['mi nombre'] ?? keyValue['nombre'] ?? 'Tu nombre',
    age: keyValue['edad'],
    status: keyValue['estado'],
    bio: sections.find((section) => section.title)?.body ?? traitsSource ?? 'Personaliza tu historia en info.txt',
    traits,
    highlights,
    sections: sections.map((section) => ({
      id: section.title.toLowerCase().replace(/[^a-z0-9]+/gi, '-'),
      title: section.title,
      body: section.body,
    })),
  }
}

const inferTitleFromPath = (path: string) => {
  const parts = path.split('/')
  const fileName = parts[parts.length - 1]
  return fileName
    .replace(/[-_]/g, ' ')
    .replace(/\.[^.]+$/, '')
    .replace(/\b\w/g, (match) => match.toUpperCase())
}

const inferLanguage = (fileName: string) => {
  const extension = fileName.split('.').pop()?.toLowerCase()
  const map: Record<string, string> = {
    ts: 'TypeScript',
    tsx: 'TSX',
    js: 'JavaScript',
    jsx: 'JSX',
    html: 'HTML',
    css: 'CSS',
    scss: 'SCSS',
    json: 'JSON',
    md: 'Markdown',
    txt: 'Texto',
    py: 'Python',
    java: 'Java',
    c: 'C',
    cpp: 'C++',
  }
  return (extension && map[extension]) ?? 'Código'
}

const profile = parseInfo(rawInfo ?? '')
const sectionSnippet = (title: string, body: string) => {
  const normalizedTitle = title.toLowerCase().includes('como soy') ? 'Notas personales' : title
  if (normalizedTitle === 'Notas personales') {
    return 'Nota profesional: priorizo la documentación de cada entrega, comunico bloqueos con el equipo y valido los cambios antes de publicar.'
  }

  return `${normalizedTitle}: ${body.substring(0, 96)}...`
}
const engineerQualities = [
  'Pensamiento lógico',
  'Resolución de problemas',
  'Aprendizaje continuo',
  'Control de versiones (Git)',
  'Trabajo en equipo',
  'Documentación clara',
]

export const visualAssets: VisualAsset[] = Object.entries(imageModules).map(([path, mod], index) => {
  const url = typeof mod === 'string' ? mod : mod.default
  const title = inferTitleFromPath(path)
  const type = /\.(mp4|webm|mov)$/i.test(path) ? 'video' : 'image'
  return {
    id: `asset-${index}`,
    fileName: path.split('/').pop() ?? `asset-${index}`,
    title,
    url,
    type,
  }
})

export const codeSnippets: CodeSnippet[] = Object.entries(codeModules).map(([path, content], index) => {
  const fileName = path.split('/').pop() ?? `snippet-${index}`
  return {
    id: `snippet-${index}`,
    title: inferTitleFromPath(path),
    path: fileName,
    language: inferLanguage(fileName),
    content,
  }
})

const baseSummaryMetrics: SummaryMetric[] = [
  {
    id: 'images',
    label: 'Capturas y vistas',
    value: `${visualAssets.length}`,
    detail: 'Archivos en Ejemplos_Codigos/imagenes',
  },
  {
    id: 'codigo',
    label: 'Código local',
    value: `${codeSnippets.length}`,
    detail: 'Ejemplos en Ejemplos_Codigos/codigos',
  },
  {
    id: 'status',
    label: 'Rol actual',
    value: profile.status ?? 'Define tu estado',
    detail: profile.age ? `Edad: ${profile.age}` : 'Añade tu edad en info.txt',
  },
]

export const summaryMetrics: SummaryMetric[] = profile.traits.length
  ? [
      ...baseSummaryMetrics,
      {
        id: 'traits',
        label: 'Cualidades',
        value: `${profile.traits.length}`,
        detail: profile.traits.slice(0, 2).join(', '),
      },
    ]
  : baseSummaryMetrics

export const skillTabs: SkillTab[] = [
  {
    id: 'cualidades',
    label: 'Cualidades',
    tagline: 'Cualidades de un ingeniero en computación junior',
    skills: engineerQualities,
  },
  {
    id: 'inspiracion',
    label: 'Notas rápidas',
    tagline: '',
    skills: profile.sections.length
      ? profile.sections.map((section) => sectionSnippet(section.title, section.body))
      : [
          'Define lo que estás desarrollando esta semana.',
          'Anota bugs, ideas o features que quieras construir pronto.',
          'Escribe aprendizajes clave después de cada proyecto.',
        ],
  },
]

export const experienceTimeline: AccordionItem[] = profile.sections.length
  ? profile.sections.map((section) => ({
      id: section.id,
      title: section.title,
      subtitle: profile.status ?? profile.name,
      body: section.body,
    }))
  : [
      {
        id: 'info-placeholder',
        title: 'Añade más contenido en info.txt',
        subtitle: 'Se reflejará automáticamente aquí',
        body: 'Puedes crear secciones escribiendo líneas que terminen con "?" y continuando con el texto. Cada sección se convertirá en un bloque del acordeón.',
      },
    ]

export const personalProfile = profile

export const visualCarouselMedia: Array<{ type: 'image' | 'video'; src: string; title: string }> = visualAssets.slice(0, 5).map((asset) => ({
  type: asset.type,
  src: asset.url,
  title: asset.title,
}))