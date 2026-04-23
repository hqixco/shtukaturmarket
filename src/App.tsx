import { useEffect, useMemo, useState } from 'react'
import './App.css'
import './styles/layout.css'
import './styles/sections.css'
import './styles/ui.css'
import { storefrontData } from './data/storefront'
import { catalogPageContent } from './data/catalog'
import { CategoryNav } from './components/layout/category-nav'
import { Footer } from './components/layout/footer'
import { Header } from './components/layout/header'
import { TopBar } from './components/layout/top-bar'
import { FloatingCartSummary } from './components/catalog/floating-cart-summary'
import type { CartWidgetItem } from './components/catalog/floating-cart-summary'
import { CartPage } from './components/cart/cart-page'
import { CheckoutPage } from './components/checkout/checkout-page'
import { CheckoutSuccessPage } from './components/checkout/checkout-success-page'
import { CatalogPage } from './components/pages/catalog-page'
import { ProductModal } from './components/product/product-modal'
import { AudienceSection } from './components/sections/audience-section'
import { BenefitsSection } from './components/sections/benefits-section'
import { BottomCtaSection } from './components/sections/bottom-cta-section'
import { BundlesSection } from './components/sections/bundles-section'
import { CategoriesSection } from './components/sections/categories-section'
import { HeroSection } from './components/sections/hero-section'
import { ProductsSection } from './components/sections/products-section'
import { WhyUsSection } from './components/sections/why-us-section'
import { getProductImage } from './components/ui/product-card'
import type { CartItem, UpsellItem } from './types/cart'
import type { CheckoutFormState, CheckoutSuccessData } from './types/checkout'
import type { ProductModalData } from './types/product'
import type { CategoryItem, ProductItem } from './types/storefront'

function getCheckoutPaymentLabel(paymentType: CheckoutFormState['paymentType']) {
  if (paymentType === 'cash') {
    return 'Наличными или картой при получении'
  }

  if (paymentType === 'invoice') {
    return 'Безналичный расчёт'
  }

  return 'Картой онлайн'
}

function getCatalogQueryByHomeCategory(category: CategoryItem) {
  const queryMap: Record<string, string> = {
    stations: 'Штукатурные станции',
    rules: 'Правила',
    spatulas: 'Шпатели',
    mixers: 'Миксеры',
    levels: 'Уровни',
    consumables: 'Расходники',
  }

  return queryMap[category.id] ?? category.title
}

