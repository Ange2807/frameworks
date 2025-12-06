import { Link } from 'react-router-dom'
import personalPhoto from '../../../yo/WhatsApp Image 2025-12-06 at 09.54.49_2c562616.jpg'
import SummaryCard from '../components/SummaryCard'
import SkillRadarChart from '../components/charts/SkillRadarChart'
import ProjectBarChart from '../components/charts/ProjectBarChart'
import Tabs from '../components/ui/Tabs'
import Accordion from '../components/ui/Accordion'
import VisualAssetCard from '../components/VisualAssetCard'
import CodeSnippetCard from '../components/CodeSnippetCard'
import GitHubRepoCard from '../components/GitHubRepoCard'
import GitHubGistCard from '../components/GitHubGistCard'
import { useAuth } from '../context/AuthContext'
import { useGitHubContent } from '../hooks/useGitHubContent'
import { codeSnippets, personalProfile, skillTabs, summaryMetrics, visualAssets } from '../data/userContent'
import { projectCategoryStats } from '../data/projects'

const LandingPage = () => {
  const { user } = useAuth()
  const githubUser = 'Ange2807'
  const { repos, gists, loading, error } = useGitHubContent()
  const previewMedia = visualAssets.slice(0, 3)
  const heroAsset = visualAssets[0]
  const heroImageUrl = personalPhoto || (heroAsset?.type === 'image' ? heroAsset.url : undefined)
  const heroVideoUrl = !heroImageUrl && heroAsset?.type === 'video' ? heroAsset.url : undefined
  const hasGists = gists.length > 0
  const shouldShowGistsSection = loading || Boolean(error) || hasGists

  const enhancedSummary = summaryMetrics.map((metric) => {
    if (metric.id !== 'codigo') return metric
    if (loading) {
      return { ...metric, value: '...', detail: 'Sincronizando repositorios públicos' }
    }
    return {
      ...metric,
      value: `${repos.length}`,
      detail: repos.length ? 'Repos públicos en GitHub' : 'Aún no hay repos públicos disponibles',
    }
  })

  const activityData = [
    { category: 'Visuales', total: visualAssets.length },
    { category: 'Repositorios', total: repos.length },
  ]

  const maxCategoryTotal = projectCategoryStats.reduce((max, stat) => Math.max(max, stat.total), 1)
  const projectRadarData = projectCategoryStats.length
    ? projectCategoryStats.map((stat) => ({
        subject: stat.category,
        expertise: Math.round((stat.total / maxCategoryTotal) * 100),
        fullMark: 100,
      }))
    : [{ subject: 'Sin proyectos', expertise: 0, fullMark: 100 }]

  const accordionItems = [
    {
      id: 'github-projects',
      title: 'Proyectos de GitHub',
      subtitle: loading ? 'Sincronizando repositorios...' : `${repos.length} repos públicos detectados`,
      body: loading
        ? 'Consultando tus repos en tiempo real.'
        : repos.length
            ? repos.map((repo) => repo.name).join(', ')
            : 'Agrega repos públicos o verifica tu cuenta de GitHub para mostrarlos aquí.',
    },
    {
      id: 'gallery-assets',
      title: 'Galería de imágenes y videos',
      subtitle: `${visualAssets.length} archivos locales sincronizados`,
      body: visualAssets.length
        ? visualAssets
            .map((asset) => asset.fileName.replace(/\.[^.]+$/, ''))
            .join(', ')
        : 'Coloca material en Ejemplos_Codigos/imagenes para listarlo automáticamente.',
    },
  ]

  return (
    <div className="landing-page">
      <section id="inicio" className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Portafolio</p>
          <h1>{personalProfile.name}</h1>
          <p>{personalProfile.bio}</p>
          {!user && (
            <div className="hero-cta">
              <Link to="/register" className="solid-btn">
                Crear cuenta
              </Link>
              <Link to="/login" className="ghost-btn">
                Iniciar sesión
              </Link>
            </div>
          )}
        </div>
        <div className="hero-media">
          {heroImageUrl ? (
            <img
              src={heroImageUrl}
              alt={`Retrato de ${personalProfile.name}`}
              className="hero-image"
            />
          ) : heroVideoUrl ? (
            <video
              src={heroVideoUrl}
              className="hero-video"
              autoPlay
              muted
              loop
              playsInline
            />
          ) : (
            <div className="hero-placeholder">
              <p>
                Agrega archivos a <code>Ejemplos_Codigos/imagenes</code> para mostrarlos aquí.
              </p>
              <p>El primer archivo será la portada del portafolio.</p>
            </div>
          )}
        </div>
      </section>

      <section className="preview-projects">
        <div className="section-header">
          <h2>Evidencias recientes</h2>
          <a href="#proyectos">Ver todos los proyectos →</a>
        </div>
        {previewMedia.length ? (
          <div className="preview-grid">
            {previewMedia.map((asset) => (
              <article key={asset.id} className="preview-card">
                {asset.type === 'image' ? (
                  <img src={asset.url} alt={asset.title} />
                ) : (
                  <video src={asset.url} controls preload="metadata" />
                )}
                <div>
                  <p className="project-category">{asset.fileName}</p>
                  <h3>{asset.title}</h3>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="empty-state">
            Aún no hay visuales. Agrega archivos a la carpeta <code>Ejemplos_Codigos/imagenes</code> para mostrarlos aquí.
          </p>
        )}
      </section>

      <section id="panel" className="dashboard-page">
        <div className="dashboard-hero">
          <h2>Información personal</h2>
        </div>

        <div className="summary-grid">
          {enhancedSummary.map((metric) => (
            <SummaryCard key={metric.id} {...metric} />
          ))}
        </div>

        <div className="charts-grid">
          <SkillRadarChart data={projectRadarData} />
          <ProjectBarChart data={activityData} />
        </div>

        <div className="layout-split">
          <div className="panel">
            <h2>Pestañas de habilidades</h2>
            <Tabs tabs={skillTabs} />
          </div>
          <div className="panel">
            <h2>Experiencia</h2>
            <Accordion items={accordionItems} />
          </div>
        </div>

      </section>

      <section id="proyectos" className="projects-page">
        <div className="section-header">
          <div>
            <p className="eyebrow">Repositorio personal</p>
            <h2>Evidencias y código de {personalProfile.name}</h2>
          </div>
          <p>
            Sube imágenes a <code>Ejemplos_Codigos/imagenes</code>. El código se sincroniza automáticamente desde tu cuenta de
            GitHub (<strong>{githubUser}</strong>) y puedes complementar con archivos locales si vuelves a crear la carpeta
            <code>Ejemplos_Codigos/codigos</code>.
          </p>
        </div>

        <section>
          <div className="section-header">
            <h3>Galería visual</h3>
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

        {codeSnippets.length ? (
          <section className="code-gallery">
            <div className="section-header">
              <h3>Código local</h3>
              <span>{codeSnippets.length} archivos detectados</span>
            </div>
            <div className="code-grid">
              {codeSnippets.map((snippet) => (
                <CodeSnippetCard key={snippet.id} snippet={snippet} />
              ))}
            </div>
          </section>
        ) : null}

        <section>
          <div className="section-header">
            <h3>Repositorios de GitHub</h3>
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

        {shouldShowGistsSection && (
          <section>
            <div className="section-header">
              <h3>Gists y fragmentos en GitHub</h3>
              <span>{hasGists ? `${gists.length} piezas de código público` : githubUser}</span>
            </div>
            {error ? (
              <p className="error-state">{error}</p>
            ) : loading ? (
              <p className="empty-state">Sincronizando código...</p>
            ) : (
              <div className="github-grid">
                {gists.map((gist) => (
                  <GitHubGistCard key={gist.id} gist={gist} />
                ))}
              </div>
            )}
          </section>
        )}
      </section>
    </div>
  )
}

export default LandingPage
