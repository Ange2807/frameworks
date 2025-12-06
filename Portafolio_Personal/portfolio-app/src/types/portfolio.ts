export type AuthUser = {
  name: string
  email: string
}

export type SkillTab = {
  id: string
  label: string
  tagline: string
  skills: string[]
}

export type AccordionItem = {
  id: string
  title: string
  subtitle: string
  body: string
}

export type SummaryMetric = {
  id: string
  label: string
  value: string
  detail: string
}

export type VisualAsset = {
  id: string
  fileName: string
  title: string
  url: string
  type: 'image' | 'video'
}

export type CodeSnippet = {
  id: string
  title: string
  path: string
  language: string
  content: string
}

export type ProjectMedia = {
  type: 'image' | 'video'
  src: string
  title: string
}

export type Project = {
  id: string
  title: string
  summary: string
  description: string
  category: string
  tech: string[]
  cover: string
  gallery: ProjectMedia[]
  repoUrl: string
  liveUrl?: string
  badges: string[]
  year: number
  impact: string
  linesOfCode: number
}

export type ProjectCategoryStat = {
  category: string
  total: number
}

export type GitHubRepo = {
  id: number
  name: string
  description: string
  htmlUrl: string
  homepage?: string | null
  language: string
  topics: string[]
  stars: number
  forks: number
  updatedAt: string
}

export type GitHubGist = {
  id: string
  description: string
  htmlUrl: string
  files: Array<{
    filename: string
    language: string | null
    rawUrl: string
  }>
  updatedAt: string
}

export type PersonalProfile = {
  name: string
  age?: string
  status?: string
  bio: string
  traits: string[]
  highlights: string[]
  sections: Array<{
    id: string
    title: string
    body: string
  }>
}

export type ActivityStat = {
  category: string
  total: number
}
