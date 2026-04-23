import './catalog-pagination.css'

type CatalogPaginationProps = {
  currentPage: number
  totalPages: number
  onChange: (page: number) => void
}

function buildPages(currentPage: number, totalPages: number) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  if (currentPage <= 3) {
    return [1, 2, 3, '...', totalPages]
  }

  if (currentPage >= totalPages - 2) {
    return [1, '...', totalPages - 2, totalPages - 1, totalPages]
  }

  return [1, '...', currentPage, '...', totalPages]
}

export function CatalogPagination({
  currentPage,
  totalPages,
  onChange,
}: CatalogPaginationProps) {
  const pages = buildPages(currentPage, totalPages)

  return (
    <div className="catalog-pagination" aria-label="Пагинация">
      <button
        type="button"
        className="catalog-pagination__item"
        onClick={() => onChange(Math.max(1, currentPage - 1))}
        aria-label="Предыдущая страница"
      >
        ←
      </button>

      {pages.map((item, index) =>
        item === '...' ? (
          <span key={`ellipsis-${index}`} className="catalog-pagination__ellipsis">
            ...
          </span>
        ) : (
          <button
            type="button"
            key={String(item)}
            className={
              item === currentPage
                ? 'catalog-pagination__item is-active'
                : 'catalog-pagination__item'
            }
            onClick={() => onChange(Number(item))}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        className="catalog-pagination__item"
        onClick={() => onChange(Math.min(totalPages, currentPage + 1))}
        aria-label="Следующая страница"
      >
        →
      </button>
    </div>
  )
}
