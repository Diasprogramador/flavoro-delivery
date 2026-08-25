/**
 * Regras de cupom do checkout.
 *
 * Função pura: recebe o código, as linhas do carrinho e a taxa de entrega, e
 * devolve ou o resultado aplicado ou um erro com mensagem pronta para a tela.
 * Fica fora do store para que carrinho e pagamento cheguem sempre ao mesmo
 * número e para que a regra possa ser testada sem montar React.
 */

import { getCoupon } from '../data/coupons'
import type { Coupon } from '../data/coupons'
import { getDish } from '../data/dishes'
import { cuisineLabel, getRestaurant } from '../data/restaurants'

/** O mínimo que a função precisa saber de um item do carrinho. */
export interface CouponLine {
  /** id do prato, para descobrir o restaurante e a cozinha. */
  did: string
  price: number
  qty: number
  extras: { price: number }[]
}

export interface CouponResult {
  ok: true
  coupon: Coupon
  /** Desconto em reais sobre os itens. */
  disc: number
  /** Taxa de entrega depois do cupom. */
  fee: number
  /** true quando o cupom zerou a entrega. */
  freeShipping: boolean
}

export interface CouponFailure {
  ok: false
  reason: 'unknown' | 'emptyCart' | 'minSubtotal' | 'cuisine' | 'noEffect'
  message: string
}

/** Total de uma linha do carrinho, adicionais incluídos. */
export const lineTotal = (l: CouponLine) =>
  l.qty * (l.price + l.extras.reduce((acc, e) => acc + e.price, 0))

/** Soma das linhas do carrinho. */
export const subtotalOf = (lines: CouponLine[]) =>
  lines.reduce((acc, l) => acc + lineTotal(l), 0)

/** Subtotal considerando só as cozinhas aceitas pelo cupom. */
function eligibleSubtotal(lines: CouponLine[], coupon: Coupon): number {
  if (!coupon.cuisines) return subtotalOf(lines)
  return lines.reduce((acc, l) => {
    const cuisine = getRestaurant(getDish(l.did)?.rid ?? '')?.cuisine
    return cuisine && coupon.cuisines?.includes(cuisine) ? acc + lineTotal(l) : acc
  }, 0)
}

/** Lista legível das cozinhas de um cupom: "pizzarias" vira "Pizza e Italiana". */
function cuisineNames(coupon: Coupon): string {
  const names = (coupon.cuisines ?? []).map((c) => cuisineLabel[c])
  if (names.length < 2) return names[0] ?? ''
  return names.slice(0, -1).join(', ') + ' e ' + names[names.length - 1]
}

const money = (n: number) => 'R$ ' + n.toFixed(2).replace('.', ',')

/**
 * Avalia um cupom contra o carrinho.
 *
 * `fee` é a taxa de entrega antes do cupom — devolvida zerada quando o cupom é
 * de frete grátis.
 */
export function evaluateCoupon(
  code: string,
  lines: CouponLine[],
  fee: number,
): CouponResult | CouponFailure {
  const coupon = getCoupon(code)
  if (!coupon) {
    return {
      ok: false,
      reason: 'unknown',
      message: `Cupom ${code.trim().toUpperCase()} não existe ou expirou.`,
    }
  }

  if (!lines.length) {
    return {
      ok: false,
      reason: 'emptyCart',
      message: 'Adicione itens ao carrinho antes de aplicar um cupom.',
    }
  }

  const sub = subtotalOf(lines)
  if (sub < coupon.minSubtotal) {
    const falta = coupon.minSubtotal - sub
    return {
      ok: false,
      reason: 'minSubtotal',
      message: `Faltam ${money(falta)} para atingir o mínimo de ${money(
        coupon.minSubtotal,
      )} deste cupom.`,
    }
  }

  const eligible = eligibleSubtotal(lines, coupon)
  if (coupon.cuisines && eligible <= 0) {
    return {
      ok: false,
      reason: 'cuisine',
      message: `${coupon.code} vale só para itens de ${cuisineNames(coupon)}.`,
    }
  }

  if (coupon.kind === 'freeShipping') {
    if (fee <= 0) {
      return {
        ok: false,
        reason: 'noEffect',
        message: 'A entrega deste pedido já está grátis.',
      }
    }
    return { ok: true, coupon, disc: 0, fee: 0, freeShipping: true }
  }

  const raw =
    coupon.kind === 'percent' ? (eligible * coupon.value) / 100 : coupon.value
  const capped = coupon.maxDiscount ? Math.min(raw, coupon.maxDiscount) : raw
  // O desconto nunca pode passar do que foi realmente pedido.
  const disc = Math.min(capped, eligible)

  return { ok: true, coupon, disc, fee, freeShipping: false }
}
