import type { AudienceBenefitItem } from '../../types/storefront'
import './benefit-stat-card.css'

type BenefitStatCardProps = {
  item: AudienceBenefitItem
}

function BenefitIcon({ icon }: { icon: string }) {
  if (icon === 'clients') {
    return <img src="/hr-group (1).svg" alt="" aria-hidden="true" />
  }

  if (icon === 'year') {
    return <img src="/rectangle-pro (1).svg" alt="" aria-hidden="true" />
  }

  if (icon === 'delivery') {
    return <img src="/truck-arrow-right (1).svg" alt="" aria-hidden="true" />
  }

  if (icon === 'brands') {
    return <img src="/box-circle-check (1).svg" alt="" aria-hidden="true" />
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
      Более 500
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
