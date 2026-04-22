import type { WhyUsItem } from '../../types/storefront'
import './why-us-card.css'

type WhyUsCardProps = {
  item: WhyUsItem
}

function WhyUsIcon({ icon }: { icon: string }) {
  if (icon === 'assortment') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.5 6.5h11v11h-11z" />
        <path d="M9 9h6M9 12h6M9 15h4" />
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

  if (icon === 'support') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 5a3.25 3.25 0 1 1 0 6.5A3.25 3.25 0 0 1 12 5Z" />
        <path d="M6.75 19a5.25 5.25 0 0 1 10.5 0" />
        <path d="M4.75 11.5v1.5a1.5 1.5 0 0 0 1.5 1.5h.5M19.25 11.5v1.5a1.5 1.5 0 0 1-1.5 1.5h-.5" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.25 8.25h9.5v8.5h-9.5z" />
      <path d="M9.25 5.75h5.5v2.5h-5.5zM4.75 10.75h2.5M16.75 10.75h2.5M9.5 13h5" />
    </svg>
  )
}

export function WhyUsCard({ item }: WhyUsCardProps) {
  return (
    <article className="why-us-card">
      <span className="why-us-card__icon">
        <WhyUsIcon icon={item.icon} />
      </span>
      <div className="why-us-card__content">
        <h3 className="why-us-card__title">{item.title}</h3>
        <p className="why-us-card__description">{item.description}</p>
      </div>
    </article>
  )
}
