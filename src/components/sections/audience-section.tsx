import type { AudienceCardItem } from '../../types/storefront'
import { AudienceCard } from '../ui/audience-card'
import './audience-section.css'

type AudienceSectionProps = {
  items: AudienceCardItem[]
}

export function AudienceSection({ items }: AudienceSectionProps) {
  return (
    <section className="audience-section">
      <div className="container">
        <h2 className="audience-section__title">Для кого магазин</h2>
        <div className="audience-section__grid">
          {items.map((item) => (
            <AudienceCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
