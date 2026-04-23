import type { CheckoutSuccessData } from '../../types/checkout'
import { CheckoutSuccessDetails } from './checkout-success-details'

type CheckoutSuccessCardProps = {
  data: CheckoutSuccessData
  onPay: () => void
  onBackToCatalog: () => void
}

export function CheckoutSuccessCard({
  data,
  onPay,
  onBackToCatalog,
}: CheckoutSuccessCardProps) {
  return (
    <section className="checkout-success-card">
      <div className="checkout-success-card__icon" aria-hidden="true">
        <img src="/registration-paper (1).svg" alt="" />
      </div>

      <h1>Заказ успешно оформлен</h1>
      <p className="checkout-success-card__subtitle">
        Сейчас вы будете перенаправлены на страницу оплаты
      </p>

      <CheckoutSuccessDetails data={data} />

      <p className="checkout-success-card__hint">
        Если перенаправление не произошло автоматически, нажмите кнопку ниже
      </p>

      <div className="checkout-success-card__actions">
        <button type="button" className="checkout-success-card__primary" onClick={onPay}>
          Перейти к оплате
        </button>
        <button
          type="button"
          className="checkout-success-card__secondary"
          onClick={onBackToCatalog}
        >
          Вернуться в каталог
        </button>
      </div>

      <p className="checkout-success-card__note">{data.autoRedirectText}</p>
    </section>
  )
}
