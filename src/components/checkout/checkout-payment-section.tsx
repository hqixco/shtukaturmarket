import type { CheckoutPaymentType } from '../../types/checkout'

type CheckoutPaymentSectionProps = {
  value: CheckoutPaymentType
  onChange: (value: CheckoutPaymentType) => void
}

const paymentOptions: Array<{
  value: CheckoutPaymentType
  icon: string
  iconSrc?: string
  title: string
  subtitle: string
}> = [
  {
    value: 'card',
    icon: '◆',
    iconSrc: '/credit-card (1).svg',
    title: 'Картой онлайн',
    subtitle: 'Оплата после подтверждения',
  },
  {
    value: 'cash',
    icon: '₽',
    iconSrc: '/wallet-money (1).svg',
    title: 'Наличными или картой при получении',
    subtitle: 'Курьеру или на пункте выдачи',
  },
  {
    value: 'invoice',
    icon: '№',
    iconSrc: '/digital-payment (1).svg',
    title: 'Безналичный расчёт',
    subtitle: 'Счёт для организации',
  },
]

export function CheckoutPaymentSection({ value, onChange }: CheckoutPaymentSectionProps) {
  return (
    <section className="checkout-card">
      <h2>Способ оплаты</h2>

      <div className="checkout-payment-row">
        {paymentOptions.map((option) => {
          const active = value === option.value

          return (
            <button
              type="button"
              className={active ? 'checkout-radio-card is-active' : 'checkout-radio-card'}
              onClick={() => onChange(option.value)}
              key={option.value}
            >
              <span className="checkout-radio-circle">{active ? <i /> : null}</span>
              <span className="checkout-radio-icon" aria-hidden="true">
                {option.iconSrc ? <img src={option.iconSrc} alt="" /> : option.icon}
              </span>
              <span className="checkout-radio-text">
                <strong>{option.title}</strong>
                <small>{option.subtitle}</small>
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
