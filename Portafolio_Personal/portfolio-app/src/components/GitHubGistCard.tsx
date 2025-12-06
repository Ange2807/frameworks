import type { GitHubGist } from '../types/portfolio'

const GitHubGistCard = ({ gist }: { gist: GitHubGist }) => {
  return (
    <article className="github-card">
      <header>
        <h3>{gist.description}</h3>
        <span className="github-updated">
          Actualizado {new Date(gist.updatedAt).toLocaleDateString('es-MX', { month: 'short', day: 'numeric' })}
        </span>
      </header>
      <ul className="gist-files">
        {gist.files.slice(0, 3).map((file) => (
          <li key={`${gist.id}-${file.filename}`}>
            <div>
              <strong>{file.filename}</strong>
              <p>{file.language ?? 'Lenguaje no identificado'}</p>
            </div>
            <a href={file.rawUrl} target="_blank" rel="noreferrer">
              Ver raw
            </a>
          </li>
        ))}
      </ul>
      <footer className="github-links">
        <a href={gist.htmlUrl} target="_blank" rel="noreferrer">
          Abrir en GitHub
        </a>
      </footer>
    </article>
  )
}

export default GitHubGistCard
