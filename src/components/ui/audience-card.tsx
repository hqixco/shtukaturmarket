import type { AudienceCardItem } from '../../types/storefront'
import './audience-card.css'

type AudienceCardProps = {
  item: AudienceCardItem
}

function AudienceIcon({ icon }: { icon: string }) {
  if (icon === 'master') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 4.75a3.25 3.25 0 1 1 0 6.5 3.25 3.25 0 0 1 0-6.5Z" />
        <path d="M6.5 19.25a5.5 5.5 0 0 1 11 0" />
        <path d="M4.75 10.5h2.5M16.75 10.5h2.5M12 2.75v2" />
      </svg>
    )
  }

  if (icon === 'brigade') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.25 9.25a2.25 2.25 0 1 1 0 4.5 2.25 2.25 0 0 1 0-4.5Z" />
        <path d="M16.75 9.25a2.25 2.25 0 1 1 0 4.5 2.25 2.25 0 0 1 0-4.5Z" />
        <path d="M12 6.75a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z" />
        <path d="M3.75 19.25a3.5 3.5 0 0 1 5.5-2.84M20.25 19.25a3.5 3.5 0 0 0-5.5-2.84M8.5 19.25a3.5 3.5 0 0 1 7 0" />
      </svg>
    )
  }

  if (icon === 'contractor') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 4.75h10a1.25 1.25 0 0 1 1.25 1.25v12A1.25 1.25 0 0 1 17 19.25H7A1.25 1.25 0 0 1 5.75 18V6A1.25 1.25 0 0 1 7 4.75Z" />
        <path d="M9 8.25h6M9 11.75h6M9 15.25h3.5" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.75 19.25V9.5l5.25-4.75 5.25 4.75v9.75" />
      <path d="M4.75 19.25h14.5M9.25 19.25v-4.5h5.5v4.5M8.75 9.75h.01M12 9.75h.01M15.25 9.75h.01" />
    </svg>
  )
}

export function AudienceCard({ item }: AudienceCardProps) {
  return (
    <article className="audience-card">
      <span className="audience-card__icon">
        <AudienceIcon icon={item.icon} />
      </span>
      <div className="audience-card__content">
        <h3 className="audience-card__title">{item.title}</h3>
        <p className="audience-card__description">{item.description}</p>
      </div>
    </article>
  )
}
