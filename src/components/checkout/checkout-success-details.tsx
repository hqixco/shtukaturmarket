import type { CheckoutSuccessData } from '../../types/checkout'

type CheckoutSuccessDetailsProps = {
  data: CheckoutSuccessData
}

function formatPrice(value: number) {
  return `${value.toLocaleString('ru-RU')} ₽`
}

const rows = [
  {
    id: 'number',
    icon: '№',
    label: 'Номер заказа',
  },
  {
    id: 'amount',
    icon: '₽',
    label: 'Сумма к оплате',
  },
  {
    id: 'payment',
    icon: '◆',
    label: 'Способ оплаты',
  },
] as const

export function CheckoutSuccessDetails({ data }: CheckoutSuccessDetailsProps) {
  const values = {
    number: data.orderNumber,
    amount: formatPrice(data.payableAmount),
    payment: data.paymentMethodLabel,
  }

  return (
    <div className="checkout-success-details">
      {rows.map((row) => (
        <div className="checkout-success-details__row" key={row.id}>
          <span className="checkout-success-details__icon" aria-hidden="true">
            {row.icon}
          </span>
          <span className="checkout-success-details__label">{row.label}</span>
          <strong className="checkout-success-details__value">{values[row.id]}</strong>
        </div>
      ))}
    </div>
  )
}
