import type { CheckoutContactData } from '../../types/checkout'

type CheckoutContactSectionProps = {
  value: CheckoutContactData
  onChange: (value: CheckoutContactData) => void
}

export function CheckoutContactSection({ value, onChange }: CheckoutContactSectionProps) {
  return (
    <section className="checkout-card">
      <h2>Контактные данные</h2>

      <div className="checkout-form-grid">
        <label className="checkout-field">
          <span>Имя</span>
          <input
            type="text"
            value={value.name}
            onChange={(event) => onChange({ ...value, name: event.target.value })}
            placeholder="Ваше имя"
          />
        </label>

        <label className="checkout-field">
          <span>
            Телефон <b>*</b>
          </span>
          <input
            type="tel"
            value={value.phone}
            onChange={(event) => onChange({ ...value, phone: event.target.value })}
            placeholder="+7 (___) ___-__-__"
            required
          />
        </label>

        <label className="checkout-field">
          <span>E-mail</span>
          <input
            type="email"
            value={value.email}
            onChange={(event) => onChange({ ...value, email: event.target.value })}
            placeholder="mail@example.ru"
          />
        </label>
      </div>
    </section>
  )
}
