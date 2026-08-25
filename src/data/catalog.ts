/**
 * Catálogo do Flavoro — ponto único de entrada dos dados.
 *
 * Os dados em si moram em arquivos menores (`images`, `restaurants`, `menus`,
 * `dishes`, `coupons`); aqui ficam só o que é curto demais para ter arquivo
 * próprio (adicionais, avaliações, pagamento, cliente) e o reexport de tudo,
 * para que as telas continuem importando de um lugar só.
 *
 * Os valores são numéricos e formatados na exibição (ver `lib/format.ts`).
 */

import { IMG } from './images'
import type { ImgKey } from './images'
import { coupons } from './coupons'
import { getDish } from './dishes'

export { IMG }
export type { ImgKey }
export { restaurants, cuisineLabel, getRestaurant } from './restaurants'
export type { Restaurant, Cuisine } from './restaurants'
export { dishes, dishesOf, getDish } from './dishes'
export type { Dish } from './dishes'
export { coupons, getCoupon } from './coupons'
export type { Coupon, CouponKind } from './coupons'
export { menuSpecs } from './menus'

export interface Extra {
  key: string
  name: string
  price: number
}

export interface Review {
  initials: string
  name: string
  date: string
  stars: string
  text: string
}

export const extrasDef: Extra[] = [
  { key: 'cheese', name: 'Queijo Extra', price: 3.5 },
  { key: 'bacon', name: 'Bacon', price: 5.0 },
  { key: 'patty', name: 'Carne Extra', price: 8.0 },
]

/**
 * Ofertas exibidas na tela de Ofertas e no banner da home.
 *
 * É a mesma lista de cupons do checkout, só recortada para o que o card mostra —
 * assim nunca aparece na vitrine um cupom que o carrinho não conhece.
 */
export const offersDef = coupons.map((c) => ({
  code: c.code,
  headline: c.headline,
  sub: c.sub,
  terms: c.terms,
  bg: c.bg,
  imgKey: c.imgKey,
}))

export type Offer = (typeof offersDef)[number]

export const reviewsDef: Review[] = [
  {
    initials: 'EJ',
    name: 'Emma Justino',
    date: '18 de maio, 2024',
    stars: '★★★★★',
    text: 'O Flavoro deixou o pedido muito simples. A comida chegou quente e no ponto perfeito.',
  },
  {
    initials: 'MK',
    name: 'Marcos Kina',
    date: '12 de maio, 2024',
    stars: '★★★★☆',
    text: 'Porções generosas e entrega rápida. Só faltou caprichar um pouco mais no acompanhamento.',
  },
  {
    initials: 'AL',
    name: 'Ana Lopes',
    date: '4 de maio, 2024',
    stars: '★★★★★',
    text: 'Virou meu pedido de sexta. Chegou antes do previsto e a embalagem veio impecável.',
  },
]

/** Categorias da home. `q` é o texto jogado na busca ao tocar na categoria. */
export const categoriesDef = [
  { name: 'Hambúrguer', imgKey: 'burger', q: 'hambúrguer' },
  { name: 'Pizza', imgKey: 'pizza', q: 'pizza' },
  { name: 'Japonesa', imgKey: 'sushi', q: 'japonesa' },
  { name: 'Italiana', imgKey: 'pasta', q: 'italiana' },
  { name: 'Brasileira', imgKey: 'churrasco', q: 'brasileira' },
  { name: 'Marmitex', imgKey: 'mealPrep', q: 'marmitex' },
  { name: 'Árabe', imgKey: 'arabPlatter', q: 'árabe' },
  { name: 'Mexicana', imgKey: 'tacos', q: 'mexicana' },
  { name: 'Asiática', imgKey: 'noodles', q: 'asiática' },
  { name: 'Saudável', imgKey: 'salad', q: 'saudável' },
  { name: 'Churrasco', imgKey: 'ribs', q: 'churrasco' },
  { name: 'Frutos do Mar', imgKey: 'shrimpStew', q: 'frutos do mar' },
  { name: 'Doces', imgKey: 'cakeSlice', q: 'doces' },
] satisfies { name: string; imgKey: ImgKey; q: string }[]

export const searchChips = [
  'Hambúrguer',
  'Pizza',
  'Sushi',
  'Marmitex',
  'Massa',
  'Esfiha',
  'Feijoada',
  'Tacos',
  'Salada',
  'Sobremesa',
]

/** Pratos em destaque na home — os "mais pedidos" de restaurantes diferentes. */
export const popularDishIds = ['r1-1', 'r4-2', 'r7-1', 'r13-1', 'r16-1', 'r19-5']

export interface PaymentMethod {
  key: string
  name: string
  sub: string
  logo: string
  logoBg: string
  logoFg: string
}

export const paymentMethods: PaymentMethod[] = [
  {
    key: 'pix',
    name: 'Pix',
    sub: 'Aprovação na hora',
    logo: 'Pix',
    logoBg: '#32BCAD',
    logoFg: '#FFFFFF',
  },
  {
    key: 'visa',
    name: 'Visa **** 4242',
    sub: 'Vence 12/28',
    logo: 'VISA',
    logoBg: '#FFFFFF',
    logoFg: '#1a1f71',
  },
  {
    key: 'mc',
    name: 'Mastercard **** 8888',
    sub: 'Vence 04/27',
    logo: 'MC',
    logoBg: '#FFFFFF',
    logoFg: '#eb001b',
  },
  {
    key: 'ap',
    name: 'Apple Pay',
    sub: 'iPhone · Face ID',
    logo: 'Pay',
    logoBg: '#FFFFFF',
    logoFg: '#0A0A0A',
  },
]

export interface PastOrder {
  name: string
  date: string
  total: number
  imgKey: ImgKey
  itemIds: string[]
}

/** Histórico de pedidos. O total é somado dos próprios itens, para bater com o carrinho. */
const pastOrder = (
  name: string,
  date: string,
  imgKey: ImgKey,
  itemIds: string[],
  fee: number,
): PastOrder => ({
  name,
  date,
  imgKey,
  itemIds,
  total:
    itemIds.reduce((acc, id) => acc + (getDish(id)?.price ?? 0), 0) + fee,
})

export const pastOrdersDef: PastOrder[] = [
  pastOrder('Burger House', '18 de maio, 2024 · 19:30', 'burger', ['r1-1', 'r1-9'], 4.9),
  pastOrder('Sushi World', '16 de maio, 2024 · 13:20', 'sushi', ['r7-5', 'r7-9'], 6.9),
  pastOrder('Marmitex Express', '15 de maio, 2024 · 12:05', 'mealPrep', ['r16-2'], 2.9),
  pastOrder('Pizza Palace', '11 de maio, 2024 · 20:40', 'pizza', ['r4-1', 'r4-14'], 5.9),
]

/** Taxa de entrega padrão, usada quando o restaurante do carrinho é desconhecido. */
export const DELIVERY_FEE = 5.9

/** Endereço de entrega usado nas telas de carrinho e pagamento. */
export const deliveryAddress = {
  line1: 'Rua das Palmeiras, 123 · Apto 42',
  line2: 'São Paulo, SP · 01415-000',
  eta: 'Entrega em 30–40 min',
}

export const customer = {
  firstName: 'Olívia',
  lastName: 'Wilson',
  initials: 'OW',
  email: 'olivia.wilson@email.com',
  orders: 12,
  addresses: 3,
}

export const rider = {
  name: 'Lucas Moreira',
  initials: 'LM',
  rating: '4.8',
  vehicle: 'Moto',
}

export const ORDER_ID = '#FLV12345678'
