import VisualAssetCard from '../components/VisualAssetCard'
import CodeSnippetCard from '../components/CodeSnippetCard'
import GitHubRepoCard from '../components/GitHubRepoCard'
import GitHubGistCard from '../components/GitHubGistCard'
import { useGitHubContent } from '../hooks/useGitHubContent'
import { codeSnippets, personalProfile, visualAssets } from '../data/userContent'

const ProjectsPage = () => {
  const githubUser = 'Ange2807'
  const { repos, gists, loading, error } = useGitHubContent()

  return (
    <div className="projects-page">
      <div className="section-header">
        <div>
          <p className="eyebrow">Repositorio personal</p>
          <h1>Evidencias y código de {personalProfile.name}</h1>
        </div>
        <p>
          Sube imágenes a <code>Ejemplos_Codigos/imagenes</code>. El código se sincroniza automáticamente desde tu cuenta de
          GitHub (<strong>{githubUser}</strong>) y puedes complementar con archivos locales si vuelves a crear la carpeta
          <code>Ejemplos_Codigos/codigos</code>.
        </p>
      </div>

      <section>
        <div className="section-header">
          <h2>Galería visual</h2>
          <span>{visualAssets.length} archivos detectados</span>
        </div>
        {visualAssets.length ? (
          <div className="project-grid">
            {visualAssets.map((asset) => (
              <VisualAssetCard key={asset.id} asset={asset} />
            ))}
          </div>
        ) : (
          <p className="empty-state">
            Aún no hay imágenes. Coloca capturas o videos en la carpeta indicada para mostrarlas aquí.
          </p>
        )}
      </section>

      <section className="code-gallery">
        <div className="section-header">
          <h2>Código local</h2>
          <span>{codeSnippets.length} archivos detectados</span>
        </div>
        {codeSnippets.length ? (
          <div className="code-grid">
            {codeSnippets.map((snippet) => (
              <CodeSnippetCard key={snippet.id} snippet={snippet} />
            ))}
          </div>
        ) : (
          <p className="empty-state">
            Crea la carpeta <code>Ejemplos_Codigos/codigos</code> si deseas preservar fragmentos locales además de GitHub.
          </p>
        )}
      </section>

      <section>
        <div className="section-header">
          <h2>Repositorios de GitHub</h2>
          <span>{githubUser}</span>
        </div>
        {error ? (
          <p className="error-state">{error}</p>
        ) : loading ? (
          <p className="empty-state">Consultando proyectos públicos...</p>
        ) : repos.length ? (
          <div className="github-grid">
            {repos.map((repo) => (
              <GitHubRepoCard key={repo.id} repo={repo} />
            ))}
          </div>
        ) : (
          <p className="empty-state">No se encontraron repositorios públicos.</p>
        )}
      </section>

      <section>
        <div className="section-header">
          <h2>Gists y fragmentos en GitHub</h2>
          <span>{gists.length ? `${gists.length} piezas de código público` : githubUser}</span>
        </div>
        {error ? (
          <p className="error-state">{error}</p>
        ) : loading ? (
          <p className="empty-state">Sincronizando código...</p>
        ) : gists.length ? (
          <div className="github-grid">
            {gists.map((gist) => (
              <GitHubGistCard key={gist.id} gist={gist} />
            ))}
          </div>
        ) : (
          <p className="empty-state">No hay gists públicos para mostrar.</p>
        )}
      </section>
    </div>
  )
}

export default ProjectsPage
