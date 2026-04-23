import { useState } from 'react'
import './floating-cart-summary.css'

export type CartWidgetItem = {
  id: string
  title: string
  price: number
  quantity: number
  image: string
}

type FloatingCartSummaryProps = {
  itemCount: number
  totalPrice: number
  items: CartWidgetItem[]
  onIncreaseItem: (itemId: string) => void
  onDecreaseItem: (itemId: string) => void
  onOpenCartPage?: () => void
}

function getCartLabel(count: number) {
  if (count % 10 === 1 && count % 100 !== 11) {
    return `${count} товар`
  }

  if ([2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100)) {
    return `${count} товара`
  }

  return `${count} товаров`
}

function formatPrice(value: number) {
  return `${value.toLocaleString('ru-RU')} ₽`
}

export function FloatingCartSummary({
  itemCount,
  totalPrice,
  items,
  onIncreaseItem,
  onDecreaseItem,
  onOpenCartPage,
}: FloatingCartSummaryProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  if (isExpanded) {
    return (
      <div className="floating-cart floating-cart--expanded">
        <div className="floating-cart__expanded">
          <div className="floating-cart__expanded-header">
            <div className="floating-cart__expanded-header-left">
              <div className="floating-cart__expanded-icon" aria-hidden="true">
                <img src="/shopping-cart.svg" alt="" />
              </div>
              <div className="floating-cart__expanded-title">Корзина</div>
            </div>

            <div className="floating-cart__expanded-header-right">
              <div className="floating-cart__expanded-badge">{itemCount}</div>
              <button
                type="button"
                className="floating-cart__expanded-close"
                onClick={() => setIsExpanded(false)}
                aria-label="Свернуть корзину"
              >
                ×
              </button>
            </div>
          </div>

          <div className="floating-cart__divider" />

          <div className="floating-cart__summary">
            <div className="floating-cart__summary-count">{getCartLabel(itemCount)}</div>
            <div className="floating-cart__summary-price">{formatPrice(totalPrice)}</div>
          </div>

          <div className="floating-cart__divider" />

          <div className="floating-cart__items">
            {items.length > 0 ? (
              items.map((item, index) => (
                <div className="floating-cart__item" key={item.id}>
                  <div className="floating-cart__item-thumb">
                    <img src={item.image} alt={item.title} />
                  </div>

                  <div className="floating-cart__item-content">
                    <div className="floating-cart__item-title">{item.title}</div>
                    <div className="floating-cart__item-price">{formatPrice(item.price)}</div>
                  </div>

                  <div className="floating-cart__item-quantity" aria-label="Quantity">
                    <button
                      type="button"
                      onClick={() => onDecreaseItem(item.id)}
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => onIncreaseItem(item.id)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  {index !== items.length - 1 ? (
                    <div className="floating-cart__item-divider" />
                  ) : null}
                </div>
              ))
            ) : (
              <div className="floating-cart__empty">Корзина пуста</div>
            )}
          </div>

          <button
            type="button"
            className="floating-cart__checkout"
            onClick={onOpenCartPage}
          >
            Перейти в корзину
          </button>

        </div>
      </div>
    )
  }

  return (
    <button
      type="button"
      className="floating-cart floating-cart--collapsed"
      onClick={() => setIsExpanded(true)}
      aria-label="Открыть корзину"
    >
      <div className="floating-cart__pill">
        <div className="floating-cart__content">
          <div className="floating-cart__count">{getCartLabel(itemCount)}</div>
          <div className="floating-cart__price">{formatPrice(totalPrice)}</div>
        </div>

        <div className="floating-cart__circle">
          <div className="floating-cart__icon" aria-hidden="true">
            <img src="/shopping-cart.svg" alt="" />
          </div>
          <div className="floating-cart__badge">{itemCount}</div>
        </div>
      </div>
    </button>
  )
}
