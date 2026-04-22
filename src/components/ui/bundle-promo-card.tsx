import type { BundleItem } from '../../types/storefront'
import './bundle-promo-card.css'

type BundlePromoCardProps = {
  item: BundleItem
  onSelect: () => void
}

function CheckIcon() {
  return (
    <span className="bundle-promo-card__item-icon" aria-hidden="true">
      <svg viewBox="0 0 16 16">
        <path d="m3.5 8.25 2.5 2.5 6-6" />
      </svg>
    </span>
  )
}

export function BundlePromoCard({ item, onSelect }: BundlePromoCardProps) {
  return (
    <article className="bundle-promo-card">
      <div className="bundle-promo-card__content">
        <h3 className="bundle-promo-card__title">{item.title}</h3>
        <ul className="bundle-promo-card__list">
          {item.bullets.map((bullet) => (
            <li className="bundle-promo-card__item" key={bullet}>
              <CheckIcon />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <button className="bundle-promo-card__button" type="button" onClick={onSelect}>
          {item.buttonLabel}
        </button>
      </div>

      <div className="bundle-promo-card__visual">
        <img className="bundle-promo-card__product" src={item.image} alt="" aria-hidden="true" />
        {item.extraImage ? (
          <img className="bundle-promo-card__person" src={item.extraImage} alt={item.title} />
        ) : null}
      </div>
    </article>
  )
}
