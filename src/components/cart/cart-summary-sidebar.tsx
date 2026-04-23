import type { CartSummary } from '../../types/cart'
import { OneClickCard } from './one-click-card'

type CartSummarySidebarProps = {
  summary: CartSummary
  benefits: string[]
}

function formatPrice(value: number) {
  return `${value.toLocaleString('ru-RU')} ₽`
}

export function CartSummarySidebar({ summary, benefits }: CartSummarySidebarProps) {
  return (
    <aside className="cart-summary" aria-label="Ваш заказ">
      <h2>Ваш заказ</h2>

      <div className="cart-summary__row">
        <span>{summary.productsLabel}</span>
        <strong>{formatPrice(summary.productsPrice)}</strong>
      </div>
      <div className="cart-summary__row">
        <span>{summary.deliveryLabel}</span>
        <strong>{summary.deliveryPriceText}</strong>
      </div>
      <div className="cart-summary__row">
        <span>{summary.discountLabel}</span>
        <strong>{summary.discountPriceText}</strong>
      </div>

      <div className="cart-summary__divider" />

      <div className="cart-summary__total">
        <span>Итого</span>
        <strong>{formatPrice(summary.totalPrice)}</strong>
      </div>

      <button type="button" className="cart-summary__primary">
        Оформить заказ
      </button>

      <div className="cart-summary__info">
        <span aria-hidden="true">!</span>
        После отправки заказа менеджер уточнит доставку и наличие.
      </div>

      <button type="button" className="cart-summary__secondary">
        Купить в 1 клик
      </button>

      <OneClickCard />

      <div className="cart-summary__benefits">
        {benefits.map((benefit) => (
          <div className="cart-summary__benefit" key={benefit}>
            <span aria-hidden="true">✓</span>
            {benefit}
          </div>
        ))}
      </div>
    </aside>
  )
}
