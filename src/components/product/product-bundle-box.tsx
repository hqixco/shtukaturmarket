import type { ProductModalData } from '../../types/product'

type ProductBundleBoxProps = {
  product: ProductModalData
  onAddBundleToCart: () => void
}

function formatPrice(value: number) {
  return `${value.toLocaleString('ru-RU')} ₽`
}

export function ProductBundleBox({ product, onAddBundleToCart }: ProductBundleBoxProps) {
  return (
    <section className="product-bundle">
      <div className="product-bundle__header">
        <h2>Купить комплектом — выгоднее</h2>
        <p>Добавьте совместимые товары для быстрого старта на объекте.</p>
      </div>

      <div className="product-bundle__content">
        <div className="product-bundle__items">
          {product.bundleItems.map((item, index) => (
            <div className="product-bundle__group" key={item.id}>
              {index > 0 ? <span className="product-bundle__plus">+</span> : null}
              <article className="product-bundle__card">
                <img src={item.image} alt={item.title} />
                <h3>{item.title}</h3>
                <strong>{formatPrice(item.price)}</strong>
                <span>{item.inStock ? 'В наличии' : 'Под заказ'}</span>
              </article>
            </div>
          ))}
        </div>

        <aside className="product-bundle__summary">
          <span>Цена комплекта</span>
          <strong>{formatPrice(product.bundleTotal)}</strong>
          {product.bundleOldPrice ? <del>{formatPrice(product.bundleOldPrice)}</del> : null}
          {product.bundleDiscountText ? <p>{product.bundleDiscountText}</p> : null}
          <button type="button" onClick={onAddBundleToCart}>
            Добавить всё в корзину
          </button>
        </aside>
      </div>
    </section>
  )
}
