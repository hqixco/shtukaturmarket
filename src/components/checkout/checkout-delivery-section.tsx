import type { CheckoutDeliveryType, CheckoutFormState } from '../../types/checkout'

type CheckoutDeliverySectionProps = {
  value: CheckoutFormState
  onChange: (value: CheckoutFormState) => void
}

function RadioCard({
  active,
  icon,
  iconSrc,
  title,
  subtitle,
  onClick,
}: {
  active: boolean
  icon?: string
  iconSrc?: string
  title: string
  subtitle: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      className={active ? 'checkout-radio-card is-active' : 'checkout-radio-card'}
      onClick={onClick}
    >
      <span className="checkout-radio-circle">{active ? <i /> : null}</span>
      <span className="checkout-radio-icon" aria-hidden="true">
        {iconSrc ? <img src={iconSrc} alt="" /> : icon}
      </span>
      <span className="checkout-radio-text">
        <strong>{title}</strong>
        <small>{subtitle}</small>
      </span>
    </button>
  )
}

export function CheckoutDeliverySection({ value, onChange }: CheckoutDeliverySectionProps) {
  const setDeliveryType = (deliveryType: CheckoutDeliveryType) => {
    onChange({ ...value, deliveryType })
  }

  return (
    <section className="checkout-card">
      <h2>Способ получения</h2>

      <div className="checkout-radio-row">
        <RadioCard
          active={value.deliveryType === 'delivery'}
          iconSrc="/shipping-timed (1).svg"
          title="Доставка по Москве и МО"
          subtitle="Курьер согласует время заранее"
          onClick={() => setDeliveryType('delivery')}
        />
        <RadioCard
          active={value.deliveryType === 'pickup'}
          iconSrc="/supplier-alt (1) (1).svg"
          title="Самовывоз"
          subtitle="Заберите заказ со склада"
          onClick={() => setDeliveryType('pickup')}
        />
      </div>

      {value.deliveryType === 'delivery' ? (
        <>
          <div className="checkout-address-grid">
            <label className="checkout-field">
              <span>
                Город <b>*</b>
              </span>
              <input
                type="text"
                value={value.city}
                onChange={(event) => onChange({ ...value, city: event.target.value })}
                placeholder="Москва"
                required
              />
            </label>

            <label className="checkout-field checkout-field--wide">
              <span>
                Улица <b>*</b>
              </span>
              <input
                type="text"
                value={value.street}
                onChange={(event) => onChange({ ...value, street: event.target.value })}
                placeholder="Название улицы"
                required
              />
            </label>

            <label className="checkout-field">
              <span>
                Дом <b>*</b>
              </span>
              <input
                type="text"
                value={value.house}
                onChange={(event) => onChange({ ...value, house: event.target.value })}
                placeholder="12"
                required
              />
            </label>

            <label className="checkout-field">
              <span>Квартира/офис</span>
              <input
                type="text"
                value={value.office}
                onChange={(event) => onChange({ ...value, office: event.target.value })}
                placeholder="45"
              />
            </label>

            <label className="checkout-field">
              <span>
                Дата доставки <b>*</b>
              </span>
              <input
                type="date"
                value={value.deliveryDate}
                onChange={(event) => onChange({ ...value, deliveryDate: event.target.value })}
                required
              />
            </label>
          </div>

          <label className="checkout-field checkout-field--full">
            <span>Комментарий к заказу</span>
            <textarea
              value={value.comment}
              onChange={(event) => onChange({ ...value, comment: event.target.value })}
              placeholder="Удобное время, пропуск, особенности подъезда"
            />
          </label>
        </>
      ) : (
        <div className="checkout-pickup-note">
          <strong>Самовывоз со склада</strong>
          <span>Менеджер подтвердит наличие и подготовит заказ к выдаче.</span>
        </div>
      )}
    </section>
  )
}
