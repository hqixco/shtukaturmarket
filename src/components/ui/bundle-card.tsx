import type { BundleItem } from '../../types/storefront'
import './bundle-card.css'

type BundleCardProps = {
  item: BundleItem
  onSelect: () => void
}

function CheckIcon() {
  return (
    <span className="bundle-card__item-icon" aria-hidden="true">
      <svg viewBox="0 0 16 16">
        <path d="m3.5 8.25 2.5 2.5 6-6" />
      </svg>
    </span>
  )
}

export function BundleCard({ item, onSelect }: BundleCardProps) {
  return (
    <article className="bundle-card">
      <h3 className="bundle-card__title">{item.title}</h3>
      <div className="bundle-card__content">
        <div className="bundle-card__image-wrap">
          <img className="bundle-card__image" src={item.image} alt={item.title} />
          {item.extraImage ? (
            <img className="bundle-card__extra-image" src={item.extraImage} alt="" aria-hidden="true" />
          ) : null}
        </div>

        <ul className="bundle-card__list">
          {item.bullets.map((bullet) => (
            <li className="bundle-card__item" key={bullet}>
              <CheckIcon />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      <button className="bundle-card__button" type="button" onClick={onSelect}>
        {item.buttonLabel}
      </button>
    </article>
  )
}
