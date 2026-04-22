import type { AudienceBenefitItem } from '../../types/storefront'
import { AudienceBenefitsStrip } from './audience-benefits-strip'

type BenefitsSectionProps = {
  items: AudienceBenefitItem[]
}

export function BenefitsSection({ items }: BenefitsSectionProps) {
  return <AudienceBenefitsStrip items={items} />
}
