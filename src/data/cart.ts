import category2Image from '../assets/505189a1-930e-4a0a-9021-62ca25d45ddb.png'
import category3Image from '../assets/789ac548-7318-44e8-8ba4-f57d6da23e2f.png'
import category4Image from '../assets/862da423-f0ef-4aec-a13a-b1d310535bf4.png'
import category6Image from '../assets/9694825d-2961-404f-a668-82f427c82277.png'
import type { UpsellItem } from '../types/cart'

export const cartUpsellItems: UpsellItem[] = [
  {
    id: 'home-8',
    title: 'Комплект маяков и уголков Start',
    image: category2Image,
    price: 1560,
    inStock: true,
  },
  {
    id: 'home-3',
    title: 'Миксер строительный Torque 1400',
    image: category3Image,
    price: 8690,
    inStock: true,
  },
  {
    id: 'home-4',
    title: 'Уровень коробчатый Exact 120 см',
    image: category4Image,
    price: 1990,
    inStock: true,
  },
  {
    id: 'home-1',
    title: 'Правило алюминиевое 2,5 м',
    image: category6Image,
    price: 2490,
    inStock: true,
  },
]

export const cartBenefits = [
  {
    icon: '✓',
    iconSrc: '/safe-browsing (1).svg',
    title: 'Оригинальная продукция',
    description: 'Работаем с проверенными поставщиками и профильными брендами.',
  },
  {
    icon: '↗',
    iconSrc: '/shipping-timed (1).svg',
    title: 'Быстрая доставка',
    description: 'Привезём заказ по Москве и области в удобное время.',
  },
  {
    icon: '?',
    iconSrc: '/user-headset (1).svg',
    title: 'Помощь с подбором',
    description: 'Подскажем совместимые инструменты и расходники под задачу.',
  },
  {
    icon: '№',
    iconSrc: '/users-alt (1).svg',
    title: 'Поставки для бригад',
    description: 'Комплектуем объекты и регулярные закупки для мастеров.',
  },
]

export const cartSummaryBenefits = [
  'Оригинальные товары с гарантией',
  'Позвоним для уточнения деталей',
  'Можно изменить заказ до оплаты',
]
