import type { WhyUsItem } from '../../types/storefront'
import { WhyUsCard } from '../ui/why-us-card'
import './why-us-section.css'

type WhyUsSectionProps = {
  items: WhyUsItem[]
}

export function WhyUsSection({ items }: WhyUsSectionProps) {
  return (
    <section className="why-us-section">
      <div className="container">
        <h2 className="why-us-section__title">Почему выбирают нас</h2>
        <div className="why-us-section__grid">
          {items.map((item) => (
            <WhyUsCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
