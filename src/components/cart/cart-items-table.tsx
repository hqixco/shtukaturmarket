import type { CartItem } from '../../types/cart'
import { CartItemRow } from './cart-item-row'

type CartItemsTableProps = {
  items: CartItem[]
  itemsCount: number
  onIncrease: (itemId: string) => void
  onDecrease: (itemId: string) => void
  onRemove: (itemId: string) => void
  onContinueShopping: () => void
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

export function CartItemsTable({
  items,
  itemsCount,
  onIncrease,
  onDecrease,
  onRemove,
  onContinueShopping,
}: CartItemsTableProps) {
  return (
    <section className="cart-items-card" aria-label="Товары в корзине">
      <div className="cart-items-card__header">
        <span>Товар</span>
        <span>Цена</span>
        <span>Количество</span>
        <span>Сумма</span>
        <span />
      </div>

      {items.length > 0 ? (
        items.map((item) => (
          <CartItemRow
            key={item.id}
            item={item}
            onIncrease={onIncrease}
            onDecrease={onDecrease}
            onRemove={onRemove}
          />
        ))
      ) : (
        <div className="cart-items-card__empty">Корзина пока пуста</div>
      )}

      <div className="cart-items-card__footer">
        <span>{getCartLabel(itemsCount)}</span>
        <button type="button" onClick={onContinueShopping}>
          Продолжить покупки
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  )
}