function buildHomeProductModalData(
  product: ProductItem,
  isFavourite: boolean,
): ProductModalData {
  const image = getProductImage(product)
  const bundleItems = [
    {
      id: String(product.id),
      title: product.name,
      image,
      price: product.price,
      inStock: product.inStock,
    },
  ]

  return {
    id: String(product.id),
    article: `SM-H-${String(product.id).padStart(5, '0')}`,
    badge: product.badge ?? 'Хит',
    title: product.name,
    subtitle: product.visualLabel,
    price: product.price,
    priceUnit: 'за штуку',
    rating: 4.8,
    reviewCount: 24 + product.id,
    boughtRecentlyText: 'Купили 18 раз за неделю',
    isFavourite,
    inStock: product.inStock,
    gallery: [image, image, image],
    description: [
      'Профильный инструмент для штукатурных работ, ежедневной работы мастеров и комплектации бригад.',
      'Подходит для задач на объекте и хорошо сочетается с расходниками и инструментами из каталога.',
    ],
    specs: [
      { label: 'Артикул', value: `SM-H-${String(product.id).padStart(5, '0')}` },
      { label: 'Категория', value: product.category },
      { label: 'Состояние', value: product.availability },
      { label: 'Гарантия', value: '12 месяцев' },
    ],
    deliveryItems: [
      { title: 'Доставка по Москве и МО', subtitle: 'Привезём в течение 1-2 дней' },
      { title: 'Самовывоз', subtitle: 'Можно забрать со склада после подтверждения' },
      { title: 'Оплата', subtitle: 'Наличные, карта или безнал для компаний' },
      { title: 'Гарантия', subtitle: 'Проверяем комплектность перед отгрузкой' },
    ],
    bundleItems,
    bundleTotal: product.price,
    bundleOldPrice: product.oldPrice,
  }
}

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [cart, setCart] = useState<Record<number, number>>({})
  const [homeCart, setHomeCart] = useState<Record<number, number>>({})
  const [favorites, setFavorites] = useState<number[]>([1, 4, 7])
  const [selectedHomeProduct, setSelectedHomeProduct] = useState<ProductItem | null>(null)
  const [currentView, setCurrentView] = useState<
    'home' | 'catalog' | 'cart' | 'checkout' | 'checkout-success'
  >(
    window.location.hash.startsWith('#catalog')
      ? 'catalog'
      : window.location.hash.startsWith('#checkout-success')
        ? 'checkout-success'
      : window.location.hash.startsWith('#checkout')
        ? 'checkout'
      : window.location.hash.startsWith('#cart')
        ? 'cart'
        : 'home',
  )
  const [checkoutSuccessData, setCheckoutSuccessData] = useState<CheckoutSuccessData | null>(
    null,
  )
  const [navCategory, setNavCategory] = useState('')

  useEffect(() => {
    const syncViewWithHash = () => {
      if (window.location.hash.startsWith('#catalog')) {
        setCurrentView('catalog')
        return
      }

      if (window.location.hash.startsWith('#checkout-success')) {
        setCurrentView('checkout-success')
        return
      }

      if (window.location.hash.startsWith('#checkout')) {
        setCurrentView('checkout')
        return
      }

      if (window.location.hash.startsWith('#cart')) {
        setCurrentView('cart')
        return
      }

      setCurrentView('home')
    }

    syncViewWithHash()
    window.addEventListener('hashchange', syncViewWithHash)

    return () => window.removeEventListener('hashchange', syncViewWithHash)
  }, [])

  const catalogCartItems = useMemo<CartWidgetItem[]>(
    () =>
      catalogPageContent.products
        .filter((product) => cart[Number(product.id)])
        .map((product) => ({
          id: `catalog-${product.id}`,
          title: product.title,
          price: Number(product.price.replace(/[^\d]/g, '')),
          quantity: cart[Number(product.id)],
          image: product.image,
        })),
    [cart],
  )

  const homeCartItems = useMemo<CartWidgetItem[]>(
    () =>
      storefrontData.popularProducts
        .filter((product) => homeCart[product.id])
        .map((product) => ({
          id: `home-${product.id}`,
          title: product.name,
          price: product.price,
          quantity: homeCart[product.id],
          image: getProductImage(product),
        })),
    [homeCart],
  )

  const cartWidgetItems = useMemo(
    () => [...catalogCartItems, ...homeCartItems],
    [catalogCartItems, homeCartItems],
  )
  const cartPageItems = useMemo<CartItem[]>(
    () => [
      ...catalogPageContent.products
        .filter((product) => cart[Number(product.id)])
        .map((product, index) => ({
          id: `catalog-${product.id}`,
          title: product.title,
          article: `SM-C-${product.id.padStart(5, '0')}`,
          image: product.image,
          price: Number(product.price.replace(/[^\d]/g, '')),
          quantity: cart[Number(product.id)],
          inStock: product.inStock,
          updatedAgo: index === 0 ? 'Обновлено 1 мин назад' : undefined,
          isUpdated: index === 0,
        })),
      ...storefrontData.popularProducts
        .filter((product) => homeCart[product.id])
        .map((product, index) => ({
          id: `home-${product.id}`,
          title: product.name,
          article: `SM-H-${String(product.id).padStart(5, '0')}`,
          image: getProductImage(product),
          price: product.price,
          quantity: homeCart[product.id],
          inStock: product.inStock,
          updatedAgo:
            catalogCartItems.length === 0 && index === 0 ? 'Обновлено 1 мин назад' : undefined,
          isUpdated: catalogCartItems.length === 0 && index === 0,
        })),
    ],
    [cart, catalogCartItems.length, homeCart],
  )

  const totals = useMemo(
    () =>
      cartWidgetItems.reduce(
        (acc, item) => {
          acc.items += item.quantity
          acc.price += item.quantity * item.price
          return acc
        },
        { items: 0, price: 0 },
      ),
    [cartWidgetItems],
  )

  const cartPageTotals = useMemo(
    () =>
      cartPageItems.reduce(
        (acc, item) => {
          acc.items += item.quantity
          acc.price += item.quantity * item.price
          return acc
        },
        { items: 0, price: 0 },
      ),
    [cartPageItems],
  )

  const selectedHomeProductData = selectedHomeProduct
    ? buildHomeProductModalData(
        selectedHomeProduct,
        favorites.includes(selectedHomeProduct.id),
      )
    : null

  const handleAddToCart = (productId: number) => {
    setCart((current) => ({
      ...current,
      [productId]: (current[productId] ?? 0) + 1,
    }))
  }

  const handleAddHomeProductToCart = (productId: number) => {
    setHomeCart((current) => ({
      ...current,
      [productId]: (current[productId] ?? 0) + 1,
    }))
  }

  const handleRemoveHomeProductFromCart = (productId: number) => {
    setHomeCart((current) => {
      const nextQuantity = (current[productId] ?? 0) - 1

      if (nextQuantity <= 0) {
        const { [productId]: _removed, ...rest } = current
        return rest
      }

      return {
        ...current,
        [productId]: nextQuantity,
      }
    })
  }

  const resolveCartItem = (itemId: string) => {
    const [source, rawId] = itemId.split('-')
    return {
      source,
      productId: Number(rawId),
    }
  }

  const handleIncreaseCartPageItem = (itemId: string) => {
    const { source, productId } = resolveCartItem(itemId)

    if (source === 'catalog') {
      handleAddToCart(productId)
      return
    }

    handleAddHomeProductToCart(productId)
  }

  const handleDecreaseCartPageItem = (itemId: string) => {
    const { source, productId } = resolveCartItem(itemId)

    if (source === 'catalog') {
      handleRemoveFromCart(productId)
      return
    }

    handleRemoveHomeProductFromCart(productId)
  }

  const handleRemoveCartPageItem = (itemId: string) => {
    const { source, productId } = resolveCartItem(itemId)

    if (source === 'catalog') {
      setCart((current) => {
        const { [productId]: _removed, ...rest } = current
        return rest
      })
      return
    }

    setHomeCart((current) => {
      const { [productId]: _removed, ...rest } = current
      return rest
    })
  }

  const handleAddUpsellToCart = (item: UpsellItem) => {
    handleIncreaseCartPageItem(item.id)
  }

  const handleAddAllUpsellsToCart = (items: UpsellItem[]) => {
    items.forEach((item) => handleIncreaseCartPageItem(item.id))
  }

  const handleRemoveFromCart = (productId: number) => {
    setCart((current) => {
      const nextQuantity = (current[productId] ?? 0) - 1

      if (nextQuantity <= 0) {
        const { [productId]: _removed, ...rest } = current
        return rest
      }

      return {
        ...current,
        [productId]: nextQuantity,
      }
    })
  }

  const handleToggleFavorite = (productId: number) => {
    setFavorites((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    )
  }

  const handleSelectProduct = (product: ProductItem) => {
    setSearchQuery(`${product.name} ${product.category}`)
    window.location.hash = '#catalog'
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    setNavCategory('')

    if (value.trim() && currentView !== 'catalog') {
      window.location.hash = '#catalog'
    }
  }

  const handleSelectCategory = (item: string) => {
    setNavCategory(item)

    if (currentView !== 'catalog') {
      return
    }

    const promoItem = storefrontData.categoryNav[storefrontData.categoryNav.length - 1]
    setSearchQuery(item === promoItem ? 'акц' : item)
  }

  const handleSelectHomeCategory = (category: CategoryItem) => {
    setNavCategory('')
    setSearchQuery(getCatalogQueryByHomeCategory(category))
    window.location.hash = '#catalog'
  }

  const handleAddHomeModalProductToCart = (productId: string, quantity: number) => {
    const numericId = Number(productId)

    if (Number.isNaN(numericId)) {
      return
    }

    Array.from({ length: quantity }).forEach(() => handleAddHomeProductToCart(numericId))
    setSelectedHomeProduct(null)
  }

  const handleAddHomeBundleToCart = (productIds: string[]) => {
    productIds.forEach((productId) => {
      const numericId = Number(productId)

      if (!Number.isNaN(numericId)) {
        handleAddHomeProductToCart(numericId)
      }
    })
  }

  return (
    <div className="storefront">
      <TopBar content={storefrontData.topBar} />
      <Header
        content={storefrontData.header}
        currentView={currentView === 'catalog' ? 'catalog' : 'home'}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        favoriteCount={favorites.length}
        cartCount={totals.items}
      />
      <CategoryNav
        items={storefrontData.categoryNav}
        currentView={currentView === 'catalog' ? 'catalog' : 'home'}
        activeItem={currentView === 'catalog' ? navCategory : undefined}
        onSelectItem={handleSelectCategory}
      />

      {currentView === 'checkout-success' ? (
        <CheckoutSuccessPage
          items={cartPageItems}
          data={
            checkoutSuccessData ?? {
              orderNumber: 'SM-' + String(Date.now()).slice(-6),
              payableAmount: Math.max(
                0,
                cartPageTotals.price - (cartPageTotals.items >= 3 ? 450 : 0),
              ),
              paymentMethodLabel: 'Картой онлайн',
              autoRedirectText: 'Обычно перенаправление занимает несколько секунд',
            }
          }
          onBackToCatalog={() => {
            window.location.hash = '#catalog'
          }}
        />
      ) : currentView === 'checkout' ? (
        <CheckoutPage
          items={cartPageItems}
          onBackToCart={() => {
            window.location.hash = '#cart'
          }}
          onSubmitSuccess={(formState) => {
            setCheckoutSuccessData({
              orderNumber: 'SM-' + String(Date.now()).slice(-6),
              payableAmount: Math.max(
                0,
                cartPageTotals.price - (cartPageTotals.items >= 3 ? 450 : 0),
              ),
              paymentMethodLabel: getCheckoutPaymentLabel(formState.paymentType),
              autoRedirectText: 'Обычно перенаправление занимает несколько секунд',
            })
            window.location.hash = '#checkout-success'
          }}
        />
      ) : currentView === 'cart' ? (
        <CartPage
          items={cartPageItems}
          onIncrease={handleIncreaseCartPageItem}
          onDecrease={handleDecreaseCartPageItem}
          onRemove={handleRemoveCartPageItem}
          onContinueShopping={() => {
            window.location.hash = '#catalog'
          }}
          onCheckout={() => {
            window.location.hash = '#checkout'
          }}
          onAddUpsell={handleAddUpsellToCart}
          onAddAllUpsells={handleAddAllUpsellsToCart}
        />
      ) : currentView === 'catalog' ? (
        <CatalogPage
          favorites={favorites}
          cart={cart}
          searchQuery={searchQuery}
          onToggleFavorite={handleToggleFavorite}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
        />
      ) : (
        <main className="page-main">
          <HeroSection
            hero={storefrontData.hero}
            quickBenefits={storefrontData.hero.quickBenefits}
            trustPoints={storefrontData.hero.trustPoints}
          />
          <CategoriesSection
            categories={storefrontData.categories}
            onSelectCategory={handleSelectHomeCategory}
          />
          <ProductsSection
            title="Популярные товары"
            description="Выборка по самым востребованным позициям для штукатурных работ, фасадных задач и механизированной подачи."
            products={storefrontData.popularProducts.slice(0, 4)}
            favorites={favorites}
            cart={homeCart}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddHomeProductToCart}
            onRemoveFromCart={handleRemoveHomeProductFromCart}
            onSelectProduct={setSelectedHomeProduct}
          />
          <AudienceSection items={storefrontData.audiences} />
          <BenefitsSection items={storefrontData.benefits} />
          <WhyUsSection items={storefrontData.whyUs} />
          <BundlesSection bundles={storefrontData.bundles} onSelect={handleSelectProduct} />
          <BottomCtaSection content={storefrontData.bottomCta} />
        </main>
      )}

      {selectedHomeProductData && currentView === 'home' ? (
        <ProductModal
          product={selectedHomeProductData}
          quantityInCart={homeCart[Number(selectedHomeProductData.id)] ?? 0}
          onClose={() => setSelectedHomeProduct(null)}
          onAddToCart={handleAddHomeModalProductToCart}
          onToggleFavorite={(productId) => handleToggleFavorite(Number(productId))}
          onAddBundleToCart={handleAddHomeBundleToCart}
        />
      ) : null}

      {totals.items > 0 &&
      currentView !== 'cart' &&
      currentView !== 'checkout' &&
      currentView !== 'checkout-success' ? (
        <FloatingCartSummary
          itemCount={totals.items}
          totalPrice={totals.price}
          items={cartWidgetItems}
          onIncreaseItem={handleIncreaseCartPageItem}
          onDecreaseItem={handleDecreaseCartPageItem}
          onOpenCartPage={() => {
            window.location.hash = '#cart'
          }}
        />
      ) : null}

      <Footer content={storefrontData.footer} />
    </div>
  )
}

export default App
