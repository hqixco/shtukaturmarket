import type { AudienceBenefitItem } from '../../types/storefront'
import './benefit-stat-card.css'

type BenefitStatCardProps = {
  item: AudienceBenefitItem
}

function BenefitIcon({ icon }: { icon: string }) {
  if (icon === 'clients') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 5a3.25 3.25 0 1 1 0 6.5A3.25 3.25 0 0 1 12 5Z" />
        <path d="M6.75 19a5.25 5.25 0 0 1 10.5 0" />
        <path d="M5 10.5h2.25M16.75 10.5H19M12 2.75V5" />
      </svg>
    )
  }

  if (icon === 'year') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 4.75v3.5M17 4.75v3.5M5.75 8.25h12.5" />
        <path d="M6.75 6.25h10.5A1.5 1.5 0 0 1 18.75 7.75v9.5a1.5 1.5 0 0 1-1.5 1.5H6.75a1.5 1.5 0 0 1-1.5-1.5v-9.5a1.5 1.5 0 0 1 1.5-1.5Z" />
        <path d="M9 12h3v3H9z" />
      </svg>
    )
  }

  if (icon === 'delivery') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3.75 7.25h10.5v7.5H3.75zM14.25 9.25h3.5l2.5 3v2.5h-6" />
        <path d="M7.25 18.25a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3ZM17.25 18.25a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.5 6.5h11v11h-11z" />
      <path d="m9 12 2 2 4-4M8 3.75h8M8 20.25h8M3.75 8v8M20.25 8v8" />
    </svg>
  )
}

function renderTitle(item: AudienceBenefitItem) {
  if (!item.accent) {
    return <h3 className="benefit-stat-card__title">{item.title}</h3>
  }

  return (
    <h3 className="benefit-stat-card__title">
      500+
      <span className="benefit-stat-card__title-subline">клиентов</span>
    </h3>
  )
}

export function BenefitStatCard({ item }: BenefitStatCardProps) {
  return (
    <article className="benefit-stat-card">
      <span className="benefit-stat-card__icon">
        <BenefitIcon icon={item.icon} />
      </span>
      <div className="benefit-stat-card__content">
        {renderTitle(item)}
        <p className="benefit-stat-card__description">{item.description}</p>
      </div>
    </article>
  )
}
