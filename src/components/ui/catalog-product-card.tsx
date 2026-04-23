import './catalog-product-card.css'
import type { CatalogProductItem } from '../../types/catalog'

type CatalogProductCardProps = {
  item: CatalogProductItem
  isFavorite: boolean
  quantity: number
  onToggleFavorite: (productId: string) => void
  onAddToCart: (productId: string) => void
  onRemoveFromCart: (productId: string) => void
  onSelect: (item: CatalogProductItem) => void
}

function getBadgeClassName(badge?: CatalogProductItem['badge']) {
  if (!badge) {
    return ''
  }

  if (badge === 'Хит') {
    return 'catalog-product-card__badge catalog-product-card__badge--hit'
  }

  if (badge === 'Новинка') {
    return 'catalog-product-card__badge catalog-product-card__badge--new'
  }

  return 'catalog-product-card__badge catalog-product-card__badge--sale'
}

export function CatalogProductCard({
  item,
  isFavorite,
  quantity,
  onToggleFavorite,
  onAddToCart,
  onRemoveFromCart,
  onSelect,
}: CatalogProductCardProps) {
  const badgeClassName = getBadgeClassName(item.badge)

  return (
    <article
      className="catalog-product-card"
      onClick={() => onSelect(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onSelect(item)
        }
      }}
    >
      <div className="catalog-product-card__top">
        {badgeClassName ? <span className={badgeClassName}>{item.badge}</span> : <span />}
        <button
          type="button"
          className={
            isFavorite
              ? 'catalog-product-card__favorite is-active'
              : 'catalog-product-card__favorite'
          }
          onClick={(event) => {
            event.stopPropagation()
            onToggleFavorite(item.id)
          }}
          aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12.001 20.727 4.69 13.69a4.75 4.75 0 0 1 6.664-6.784l.647.646.646-.646a4.75 4.75 0 1 1 6.664 6.784l-7.31 7.037Z" />
          </svg>
        </button>
      </div>

      <div className="catalog-product-card__image-wrap">
        <img className="catalog-product-card__image" src={item.image} alt={item.title} />
      </div>

      <h3 className="catalog-product-card__title">{item.title}</h3>

      <div className="catalog-product-card__prices">
        <strong
          className={
            item.oldPrice ? 'catalog-product-card__price is-sale' : 'catalog-product-card__price'
          }
        >
          {item.price}
        </strong>
        {item.oldPrice ? <span>{item.oldPrice}</span> : null}
      </div>

      <div className="catalog-product-card__stock">
        <span className="catalog-product-card__stock-dot" aria-hidden="true" />
        <span>{item.inStock ? 'В наличии' : 'Под заказ'}</span>
      </div>

      {quantity > 0 ? (
        <div className="catalog-product-card__quantity-control" aria-label="Количество товара">
          <button
            type="button"
            className="catalog-product-card__quantity-button"
            onClick={(event) => {
              event.stopPropagation()
              onRemoveFromCart(item.id)
            }}
            aria-label="Уменьшить количество"
          >
            −
          </button>
          <span className="catalog-product-card__quantity-value">{quantity}</span>
          <button
            type="button"
            className="catalog-product-card__quantity-button"
            onClick={(event) => {
              event.stopPropagation()
              onAddToCart(item.id)
            }}
            aria-label="Увеличить количество"
          >
            +
          </button>
        </div>
      ) : (
        <button
          type="button"
          className="catalog-product-card__button"
          onClick={(event) => {
            event.stopPropagation()
            onAddToCart(item.id)
          }}
        >
          В корзину
        </button>
      )}
    </article>
  )
}
