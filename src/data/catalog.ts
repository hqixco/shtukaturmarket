import spatulaImage from '../assets/908f05e6-fcb2-46e7-a47d-38cf054db647.png'
import smoothImage from '../assets/9694825d-2961-404f-a668-82f427c82277.png'
import steelImage from '../assets/505189a1-930e-4a0a-9021-62ca25d45ddb.png'
import type {
  CatalogFilterGroup,
  CatalogPageContent,
  CatalogProductItem,
} from '../types/catalog'

type CatalogSeedItem = {
  key: string
  title: string
  basePrice: number
  oldPrice?: number
  badge?: CatalogProductItem['badge']
  inStock: boolean
  image: string
  brand: string
  purpose: string
  toolType: string
  isPro?: boolean
}

export type CatalogProductMeta = {
  brand: string
  availability: 'В наличии' | 'Под заказ'
  purpose: string
  toolType: string
  isPro: boolean
}

const baseProducts: CatalogSeedItem[] = [
  {
    key: '1',
    title: 'Шпатель фасадный Flex 450 мм',
    basePrice: 1180,
    oldPrice: 1320,
    badge: 'Новинка',
    inStock: true,
    image: spatulaImage,
    brand: 'Stayer',
    purpose: 'Финишное выравнивание',
    toolType: 'Фасадный шпатель',
  },
  {
    key: '2',
    title: 'Гладилка нержавеющая SteelCut 280 мм',
    basePrice: 1540,
    badge: 'Хит',
    inStock: true,
    image: smoothImage,
    brand: 'Matrix',
    purpose: 'Шпаклевание стен',
    toolType: 'Гладилка',
  },
  {
    key: '3',
    title: 'Шпатель фасадный ProfiLine 600 мм',
    basePrice: 2390,
    oldPrice: 2650,
    badge: '-10%',
    inStock: true,
    image: spatulaImage,
    brand: 'Olejnik',
    purpose: 'Фасадные работы',
    toolType: 'Фасадный шпатель',
    isPro: true,
  },
  {
    key: '4',
    title: 'Шпатель угловой Inside 80 x 60',
    basePrice: 940,
    badge: 'Хит',
    inStock: true,
    image: steelImage,
    brand: 'Hardy',
    purpose: 'Внутренние углы',
    toolType: 'Угловой шпатель',
  },
  {
    key: '5',
    title: 'Гладилка финишная Mirror 320 мм',
    basePrice: 1320,
    oldPrice: 1490,
    inStock: true,
    image: smoothImage,
    brand: 'Kubala',
    purpose: 'Финишное выравнивание',
    toolType: 'Гладилка',
  },
  {
    key: '6',
    title: 'Шпатель сменное полотно AirFinish 600',
    basePrice: 2590,
    badge: 'Новинка',
    inStock: true,
    image: spatulaImage,
    brand: 'Anza',
    purpose: 'Механизированное нанесение',
    toolType: 'Сменное полотно',
    isPro: true,
  },
  {
    key: '7',
    title: 'Шпатель фасадный Carbon 350 мм',
    basePrice: 1090,
    badge: 'Хит',
    inStock: true,
    image: steelImage,
    brand: 'Stayer',
    purpose: 'Шпаклевание стен',
    toolType: 'Фасадный шпатель',
  },
  {
    key: '8',
    title: 'Гладилка облегчённая SoftEdge 280 мм',
    basePrice: 980,
    oldPrice: 1080,
    badge: '-10%',
    inStock: true,
    image: smoothImage,
    brand: 'Matrix',
    purpose: 'Финишное выравнивание',
    toolType: 'Гладилка',
  },
  {
    key: '9',
    title: 'Шпатель фасадный WidePro 800 мм',
    basePrice: 3140,
    badge: 'Хит',
    inStock: false,
    image: spatulaImage,
    brand: 'Olejnik',
    purpose: 'Фасадные работы',
    toolType: 'Фасадный шпатель',
    isPro: true,
  },
  {
    key: '10',
    title: 'Гладилка венецианская Inox 240 мм',
    basePrice: 1890,
    inStock: true,
    image: steelImage,
    brand: 'Kubala',
    purpose: 'Декоративная отделка',
    toolType: 'Гладилка',
  },
  {
    key: '11',
    title: 'Шпатель угловой Outside Pro 90 x 80',
    basePrice: 1260,
    oldPrice: 1400,
    badge: 'Новинка',
    inStock: false,
    image: steelImage,
    brand: 'Hardy',
    purpose: 'Наружные углы',
    toolType: 'Угловой шпатель',
    isPro: true,
  },
  {
    key: '12',
    title: 'Шпатель финишный MultiBlade 500 мм',
    basePrice: 2110,
    oldPrice: 2340,
    badge: '-10%',
    inStock: true,
    image: spatulaImage,
    brand: 'Anza',
    purpose: 'Механизированное нанесение',
    toolType: 'Сменное полотно',
    isPro: true,
  },
]

