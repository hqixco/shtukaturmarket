import category1Image from '../../assets/1eaaded9-f29f-4ebb-ba23-dd5729e48592.png'
import category2Image from '../../assets/505189a1-930e-4a0a-9021-62ca25d45ddb.png'
import category3Image from '../../assets/789ac548-7318-44e8-8ba4-f57d6da23e2f.png'
import category4Image from '../../assets/862da423-f0ef-4aec-a13a-b1d310535bf4.png'
import category5Image from '../../assets/908f05e6-fcb2-46e7-a47d-38cf054db647.png'
import category6Image from '../../assets/9694825d-2961-404f-a668-82f427c82277.png'
import type { ProductItem } from '../../types/storefront'
import './product-card.css'

type ProductCardProps = {
  item: ProductItem
  isFavorite: boolean
  quantity: number
  onToggleFavorite: (productId: number) => void
  onAddToCart: (productId: number) => void
  onRemoveFromCart: (productId: number) => void
  onSelect?: (item: ProductItem) => void
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('ru-RU').format(price)
}

function getBadgeClassName(badge?: ProductItem['badge']) {
  if (!badge) {
    return null
  }

  if (badge === 'Хит') {
    return 'product-card__badge product-card__badge--hit'
  }

  if (badge === 'Новинка') {
    return 'product-card__badge product-card__badge--new'
  }

  return 'product-card__badge product-card__badge--default'
}

export function getProductImage(item: ProductItem) {
  if (item.image) {
    return item.image
  }

  const categoryImageMap: Record<string, string> = {
    'Штукатурные станции': category1Image,
    Правила: category6Image,
    Шпатели: category5Image,
    Миксеры: category3Image,
    Уровни: category4Image,
    Расходники: category2Image,
  }

  return categoryImageMap[item.category] ?? category6Image
}

export function ProductCard({
  item,
  isFavorite,
  quantity,
  onToggleFavorite,
  onAddToCart,
  onRemoveFromCart,
  onSelect,
}: ProductCardProps) {
  const badgeClassName = getBadgeClassName(item.badge)
  const stockClassName = item.inStock
    ? 'product-card__stock'
    : 'product-card__stock product-card__stock--out'

  return (
    <article
      className="product-card"
      onClick={() => onSelect?.(item)}
      role={onSelect ? 'button' : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onKeyDown={(event) => {
        if (!onSelect) {
          return
        }

        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onSelect(item)
        }
      }}
    >
      <div className="product-card__top">
        {badgeClassName ? <span className={badgeClassName}>{item.badge}</span> : <span />}
        <button
          type="button"
          className={isFavorite ? 'product-card__favorite is-active' : 'product-card__favorite'}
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

      <div className="product-card__image-wrap">
        <img className="product-card__image" src={getProductImage(item)} alt={item.name} />
      </div>

      <h3 className="product-card__title">{item.name}</h3>
      <p className="product-card__price">{formatPrice(item.price)} ₽</p>
      <p className={stockClassName}>
        <span className="product-card__stock-icon" aria-hidden="true">
          <svg viewBox="0 0 16 16">
            {item.inStock ? (
              <path d="m3.5 8.25 2.5 2.5 6-6" />
            ) : (
              <path d="M4 4 12 12M12 4 4 12" />
            )}
          </svg>
        </span>
        <span>{item.availability}</span>
      </p>

      {quantity > 0 ? (
        <div className="product-card__quantity-control" aria-label="Количество товара">
          <button
            type="button"
            className="product-card__quantity-button"
            onClick={(event) => {
              event.stopPropagation()
              onRemoveFromCart(item.id)
            }}
            aria-label="Уменьшить количество"
          >
            −
          </button>
          <span className="product-card__quantity-value">{quantity}</span>
          <button
            type="button"
            className="product-card__quantity-button"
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
        className="product-card__button"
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





