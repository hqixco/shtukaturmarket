import type { AudienceBenefitItem } from '../../types/storefront'
import { BenefitStatCard } from '../ui/benefit-stat-card'
import './audience-benefits-strip.css'

type AudienceBenefitsStripProps = {
  items: AudienceBenefitItem[]
}

export function AudienceBenefitsStrip({ items }: AudienceBenefitsStripProps) {
  return (
    <section className="audience-benefits-strip">
      <div className="container">
        <div className="audience-benefits-strip__inner">
          {items.map((item) => (
            <BenefitStatCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
