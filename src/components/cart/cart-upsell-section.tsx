import type { UpsellItem } from '../../types/cart'

type CartUpsellSectionProps = {
  items: UpsellItem[]
  onAddItem: (item: UpsellItem) => void
  onAddAll: (items: UpsellItem[]) => void
}

function formatPrice(value: number) {
  return `${value.toLocaleString('ru-RU')} ₽`
}

export function CartUpsellSection({ items, onAddItem, onAddAll }: CartUpsellSectionProps) {
  return (
    <section className="cart-upsell" aria-label="С этим покупают">
      <div className="cart-upsell__top">
        <h2>С этим покупают</h2>
        <button type="button" onClick={() => onAddAll(items)}>
          Добавить всё в корзину
        </button>
      </div>

      <div className="cart-upsell__grid">
        {items.map((item) => (
          <article className="cart-upsell__card" key={item.id}>
            <div className="cart-upsell__thumb">
              <img src={item.image} alt={item.title} />
            </div>
            <h3>{item.title}</h3>
            <strong>{formatPrice(item.price)}</strong>
            <span>{item.inStock ? 'В наличии' : 'Под заказ'}</span>
            <button type="button" onClick={() => onAddItem(item)}>
              Добавить
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