const sizeVariants = [
  { suffix: 'S', priceDelta: 0 },
  { suffix: 'M', priceDelta: 120 },
  { suffix: 'L', priceDelta: 240 },
  { suffix: 'XL', priceDelta: 380 },
]

function formatPrice(price: number) {
  return `${new Intl.NumberFormat('ru-RU').format(price)} ₽`
}

function buildProducts() {
  const products: CatalogProductItem[] = []
  const meta: Record<string, CatalogProductMeta> = {}

  let id = 1

  baseProducts.forEach((product) => {
    sizeVariants.forEach((variant) => {
      const price = product.basePrice + variant.priceDelta
      const oldPrice = product.oldPrice
        ? product.oldPrice + Math.round(variant.priceDelta * 1.1)
        : undefined
      const productId = String(id)

      products.push({
        id: productId,
        title: `${product.title} ${variant.suffix}`,
        price: formatPrice(price),
        oldPrice: oldPrice ? formatPrice(oldPrice) : undefined,
        badge: product.badge,
        inStock: product.inStock || variant.suffix !== 'XL',
        image: product.image,
      })

      meta[productId] = {
        brand: product.brand,
        availability: product.inStock || variant.suffix !== 'XL' ? 'В наличии' : 'Под заказ',
        purpose: product.purpose,
        toolType: product.toolType,
        isPro: Boolean(product.isPro),
      }

      id += 1
    })
  })

  return { products, meta }
}

const builtCatalog = buildProducts()

export const catalogProductMeta = builtCatalog.meta

function countBy(
  products: CatalogProductItem[],
  resolver: (product: CatalogProductItem) => string,
  values: string[],
) {
  return values.map((value) => ({
    label: value,
    count: products.filter((product) => resolver(product) === value).length,
  }))
}

const brands = ['Stayer', 'Matrix', 'Olejnik', 'Hardy', 'Kubala', 'Anza']
const purposes = [
  'Финишное выравнивание',
  'Шпаклевание стен',
  'Фасадные работы',
  'Механизированное нанесение',
  'Внутренние углы',
  'Наружные углы',
  'Декоративная отделка',
]
const toolTypes = ['Фасадный шпатель', 'Гладилка', 'Угловой шпатель', 'Сменное полотно']

function buildFilters(products: CatalogProductItem[]): CatalogFilterGroup[] {
  const prices = products.map((product) => Number(product.price.replace(/[^\d]/g, '')))

  return [
    {
      id: 'price',
      title: 'Цена',
      type: 'range',
      min: Math.min(...prices),
      max: Math.max(...prices),
    },
    {
      id: 'brand',
      title: 'Бренд',
      type: 'checkbox',
      options: countBy(products, (product) => catalogProductMeta[product.id].brand, brands),
    },
    {
      id: 'availability',
      title: 'Наличие',
      type: 'checkbox',
      options: countBy(
        products,
        (product) => catalogProductMeta[product.id].availability,
        ['В наличии', 'Под заказ'],
      ),
    },
    {
      id: 'purpose',
      title: 'Назначение',
      type: 'checkbox',
      options: countBy(products, (product) => catalogProductMeta[product.id].purpose, purposes),
    },
    {
      id: 'toolType',
      title: 'Тип инструмента',
      type: 'checkbox',
      options: countBy(products, (product) => catalogProductMeta[product.id].toolType, toolTypes),
    },
  ]
}

export const catalogPageContent: CatalogPageContent = {
  title: 'Каталог',
  tabs: ['Все', 'Хиты', 'Новинки', 'Для профи'],
  sortOptions: ['По популярности', 'Сначала дешевле', 'Сначала дороже', 'По названию'],
  filters: buildFilters(builtCatalog.products),
  products: builtCatalog.products,
}
