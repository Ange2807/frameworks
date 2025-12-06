import { useState } from 'react'
import type { SkillTab } from '../../types/portfolio'

const Tabs = ({ tabs }: { tabs: SkillTab[] }) => {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id ?? '')

  return (
    <div className="tabs">
      <div className="tab-list" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-trigger ${tab.id === activeTab ? 'active' : ''}`}
            role="tab"
            aria-selected={tab.id === activeTab}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          className={`tab-panel ${tab.id === activeTab ? 'active' : ''}`}
          hidden={tab.id !== activeTab}
        >
          {tab.tagline && <p className="tab-tagline">{tab.tagline}</p>}
          <ul className="tab-skills">
            {tab.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export default Tabs
