type CartBenefit = {
  icon: string
  iconSrc?: string
  title: string
  description: string
}

type CartBenefitsStripProps = {
  items: CartBenefit[]
}

export function CartBenefitsStrip({ items }: CartBenefitsStripProps) {
  return (
    <section className="cart-benefits" aria-label="Преимущества">
      {items.map((item) => (
        <div className="cart-benefits__item" key={item.title}>
          <span className="cart-benefits__icon" aria-hidden="true">
            {item.iconSrc ? <img src={item.iconSrc} alt="" /> : item.icon}
          </span>
          <div>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </div>
        </div>
      ))}
    </section>
  )
}
