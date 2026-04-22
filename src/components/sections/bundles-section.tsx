import { storefrontData } from '../../data/storefront'
import type { BundleItem, ProductItem } from '../../types/storefront'
import { BundleCard } from '../ui/bundle-card'
import './bundles-section.css'

type BundlesSectionProps = {
  bundles: BundleItem[]
  onSelect: (product: ProductItem) => void
}

export function BundlesSection({ bundles, onSelect }: BundlesSectionProps) {
  return (
    <section className="bundles-section" id="bundles">
      <div className="container">
        <h2 className="bundles-section__title">Готовые комплекты</h2>

        <div className="bundles-section__grid">
          {bundles.map((bundle, index) => {
            const handleSelect = () =>
              onSelect(storefrontData.popularProducts[index % storefrontData.popularProducts.length])

            return <BundleCard key={bundle.id} item={bundle} onSelect={handleSelect} />
          })}
        </div>
      </div>
    </section>
  )
}
