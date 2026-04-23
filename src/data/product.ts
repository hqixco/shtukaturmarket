import accessoryImage from '../assets/505189a1-930e-4a0a-9021-62ca25d45ddb.png'
import mixerImage from '../assets/789ac548-7318-44e8-8ba4-f57d6da23e2f.png'
import ruleImage from '../assets/9694825d-2961-404f-a668-82f427c82277.png'
import type { CatalogProductItem } from '../types/catalog'
import type { ProductModalData } from '../types/product'

function parsePrice(value: string) {
  return Number(value.replace(/[^\d]/g, ''))
}

function getSubtitle(product: CatalogProductItem) {
  if (product.title.toLowerCase().includes('600')) {
    return 'Профессиональный инструмент для широких плоскостей и финишного выравнивания.'
  }

  if (product.title.toLowerCase().includes('углов')) {
    return 'Для аккуратной геометрии внутренних и наружных углов без лишней доработки.'
  }

  return 'Надёжный инструмент для штукатурных и шпаклёвочных работ на объекте.'
}

export function buildProductModalData(
  product: CatalogProductItem,
  isFavourite: boolean,
): ProductModalData {
  const price = parsePrice(product.price)
  const bundleItems = [
    {
      id: product.id,
      title: product.title,
      image: product.image,
      price,
      inStock: product.inStock,
    },
    {
      id: 'bundle-rule',
      title: 'Правило алюминиевое 2,5 м',
      image: ruleImage,
      price: 2490,
      inStock: true,
    },
    {
      id: 'bundle-accessory',
      title: 'Комплект маяков и уголков Start',
      image: accessoryImage,
      price: 1560,
      inStock: true,
    },
  ]
  const bundleOldPrice = bundleItems.reduce((sum, item) => sum + item.price, 0)
  const bundleTotal = Math.max(0, bundleOldPrice - 620)

  return {
    id: product.id,
    article: `SM-C-${product.id.padStart(5, '0')}`,
    badge: product.badge ?? 'Хит',
    title: product.title,
    subtitle: getSubtitle(product),
    price,
    priceUnit: 'за штуку',
    rating: 4.8,
    reviewCount: 24 + Number(product.id) % 17,
    boughtRecentlyText: 'Купили 18 раз за неделю',
    isFavourite,
    inStock: product.inStock,
    gallery: [product.image, product.image, mixerImage, accessoryImage],
    description: [
      'Подходит для ежедневной работы мастеров и бригад: ровная геометрия, удобный хват и устойчивость к нагрузкам.',
      'Инструмент помогает быстрее выводить плоскость, снижает количество переделок и хорошо сочетается с расходниками из каталога.',
    ],
    specs: [
      { label: 'Артикул', value: `SM-C-${product.id.padStart(5, '0')}` },
      { label: 'Материал', value: 'Нержавеющая сталь / алюминий' },
      { label: 'Назначение', value: 'Штукатурные и шпаклёвочные работы' },
      { label: 'Состояние', value: product.inStock ? 'В наличии' : 'Под заказ' },
      { label: 'Гарантия', value: '12 месяцев' },
    ],
    deliveryItems: [
      { title: 'Доставка по Москве и МО', subtitle: 'Привезём в течение 1-2 дней' },
      { title: 'Самовывоз', subtitle: 'Можно забрать со склада после подтверждения' },
      { title: 'Оплата', subtitle: 'Наличные, карта или безнал для компаний' },
      { title: 'Гарантия', subtitle: 'Проверяем комплектность перед отгрузкой' },
    ],
    bundleItems,
    bundleTotal,
    bundleOldPrice,
    bundleDiscountText: 'Экономия 620 ₽',
  }
}
