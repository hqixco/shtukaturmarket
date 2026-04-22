import category1Image from '../assets/1eaaded9-f29f-4ebb-ba23-dd5729e48592.png'
import bundle1Image from '../assets/bb9fce65-07c4-418c-9fc4-623092bcb914.png'
import bundle2Image from '../assets/2abef5d0-6b00-458d-bdd1-3026acb50e14.png'
import bundle3Image from '../assets/181620b6-36d2-4313-add3-3763cc0c41c0.png'
import category2Image from '../assets/505189a1-930e-4a0a-9021-62ca25d45ddb.png'
import category3Image from '../assets/789ac548-7318-44e8-8ba4-f57d6da23e2f.png'
import category4Image from '../assets/862da423-f0ef-4aec-a13a-b1d310535bf4.png'
import category5Image from '../assets/908f05e6-fcb2-46e7-a47d-38cf054db647.png'
import category6Image from '../assets/9694825d-2961-404f-a668-82f427c82277.png'
import type { StorefrontData } from '../types/storefront'

export const storefrontData: StorefrontData = {
  topBar: {
    messages: ['Доставка по Москве и МО', 'Для бригад и мастеров'],
    accountLabel: 'Вход / Личный кабинет',
  },
  header: {
    brand: 'ШтукатурМаркет',
    tagline: 'Профильный магазин для штукатурных работ',
    phoneText: '+7 (495) 125-40-22',
    searchPlaceholder: 'Поиск по каталогу: правила, шпатели, миксеры, станции...',
  },
  categoryNav: [
    'Штукатурные станции',
    'Правила',
    'Шпатели',
    'Миксеры',
    'Уровни',
    'Расходники',
    'Акции',
  ],
  hero: {
    title:
      'Инструменты для штукатурных работ для мастеров и бригад с доставкой за 1–2 дня',
    description:
      'Подбираем профильный ассортимент под ручную и механизированную штукатурку: от правил и шпателей до миксеров, уровней и комплектов на объект.',
    ctas: [
      { label: 'Перейти в каталог', href: '#products', tone: 'primary' },
      { label: 'Подобрать комплект', href: '#bundles', tone: 'secondary' },
    ],
    quickBenefits: [
      { id: 1, title: 'Склад в наличии', description: 'ходовые позиции без ожидания', icon: '01' },
      { id: 2, title: 'Для механизации', description: 'инструмент под станции и смеси', icon: '02' },
      { id: 3, title: 'Подбор под объект', description: 'подскажем комплект за 10 минут', icon: '03' },
    ],
    visualCards: [
      { title: 'Штукатурные станции', caption: 'PFT, Kaleta, Grand', accent: 'large' },
      { title: 'Правила и шпатели', caption: 'для черновой и финишной геометрии', accent: 'medium' },
      { title: 'Миксеры и уровни', caption: 'для стабильного замеса и точной плоскости', accent: 'small' },
    ],
    trustPoints: [
      { id: 4, title: 'Доставка за 1–2 дня', description: 'по Москве и МО', icon: '🚚' },
      { id: 5, title: 'Только профильный ассортимент', description: 'без лишнего DIY', icon: '🎯' },
      { id: 6, title: 'Всё для механизированной штукатурки', description: '', icon: '⚙' },
      { id: 7, title: 'Помощь с подбором', description: 'под бригаду, мастера и подрядчика', icon: '☎' },
    ],
  },
  categories: [
    {
      id: 'stations',
      title: 'Штукатурные станции',
      productCount: 18,
      image: category1Image,
    },
    {
      id: 'rules',
      title: 'Правила и трапеции',
      productCount: 64,
      image: category6Image,
    },
    {
      id: 'spatulas',
      title: 'Шпатели и гладилки',
      productCount: 97,
      image: category5Image,
    },
    {
      id: 'mixers',
      title: 'Миксеры и насадки',
      productCount: 21,
      image: category3Image,
    },
    {
      id: 'levels',
      title: 'Уровни и измерение',
      productCount: 39,
      image: category4Image,
    },
    {
      id: 'consumables',
      title: 'Расходные материалы',
      productCount: 132,
      image: category2Image,
    },
  ],
  popularProducts: [
    {
      id: 1,
      name: 'Штукатурное правило трапеция Pro 2.5 м',
      category: 'Правила',
      price: 2490,
      oldPrice: 2790,
      badge: 'Хит',
      inStock: true,
      availability: 'В наличии',
      visualLabel: '2.5 м / алюминий',
    },
    {
      id: 2,
      name: 'Шпатель фасадный Flex 450 мм',
      category: 'Шпатели',
      price: 1180,
      badge: 'Новинка',
      inStock: true,
      availability: 'В наличии',
      visualLabel: '450 мм / нержавейка',
    },
    {
      id: 3,
      name: 'Миксер строительный Torque 1400',
      category: 'Миксеры',
      price: 8690,
      badge: 'Для бригады',
      inStock: true,
      availability: 'На складе',
      visualLabel: '1400 Вт / 2 скорости',
    },
    {
      id: 4,
      name: 'Уровень коробчатый Exact 120 см',
      category: 'Уровни',
      price: 1990,
      badge: 'Проверено',
      inStock: true,
      availability: 'В наличии',
      visualLabel: '120 см / 3 глазка',
    },
    {
      id: 5,
      name: 'Терка губчатая HydroFinish',
      category: 'Расходники',
      price: 760,
      badge: 'Ходовой',
      inStock: true,
      availability: 'В наличии',
      visualLabel: 'Губка / 280 мм',
    },
    {
      id: 6,
      name: 'Штукатурная станция PFT G4 Smart',
      category: 'Штукатурные станции',
      price: 389000,
      badge: 'Профи',
      inStock: false,
      availability: 'Под заказ 3 дня',
      visualLabel: 'PFT / механизация',
    },
    {
      id: 7,
      name: 'Шпатель угловой Inside 80 x 60',
      category: 'Шпатели',
      price: 940,
      badge: 'Хит',
      inStock: true,
      availability: 'В наличии',
      visualLabel: 'Для внутренних углов',
    },
    {
      id: 8,
      name: 'Комплект маяков и уголков Start',
      category: 'Расходники',
      price: 1560,
      badge: 'Акция',
      oldPrice: 1820,
      inStock: true,
      availability: 'В наличии',
      visualLabel: 'Маяки + перфоугол',
    },
  ],
  audiences: [
    { id: 'masters', title: 'Частные мастера', description: 'для ежедневной работы на объектах', icon: 'master' },
    { id: 'brigades', title: 'Штукатурные бригады', description: 'комплекты и поставки под команду', icon: 'brigade' },
    { id: 'contractors', title: 'Подрядчики', description: 'инструмент и расходники под задачи объекта', icon: 'contractor' },
    { id: 'companies', title: 'Строительные компании', description: 'регулярные поставки и удобные закупки', icon: 'company' },
  ],
  benefits: [
    { id: 'clients', title: '500+ клиентов', description: 'нам доверяют мастера и бригады', icon: 'clients', accent: true },
    { id: 'year', title: 'Работаем с 2020 года', description: 'опыт и экспертиза в штукатурных работах', icon: 'year' },
    { id: 'delivery', title: 'Поставки для бригад по Москве и МО', description: 'оперативная доставка за 1–2 дня', icon: 'delivery' },
    { id: 'brands', title: 'Проверенные бренды и оригинальная продукция', description: 'гарантия качества и надёжности', icon: 'brands' },
  ],
  whyUs: [
    { id: 'assortment', title: 'Профильный ассортимент', description: 'Только то, что нужно для штукатурных работ', icon: 'assortment' },
    { id: 'why-delivery', title: 'Быстрая доставка', description: 'Доставка по Москве и МО за 1–2 дня', icon: 'delivery' },
    { id: 'support', title: 'Помощь с подбором', description: 'Подберём инструмент под ваши задачи', icon: 'support' },
    { id: 'brigades', title: 'Поставки для бригад', description: 'Специальные условия и оптовые цены', icon: 'brigades' },
  ],
  bundles: [
    {
      id: 'starter',
      title: 'Стартовый комплект штукатура',
      image: bundle1Image,
      bullets: ['Правило 2 м', 'Шпатель 350 мм', 'Терка губчатая', 'Уровень 80 см'],
      buttonLabel: 'Смотреть комплект',
    },
    {
      id: 'brigade',
      title: 'Комплект для бригады',
      image: bundle2Image,
      bullets: ['3 правила разных длин', '2 фасадных шпателя', 'Миксер 1400 Вт', 'Расходники на старт'],
      buttonLabel: 'Смотреть комплект',
    },
    {
      id: 'mechanized',
      title: 'Комплект для механизированной штукатурки',
      image: bundle3Image,
      bullets: ['Станция PFT', 'Шланги и пистолет', 'Смесительные узлы', 'Сервисный набор'],
      buttonLabel: 'Смотреть комплект',
    },
  ],
  bottomCta: {
    title: 'Не знаете, что выбрать?',
    subtitle: 'Подберём комплект под ваш объект за 10 минут',
    buttonLabel: 'Получить консультацию',
    phone: '+7 (499) 390-48-88',
    schedule: 'Ежедневно с 9:00 до 20:00',
  },
  footer: {
    description:
      'Профильный магазин инструмента для штукатурных работ: ручная и механизированная технология, поставки для мастеров и бригад.',
    socialItems: [
      { id: 'vk', label: 'VK' },
      { id: 'max', label: 'MAX' },
      { id: 'connect', label: 'Связь' },
    ],
    copyright: '© 2024 ШтукатурМаркет. Все права защищены.',
    groups: [
      { title: 'Каталог', links: ['Штукатурные станции', 'Правила', 'Шпатели', 'Расходники'] },
      { title: 'Покупателям', links: ['Доставка и оплата', 'Гарантия', 'Возврат', 'Оптовые условия'] },
      { title: 'Компания', links: ['О магазине', 'Для бригад', 'Для подрядчиков', 'Контакты'] },
      { title: 'Помощь', links: ['Подбор комплекта', 'Частые вопросы', 'Личный кабинет', 'Связаться с менеджером'] },
    ],
    phone: '+7 (495) 125-40-22',
    email: 'sale@shtukaturmarket.ru',
    address: 'Москва, 2-я Кабельная улица, 2с6',
    legalLinks: ['Политика конфиденциальности', 'Пользовательское соглашение'],
  },
  contacts: {
    phone: '+7 (495) 125-40-22',
    phoneLabel: 'Основной телефон',
    secondaryPhoneLabel: 'Консультации и подбор',
    email: 'sale@shtukaturmarket.ru',
    address: 'Москва, 2-я Кабельная улица, 2с6',
    worktime: 'Пн–Сб: 09:00–19:00',
  },
  account: {
    orders: [
      { id: 'SM-24031', status: 'В пути', details: 'Правило 2.5 м, шпатель 450 мм' },
      { id: 'SM-24018', status: 'Собирается', details: 'Терка губчатая, комплект маяков' },
    ],
  },
}





