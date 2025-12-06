import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from 'recharts'

const SkillRadarChart = ({
  data,
}: {
  data: { subject: string; expertise: number; fullMark: number }[]
}) => {
  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3>Mapa de proyectos</h3>
        <p>Comparativa por categoría del portafolio</p>
      </div>
      <ResponsiveContainer width="100%" height={320}>
        <RadarChart data={data} outerRadius="80%">
          <PolarGrid strokeDasharray="4 4" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#94a3b8' }} />
          <Radar
            dataKey="expertise"
            stroke="#22d3ee"
            fill="#22d3ee"
            fillOpacity={0.4}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default SkillRadarChart
