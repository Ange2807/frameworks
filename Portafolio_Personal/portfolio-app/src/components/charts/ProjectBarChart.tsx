import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { ActivityStat } from '../../types/portfolio'

const ProjectBarChart = ({ data }: { data: ActivityStat[] }) => {
  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3>Actividad reciente</h3>
        <p>Conteo de visuales vs repositorios sincronizados</p>
      </div>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} barSize={36}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="category" stroke="#94a3b8" tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} allowDecimals={false} />
          <Tooltip cursor={{ fill: 'rgba(148, 163, 184, 0.12)' }} />
          <Bar dataKey="total" fill="#6366f1" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default ProjectBarChart
