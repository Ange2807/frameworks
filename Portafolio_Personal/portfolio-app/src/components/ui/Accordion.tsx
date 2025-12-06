import { useState } from 'react'
import type { AccordionItem } from '../../types/portfolio'

const Accordion = ({ items }: { items: AccordionItem[] }) => {
  const [openItem, setOpenItem] = useState<string | null>(items[0]?.id ?? null)

  const toggle = (id: string) => {
    setOpenItem((current) => (current === id ? null : id))
  }

  return (
    <div className="accordion" role="tablist">
      {items.map((item) => (
        <article key={item.id} className={`accordion-item ${openItem === item.id ? 'open' : ''}`}>
          <button className="accordion-trigger" onClick={() => toggle(item.id)}>
            <div>
              <p className="accordion-title">{item.title}</p>
              <p className="accordion-subtitle">{item.subtitle}</p>
            </div>
            <span aria-hidden>{openItem === item.id ? '−' : '+'}</span>
          </button>
          {openItem === item.id && <p className="accordion-body">{item.body}</p>}
        </article>
      ))}
    </div>
  )
}

export default Accordion
