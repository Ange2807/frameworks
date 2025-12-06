import Accordion from '../components/ui/Accordion'
import Tabs from '../components/ui/Tabs'
import SummaryCard from '../components/SummaryCard'
import SkillRadarChart from '../components/charts/SkillRadarChart'
import ProjectBarChart from '../components/charts/ProjectBarChart'
import ProjectCarousel from '../components/ProjectCarousel'
import { useAuth } from '../context/AuthContext'
import { useGitHubContent } from '../hooks/useGitHubContent'
import {
  experienceTimeline,
  personalProfile,
  skillTabs,
  summaryMetrics,
  visualAssets,
  visualCarouselMedia,
} from '../data/userContent'
import { projectCategoryStats } from '../data/projects'

const DashboardPage = () => {
  const { user } = useAuth()
  const { repos, loading: githubLoading } = useGitHubContent()

  const enhancedSummary = summaryMetrics.map((metric) => {
    if (metric.id !== 'codigo') return metric
    if (githubLoading) {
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
    : [
        { subject: 'Sin proyectos', expertise: 0, fullMark: 100 },
      ]

  return (
    <div className="dashboard-page">
      <section className="dashboard-hero">
        <p className="eyebrow">Hola {user?.name ?? personalProfile.name}</p>
        <h1>Documenta tus evidencias con métricas y componentes interactivos.</h1>
        <p>{personalProfile.status ?? 'Comparte tu estado profesional en info.txt y se mostrará aquí.'}</p>
      </section>

      <section className="summary-grid">
        {enhancedSummary.map((metric) => (
          <SummaryCard key={metric.id} {...metric} />
        ))}
      </section>

      <section className="charts-grid">
        <SkillRadarChart data={projectRadarData} />
        <ProjectBarChart data={activityData} />
      </section>

      <section className="layout-split">
        <div className="panel">
          <h2>Pestañas de habilidades</h2>
          <Tabs tabs={skillTabs} />
        </div>
        <div className="panel">
          <h2>Experiencia (Accordion)</h2>
          <Accordion items={experienceTimeline} />
        </div>
      </section>

      <section className="featured-project">
        <div className="section-header">
          <h2>Evidencias destacadas</h2>
          <p>Las primeras subidas en Ejemplos_Codigos</p>
        </div>
        {visualCarouselMedia.length ? (
          <ProjectCarousel media={visualCarouselMedia} />
        ) : (
          <p className="empty-state">Agrega archivos para verlos en el carrusel.</p>
        )}
      </section>
    </div>
  )
}

export default DashboardPage
