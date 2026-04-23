import { useState } from 'react'
import type { ProductModalData } from '../../types/product'
import { OneClickMiniCard } from './one-click-mini-card'

type ProductBuyBoxProps = {
  product: ProductModalData
  quantityInCart: number
  onAddToCart: (productId: string, quantity: number) => void
  onToggleFavorite: (productId: string) => void
}

function formatPrice(value: number) {
  return `${value.toLocaleString('ru-RU')} ₽`
}

export function ProductBuyBox({
  product,
  quantityInCart,
  onAddToCart,
  onToggleFavorite,
}: ProductBuyBoxProps) {
  const [quantity, setQuantity] = useState(Math.max(1, quantityInCart || 1))
  const [isOneClickOpen, setIsOneClickOpen] = useState(false)

  return (
    <section className="product-buy" aria-label="Информация о товаре">
      <div className="product-buy__meta">
        {product.badge ? <span className="product-buy__badge">{product.badge}</span> : null}
        <span>Артикул: {product.article}</span>
      </div>

      <h1>{product.title}</h1>
      <p className="product-buy__subtitle">{product.subtitle}</p>

      <div className="product-buy__rating">
        <span className="product-buy__stars" aria-label={`Рейтинг ${product.rating}`}>
          ★★★★★
        </span>
        <span>{product.rating.toFixed(1)}</span>
        <span>{product.reviewCount} отзывов</span>
        <span>{product.boughtRecentlyText}</span>
        <button type="button" onClick={() => onToggleFavorite(product.id)}>
          {product.isFavourite ? '♥ В избранном' : '♡ В избранное'}
        </button>
      </div>

      <div className="product-buy__price">
        <strong>{formatPrice(product.price)}</strong>
        {product.priceUnit ? <span>{product.priceUnit}</span> : null}
      </div>

      <div className="product-buy__benefits">
        <span>
          <i aria-hidden="true" />
          {product.inStock ? 'В наличии на складе' : 'Под заказ'}
        </span>
        <span>
          <i aria-hidden="true" />
          Доставка 1-2 дня
        </span>
        <span>
          <i aria-hidden="true" />
          Для бригад и мастеров
        </span>
      </div>

      <div className="product-buy__actions">
        <div className="product-buy__quantity" aria-label="Количество">
          <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))}>
            −
          </button>
          <span>{quantity}</span>
          <button type="button" onClick={() => setQuantity((value) => value + 1)}>
            +
          </button>
        </div>

        <button
          type="button"
          className="product-buy__cart"
          onClick={() => onAddToCart(product.id, quantity)}
        >
          В корзину
        </button>
      </div>

      <div className="product-buy__one-click-wrap">
        <button
          type="button"
          className="product-buy__one-click"
          onClick={() => setIsOneClickOpen((value) => !value)}
        >
          Купить в 1 клик
        </button>
        {isOneClickOpen ? (
          <OneClickMiniCard onClose={() => setIsOneClickOpen(false)} />
        ) : null}
      </div>

      <div className="product-buy__service">
        <div>
          <span aria-hidden="true">✓</span>
          <div>
            <strong>Оригинал</strong>
            <small>Гарантия качества</small>
          </div>
        </div>
        <div>
          <span aria-hidden="true">↗</span>
          <div>
            <strong>Доставка</strong>
            <small>По Москве и МО</small>
          </div>
        </div>
        <div>
          <span aria-hidden="true">?</span>
          <div>
            <strong>Подбор</strong>
            <small>Поможем выбрать</small>
          </div>
        </div>
      </div>
    </section>
  )
}
