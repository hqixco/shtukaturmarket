import type { ReactNode } from 'react'
import './filter-section-card.css'

type FilterSectionCardProps = {
  title: string
  actionLabel?: string
  onActionClick?: () => void
  children: ReactNode
}

export function FilterSectionCard({
  title,
  actionLabel,
  onActionClick,
  children,
}: FilterSectionCardProps) {
  return (
    <section className="filter-section-card">
      <div className="filter-section-card__header">
        <h2>{title}</h2>
        {actionLabel ? (
          <button type="button" onClick={onActionClick}>
            {actionLabel}
          </button>
        ) : null}
      </div>
      {children}
    </section>
  )
}
