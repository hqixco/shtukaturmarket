import logoImage from '../../assets/logo-shtukaturmarket.png'
import type { StorefrontData } from '../../types/storefront'

type HeaderProps = {
  content: StorefrontData['header']
  currentView: 'home' | 'catalog'
  searchQuery: string
  onSearchChange: (value: string) => void
  favoriteCount: number
  cartCount: number
}

export function Header({
  content,
  currentView,
  searchQuery,
  onSearchChange,
  favoriteCount,
  cartCount,
}: HeaderProps) {
  return (
    <header className="main-header mainHeader">
      <div className="container main-header-inner mainHeader__inner">
        <a
          className="brand-lockup logoBlock"
          href={currentView === 'catalog' ? '#' : '#hero'}
          aria-label={content.brand}
        >
          <img
            className="brand-logo-image logoBlock__image"
            src={logoImage}
            alt={content.brand}
          />
          <span className="brand-copy logoBlock__copy">
            <strong>{content.brand}</strong>
            <small>{content.tagline}</small>
          </span>
        </a>

        <label className="catalog-search searchBlock" aria-label="Поиск по каталогу">
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={content.searchPlaceholder}
          />
          <span className="catalog-search-icon searchBlock__icon" aria-hidden="true">
            ⌕
          </span>
        </label>

        <div className="header-actions headerActions">
          <a
            className="header-action headerActions__item"
            href={currentView === 'catalog' ? '#catalog' : '#commerce'}
          >
            <img
              className="headerActions__icon-image"
              src="/heart.svg"
              alt=""
              aria-hidden="true"
            />
            <div>
              <strong>Избранное</strong>
              <small>{favoriteCount} товаров</small>
            </div>
          </a>
          <a
            className="header-action headerActions__item"
            href={currentView === 'catalog' ? '#catalog' : '#commerce'}
          >
            <img
              className="headerActions__icon-image"
              src="/shopping-cart.svg"
              alt=""
              aria-hidden="true"
            />
            <div>
              <strong>Корзина</strong>
              <small>{cartCount} позиций</small>
            </div>
          </a>
          <a
            className="header-phone headerActions__item headerActions__phone"
            href="tel:+74951254022"
          >
            <img
              className="headerActions__icon-image"
              src="/phone-flip (2).svg"
              alt=""
              aria-hidden="true"
            />
            <div>
              <strong>{content.phoneText}</strong>
              <small>Помощь с подбором</small>
            </div>
          </a>
        </div>
      </div>
    </header>
  )
}
