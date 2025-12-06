import type { GitHubRepo } from '../types/portfolio'

const formatDate = (value: string) => {
  try {
    return new Date(value).toLocaleDateString('es-MX', { year: 'numeric', month: 'short', day: 'numeric' })
  } catch (error) {
    return value
  }
}

const GitHubRepoCard = ({ repo }: { repo: GitHubRepo }) => {
  return (
    <article className="github-card">
      <header>
        <h3>{repo.name}</h3>
        <div className="github-meta">
          <span>★ {repo.stars}</span>
          <span>🍴 {repo.forks}</span>
        </div>
      </header>
      <p>{repo.description}</p>
      <div className="github-tags">
        {repo.language && <span className="badge">{repo.language}</span>}
        {repo.topics.slice(0, 3).map((topic) => (
          <span key={topic} className="chip">
            {topic}
          </span>
        ))}
      </div>
      <footer>
        <div className="github-links">
          <a href={repo.htmlUrl} target="_blank" rel="noreferrer">
            Ver repositorio
          </a>
          {repo.homepage && (
            <a href={repo.homepage} target="_blank" rel="noreferrer">
              Abrir demo
            </a>
          )}
        </div>
        <span className="github-updated">Actualizado {formatDate(repo.updatedAt)}</span>
      </footer>
    </article>
  )
}

export default GitHubRepoCard
