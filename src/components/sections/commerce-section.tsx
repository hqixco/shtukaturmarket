import type { OrderItem, ProductItem } from '../../types/storefront'

type CartEntry = ProductItem & {
  quantity: number
}

type CommerceSectionProps = {
  cartItems: CartEntry[]
  totalItems: number
  totalPrice: number
  favorites: ProductItem[]
  orders: OrderItem[]
  onChangeQuantity: (productId: number, nextQuantity: number) => void
  onRemoveItem: (productId: number) => void
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('ru-RU').format(price)
}

export function CommerceSection({
  cartItems,
  totalItems,
  totalPrice,
  favorites,
  orders,
  onChangeQuantity,
  onRemoveItem,
}: CommerceSectionProps) {
  return (
    <section className="section-block commerce-section" id="commerce">
      <div className="container commerce-grid">
        <article className="commerce-panel">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Корзина</p>
              <h2>Текущий заказ</h2>
            </div>
            <span className="mini-badge">{totalItems} поз.</span>
          </div>

          <div className="commerce-list">
            {cartItems.map((item) => (
              <div className="commerce-item" key={item.id}>
                <div>
                  <strong>{item.name}</strong>
                  <p>
                    {item.category} · {formatPrice(item.price)} ₽
                  </p>
                </div>
                <div className="commerce-item-actions">
                  <div className="quantity-control">
                    <button
                      type="button"
                      onClick={() => onChangeQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => onChangeQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => onRemoveItem(item.id)}
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="commerce-summary">
            <span>Сумма</span>
            <strong>{formatPrice(totalPrice)} ₽</strong>
          </div>
        </article>

        <article className="commerce-panel">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Личный кабинет</p>
              <h2>Заказы и избранное</h2>
            </div>
            <span className="mini-badge">Без авторизации</span>
          </div>

          <div className="account-box">
            <div className="account-card accent-card">
              <strong>Вход / личный кабинет</strong>
              <p>Здесь можно оставить простой вход-заглушку, пока без реальной авторизации.</p>
            </div>

            <div className="account-card">
              <h3>Активные заказы</h3>
              <ul className="plain-list">
                {orders.map((order) => (
                  <li key={order.id}>
                    <strong>{order.id}</strong>
                    <span>{order.status}</span>
                    <p>{order.details}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="account-card">
              <h3>Избранное</h3>
              <ul className="plain-list">
                {favorites.map((item) => (
                  <li key={item.id}>
                    <strong>{item.name}</strong>
                    <p>{formatPrice(item.price)} ₽</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
