import { useEffect, useState } from 'react'
import type { GitHubGist, GitHubRepo } from '../types/portfolio'

const GITHUB_USER = 'Ange2807'

const baseHeaders: HeadersInit = {
  Accept: 'application/vnd.github+json',
}

type GitHubState = {
  repos: GitHubRepo[]
  gists: GitHubGist[]
  loading: boolean
  error?: string
}

const mapRepo = (repo: any): GitHubRepo => ({
  id: repo.id,
  name: repo.name,
  description: repo.description ?? 'Sin descripción aún.',
  htmlUrl: repo.html_url,
  homepage: repo.homepage,
  language: repo.language ?? 'Sin lenguaje',
  topics: repo.topics ?? [],
  stars: repo.stargazers_count ?? 0,
  forks: repo.forks_count ?? 0,
  updatedAt: repo.updated_at,
})

const mapGist = (gist: any): GitHubGist => ({
  id: gist.id,
  description: gist.description || 'Snippet compartido en GitHub',
  htmlUrl: gist.html_url,
  files: Object.values(gist.files ?? {}).map((file: any) => ({
    filename: file.filename,
    language: file.language,
    rawUrl: file.raw_url,
  })),
  updatedAt: gist.updated_at,
})

export const useGitHubContent = () => {
  const [state, setState] = useState<GitHubState>({ repos: [], gists: [], loading: true })

  useEffect(() => {
    const controller = new AbortController()
    let cancelled = false

    const fetchContent = async () => {
      setState((prev) => ({ ...prev, loading: true, error: undefined }))
      try {
        const [repoResponse, gistResponse] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=6&sort=updated`, {
            headers: baseHeaders,
            signal: controller.signal,
          }),
          fetch(`https://api.github.com/users/${GITHUB_USER}/gists?per_page=6`, {
            headers: baseHeaders,
            signal: controller.signal,
          }),
        ])

        if (!repoResponse.ok) {
          throw new Error(`No se pudieron obtener los repos: ${repoResponse.status}`)
        }
        if (!gistResponse.ok) {
          throw new Error(`No se pudieron obtener los gists: ${gistResponse.status}`)
        }

        const repoData = (await repoResponse.json()) as any[]
        const gistData = (await gistResponse.json()) as any[]

        if (!cancelled) {
          setState({
            repos: repoData.map(mapRepo),
            gists: gistData.map(mapGist),
            loading: false,
          })
        }
      } catch (error) {
        if (cancelled || (error instanceof DOMException && error.name === 'AbortError')) return
        const message = error instanceof Error ? error.message : 'Error desconocido al cargar GitHub'
        setState({ repos: [], gists: [], loading: false, error: message })
      }
    }

    fetchContent()

    return () => {
      cancelled = true
      controller.abort()
    }
  }, [])

  return state
}
