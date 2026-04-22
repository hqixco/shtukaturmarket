import type { FeatureItem } from '../../types/storefront'

type IconFeatureCardProps = {
  item: FeatureItem
  compact?: boolean
}

export function IconFeatureCard({
  item,
  compact = false,
}: IconFeatureCardProps) {
  return (
    <article className={compact ? 'icon-card compact' : 'icon-card'}>
      <span className="icon-card-mark">{item.icon}</span>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </article>
  )
}
