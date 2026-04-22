import { useState } from 'react'
import './App.css'
import './styles/layout.css'
import './styles/sections.css'
import './styles/ui.css'
import { storefrontData } from './data/storefront'
import { CategoryNav } from './components/layout/category-nav'
import { Footer } from './components/layout/footer'
import { Header } from './components/layout/header'
import { TopBar } from './components/layout/top-bar'
import { AudienceSection } from './components/sections/audience-section'
import { BenefitsSection } from './components/sections/benefits-section'
import { BottomCtaSection } from './components/sections/bottom-cta-section'
import { BundlesSection } from './components/sections/bundles-section'
import { CategoriesSection } from './components/sections/categories-section'
import { HeroSection } from './components/sections/hero-section'
import { ProductsSection } from './components/sections/products-section'
import { WhyUsSection } from './components/sections/why-us-section'
import type { ProductItem } from './types/storefront'

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [cart, setCart] = useState<Record<number, number>>({
    2: 1,
    5: 2,
  })
  const [favorites, setFavorites] = useState<number[]>([1, 4, 7])

  const query = searchQuery.trim().toLowerCase()

  const filteredProducts = !query
    ? storefrontData.popularProducts
    : storefrontData.popularProducts.filter((product) => {
        return [product.name, product.category, product.visualLabel]
          .join(' ')
          .toLowerCase()
          .includes(query)
      })

  const cartItems = storefrontData.popularProducts
    .filter((product) => cart[product.id])
    .map((product) => ({
      ...product,
      quantity: cart[product.id],
    }))

  const totals = cartItems.reduce(
    (acc, item) => {
      acc.items += item.quantity
      acc.price += item.quantity * item.price
      return acc
    },
    { items: 0, price: 0 },
  )

  const handleAddToCart = (productId: number) => {
    setCart((current) => ({
      ...current,
      [productId]: (current[productId] ?? 0) + 1,
    }))
  }

  const handleToggleFavorite = (productId: number) => {
    setFavorites((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    )
  }

  const handleSelectProduct = (product: ProductItem) => {
    const query = `${product.name} ${product.category}`
    setSearchQuery(query)
  }

  return (
    <div className="storefront">
      <TopBar content={storefrontData.topBar} />
      <Header
        content={storefrontData.header}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        favoriteCount={favorites.length}
        cartCount={totals.items}
      />
      <CategoryNav items={storefrontData.categoryNav} />

      <main className="page-main">
        <HeroSection
          hero={storefrontData.hero}
          quickBenefits={storefrontData.hero.quickBenefits}
          trustPoints={storefrontData.hero.trustPoints}
        />
        <CategoriesSection categories={storefrontData.categories} />
        <ProductsSection
          title="Популярные товары"
          description="Выборка по самым востребованным позициям для штукатурных работ, фасадных задач и механизированной подачи."
          products={filteredProducts}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onAddToCart={handleAddToCart}
        />
        <AudienceSection items={storefrontData.audiences} />
        <BenefitsSection items={storefrontData.benefits} />
        <WhyUsSection items={storefrontData.whyUs} />
        <BundlesSection bundles={storefrontData.bundles} onSelect={handleSelectProduct} />
        <BottomCtaSection content={storefrontData.bottomCta} />
      </main>

      <Footer content={storefrontData.footer} />
    </div>
  )
}

export default App
