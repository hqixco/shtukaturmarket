import type { CartItem } from '../../types/cart'

type CheckoutSummarySidebarProps = {
  items: CartItem[]
  onBackToCart?: () => void
  onSubmit?: () => void
  variant?: 'checkout' | 'success'
}

function formatPrice(value: number) {
  return `${value.toLocaleString('ru-RU')} ₽`
}

export function CheckoutSummarySidebar({
  items,
  onBackToCart,
  onSubmit,
  variant = 'checkout',
}: CheckoutSummarySidebarProps) {
  const itemsCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const productsPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const discount = itemsCount >= 3 ? 450 : 0
  const totalPrice = Math.max(0, productsPrice - discount)

  return (
    <aside className="checkout-summary" aria-label="Ваш заказ">
      <h2>Ваш заказ</h2>

      <div className="checkout-summary__items">
        {items.length > 0 ? (
          items.map((item) => (
            <div className="checkout-summary__item" key={item.id}>
              <div className="checkout-summary__thumb">
                <img src={item.image} alt={item.title} />
              </div>

              <div>
                <h3>{item.title}</h3>
                <p>{item.quantity} шт.</p>
              </div>

              <strong>{formatPrice(item.price * item.quantity)}</strong>
            </div>
          ))
        ) : (
          <div className="checkout-summary__empty">Корзина пуста</div>
        )}
      </div>

      <div className="checkout-summary__divider" />

      <div className="checkout-summary__row">
        <span>Товары ({itemsCount})</span>
        <strong>{formatPrice(productsPrice)}</strong>
      </div>
      <div className="checkout-summary__row">
        <span>Доставка</span>
        <strong>Рассчитаем</strong>
      </div>
      <div className="checkout-summary__row checkout-summary__row--discount">
        <span>Скидка</span>
        <strong>{discount > 0 ? `− ${formatPrice(discount)}` : formatPrice(0)}</strong>
      </div>

      <div className="checkout-summary__total">
        <span>Итого</span>
        <strong>{formatPrice(totalPrice)}</strong>
      </div>

      {variant === 'checkout' ? (
        <>
          <button type="button" className="checkout-summary__primary" onClick={onSubmit}>
            Подтвердить заказ
          </button>
          <button type="button" className="checkout-summary__secondary" onClick={onBackToCart}>
            Вернуться в корзину
          </button>

          <p className="checkout-summary__note">
            После подтверждения менеджер свяжется с вами, уточнит наличие и согласует доставку.
          </p>
        </>
      ) : (
        <div className="checkout-summary__secure">
          <span aria-hidden="true">
            <img src="/check-circle (1).svg" alt="" />
          </span>
          <p>Все данные передаются по защищённому соединению и не передаются третьим лицам.</p>
        </div>
      )}
    </aside>
  )
}
