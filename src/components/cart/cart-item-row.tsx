import type { CartItem } from '../../types/cart'

type CartItemRowProps = {
  item: CartItem
  onIncrease: (itemId: string) => void
  onDecrease: (itemId: string) => void
  onRemove: (itemId: string) => void
}

function formatPrice(value: number) {
  return `${value.toLocaleString('ru-RU')} ₽`
}

export function CartItemRow({ item, onIncrease, onDecrease, onRemove }: CartItemRowProps) {
  return (
    <div className={item.isUpdated ? 'cart-item-row is-updated' : 'cart-item-row'}>
      <div className="cart-item-row__product">
        <div className="cart-item-row__thumb">
          <img src={item.image} alt={item.title} />
        </div>

        <div>
          {item.updatedAgo ? (
            <div className="cart-item-row__updated-badge">
              <span aria-hidden="true">●</span>
              {item.updatedAgo}
            </div>
          ) : null}
          <h2>{item.title}</h2>
          <p>Артикул: {item.article}</p>
          <div className="cart-item-row__stock">
            <span aria-hidden="true" />
            {item.inStock ? 'В наличии' : 'Под заказ'}
          </div>
          {item.isUpdated ? (
            <div className="cart-item-row__status">
              <span aria-hidden="true">✓</span>
              Количество обновлено
            </div>
          ) : null}
        </div>
      </div>

      <div className="cart-item-row__price">{formatPrice(item.price)}</div>

      <div className="cart-item-row__quantity" aria-label="Количество товара">
        <button type="button" onClick={() => onDecrease(item.id)} aria-label="Уменьшить">
          −
        </button>
        <span>{item.quantity}</span>
        <button type="button" onClick={() => onIncrease(item.id)} aria-label="Увеличить">
          +
        </button>
      </div>

      <div className="cart-item-row__total">{formatPrice(item.price * item.quantity)}</div>

      <button
        type="button"
        className="cart-item-row__remove"
        onClick={() => onRemove(item.id)}
        aria-label="Удалить товар"
      >
        ×
      </button>
    </div>
  )
}
