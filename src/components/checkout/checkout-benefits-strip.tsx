const checkoutBenefits = [
  {
    icon: '/safe-browsing (1).svg',
    title: 'Оригинальные товары',
    subtitle: 'Работаем с проверенными поставщиками',
  },
  {
    icon: '/user-headset (1).svg',
    title: 'Помощь с подбором',
    subtitle: 'Подскажем совместимые материалы',
  },
  {
    icon: '/shipping-timed (1).svg',
    title: 'Быстрая доставка',
    subtitle: 'По Москве и области в удобное время',
  },
]

export function CheckoutBenefitsStrip() {
  return (
    <section className="checkout-benefits" aria-label="Преимущества">
      {checkoutBenefits.map((benefit) => (
        <div className="checkout-benefits__item" key={benefit.title}>
          <span className="checkout-benefits__icon" aria-hidden="true">
            <img src={benefit.icon} alt="" />
          </span>
          <div>
            <h2>{benefit.title}</h2>
            <p>{benefit.subtitle}</p>
          </div>
        </div>
      ))}
    </section>
  )
}
