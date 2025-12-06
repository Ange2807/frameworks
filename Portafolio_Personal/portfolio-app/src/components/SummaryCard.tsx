import type { SummaryMetric } from '../types/portfolio'

const SummaryCard = ({ label, value, detail }: SummaryMetric) => {
  return (
    <div className="summary-card">
      <p className="summary-label">{label}</p>
      <p className="summary-value">{value}</p>
      <p className="summary-detail">{detail}</p>
    </div>
  )
}

export default SummaryCard
