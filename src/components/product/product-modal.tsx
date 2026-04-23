import { useEffect } from 'react'
import type { ProductModalData } from '../../types/product'
import { ProductBundleBox } from './product-bundle-box'
import { ProductBuyBox } from './product-buy-box'
import { ProductDetailsTabs } from './product-details-tabs'
import { ProductGallery } from './product-gallery'
import './product-modal.css'

type ProductModalProps = {
  product: ProductModalData
  quantityInCart: number
  onClose: () => void
  onAddToCart: (productId: string, quantity: number) => void
  onToggleFavorite: (productId: string) => void
  onAddBundleToCart: (productIds: string[]) => void
}

export function ProductModal({
  product,
  quantityInCart,
  onClose,
  onAddToCart,
  onToggleFavorite,
  onAddBundleToCart,
}: ProductModalProps) {
  useEffect(() => {
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return (
    <>
      <div className="product-modal-overlay" onClick={onClose} />
      <div className="product-modal-shell" role="dialog" aria-modal="true" aria-label={product.title}>
        <article className="product-modal">
          <button
            type="button"
            className="product-modal__close"
            onClick={onClose}
            aria-label="Закрыть"
          >
            ×
          </button>

          <div className="product-modal__top">
            <ProductGallery images={product.gallery} title={product.title} />
            <ProductBuyBox
              product={product}
              quantityInCart={quantityInCart}
              onAddToCart={onAddToCart}
              onToggleFavorite={onToggleFavorite}
            />
          </div>

          <ProductDetailsTabs product={product} />

          <ProductBundleBox
            product={product}
            onAddBundleToCart={() => onAddBundleToCart(product.bundleItems.map((item) => item.id))}
          />
        </article>
      </div>
    </>
  )
}
