import { useState } from 'react'
import type { ProductModalData } from '../../types/product'

type ProductDetailsTabsProps = {
  product: ProductModalData
}

export function ProductDetailsTabs({ product }: ProductDetailsTabsProps) {
  const [activeTab, setActiveTab] = useState<'description' | 'specs'>('description')

  return (
    <section className="product-details">
      <div className="product-details__content">
        <div className="product-details__tabs" role="tablist" aria-label="Информация о товаре">
          <button
            type="button"
            className={activeTab === 'description' ? 'is-active' : undefined}
            onClick={() => setActiveTab('description')}
            role="tab"
            aria-selected={activeTab === 'description'}
          >
            Описание
          </button>
          <button
            type="button"
            className={activeTab === 'specs' ? 'is-active' : undefined}
            onClick={() => setActiveTab('specs')}
            role="tab"
            aria-selected={activeTab === 'specs'}
          >
            Характеристики
          </button>
        </div>

        <div className="product-details__body">
          {activeTab === 'description' ? (
            <div>
              {product.description.map((text) => (
                <p key={text}>{text}</p>
              ))}
              <ul>
                <li>Удобен для ежедневной работы на объекте</li>
                <li>Подходит для ручной и механизированной технологии</li>
                <li>Сочетается с расходниками и комплектами из каталога</li>
              </ul>
            </div>
          ) : (
            <dl>
              {product.specs.map((spec) => (
                <div key={spec.label}>
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      <aside className="product-details__delivery">
        <h2>Доставка и оплата</h2>
        {product.deliveryItems.map((item) => (
          <div key={item.title}>
            <span aria-hidden="true">✓</span>
            <div>
              <strong>{item.title}</strong>
              <p>{item.subtitle}</p>
            </div>
          </div>
        ))}
      </aside>
    </section>
  )
}
