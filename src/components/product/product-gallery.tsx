import { useState } from 'react'

type ProductGalleryProps = {
  images: string[]
  title: string
}

export function ProductGallery({ images, title }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeImage = images[activeIndex] ?? images[0]

  return (
    <div className="product-gallery">
      <div className="product-gallery__thumbs">
        {images.map((image, index) => (
          <button
            type="button"
            className={
              index === activeIndex
                ? 'product-gallery__thumb is-active'
                : 'product-gallery__thumb'
            }
            key={`${image}-${index}`}
            onClick={() => setActiveIndex(index)}
            aria-label={`Фото ${index + 1}`}
          >
            <img src={image} alt="" />
          </button>
        ))}
      </div>

      <div>
        <div className="product-gallery__main">
          <span className="product-gallery__zoom" aria-hidden="true">
            ⌕
          </span>
          <img src={activeImage} alt={title} />
        </div>
        <div className="product-gallery__hint">
          <span aria-hidden="true">⌕</span>
          Нажмите на миниатюру, чтобы посмотреть товар крупнее
        </div>
      </div>
    </div>
  )
}
