/**
 * Cupons do Flavoro.
 *
 * A mesma lista alimenta a tela de Ofertas e a validação do checkout — não há
 * um cupom "de vitrine" e outro "de verdade". As regras de cada cupom ficam nos
 * campos numéricos (`value`, `maxDiscount`, `minSubtotal`, `cuisines`); quem
 * aplica essas regras ao carrinho é `lib/coupon.ts`.
 */

import type { ImgKey } from './images'
import type { Cuisine } from './restaurants'

export type CouponKind =
  /** Desconto percentual sobre o subtotal elegível, limitado por `maxDiscount`. */
  | 'percent'
  /** Desconto fixo em reais. */
  | 'fixed'
  /** Zera a taxa de entrega. */
  | 'freeShipping'

export interface Coupon {
  code: string
  kind: CouponKind
  /** Percentual (0–100) para `percent`, reais para `fixed`, ignorado em `freeShipping`. */
  value: number
  /** Teto do desconto em reais. Só faz sentido em `percent`. */
  maxDiscount?: number
  /** Subtotal mínimo do carrinho para o cupom valer. */
  minSubtotal: number
  /** Quando presente, o desconto só incide sobre itens dessas cozinhas. */
  cuisines?: Cuisine[]
  headline: string
  sub: string
  terms: string
  /** Fundo do card na tela de Ofertas. */
  bg: string
  imgKey: ImgKey
}

export const coupons: Coupon[] = [
  {
    code: 'BEMVINDO50',
    kind: 'percent',
    value: 50,
    maxDiscount: 50,
    minSubtotal: 70,
    headline: '50% OFF',
    sub: 'Até R$50 no seu primeiro pedido',
    terms: 'Só para novos clientes · mín. R$70',
    bg: 'linear-gradient(115deg,#1f7a4d,#0f4f30)',
    imgKey: 'burger',
  },
  {
    code: 'SABOR40',
    kind: 'percent',
    value: 40,
    maxDiscount: 40,
    minSubtotal: 100,
    headline: '40% OFF',
    sub: 'Exclusivo de hoje em pedidos acima de R$100',
    terms: 'Até R$40 · válido em todo o app',
    bg: 'linear-gradient(115deg,#FF6B2C,#a52a12)',
    imgKey: 'pizza',
  },
  {
    code: 'FRETE15',
    kind: 'freeShipping',
    value: 0,
    minSubtotal: 75,
    headline: 'FRETE GRÁTIS',
    sub: 'Em todo pedido acima de R$75',
    terms: 'Válido até meia-noite',
    bg: 'linear-gradient(115deg,#6b46c1,#3b2478)',
    imgKey: 'fries',
  },
  {
    code: 'PIZZA25',
    kind: 'percent',
    value: 25,
    maxDiscount: 30,
    minSubtotal: 60,
    cuisines: ['pizza'],
    headline: '25% OFF EM PIZZAS',
    sub: 'Terça e quarta, em qualquer pizzaria do app',
    terms: 'Até R$30 · só itens de pizzaria · mín. R$60',
    bg: 'linear-gradient(115deg,#c2410c,#7c2d12)',
    imgKey: 'margherita',
  },
  {
    code: 'SUSHI20',
    kind: 'percent',
    value: 20,
    maxDiscount: 35,
    minSubtotal: 80,
    cuisines: ['japonesa'],
    headline: '20% OFF NO JAPONÊS',
    sub: 'Combinados, temakis e ramen com desconto',
    terms: 'Até R$35 · só restaurantes japoneses · mín. R$80',
    bg: 'linear-gradient(115deg,#1e3a8a,#0f172a)',
    imgKey: 'sushi',
  },
  {
    code: 'BURGER15',
    kind: 'fixed',
    value: 15,
    minSubtotal: 55,
    cuisines: ['hamburguer'],
    headline: 'R$15 OFF',
    sub: 'Toda quinta é dia de hambúrguer',
    terms: 'Só hamburguerias · mín. R$55',
    bg: 'linear-gradient(115deg,#b45309,#78350f)',
    imgKey: 'cheeseburger',
  },
  {
    code: 'MARMITA10',
    kind: 'fixed',
    value: 10,
    minSubtotal: 40,
    cuisines: ['marmitex'],
    headline: 'R$10 OFF',
    sub: 'Almoço de segunda a sexta nas marmitarias',
    terms: 'Só marmitex · mín. R$40',
    bg: 'linear-gradient(115deg,#166534,#052e16)',
    imgKey: 'mealPrep',
  },
  {
    code: 'PRIMEIRAENTREGA',
    kind: 'freeShipping',
    value: 0,
    minSubtotal: 0,
    headline: 'ENTREGA GRÁTIS',
    sub: 'Sem valor mínimo, em qualquer restaurante',
    terms: 'Uma vez por conta',
    bg: 'linear-gradient(115deg,#0f766e,#134e4a)',
    imgKey: 'bistro',
  },
]

export const getCoupon = (code: string) =>
  coupons.find((c) => c.code === code.trim().toUpperCase())
