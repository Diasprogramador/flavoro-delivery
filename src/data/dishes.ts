/**
 * Pratos do Flavoro, expandidos a partir dos cardápios de `menus.ts`.
 *
 * Nota e número de avaliações não vêm escritos item a item: são derivados de um
 * hash do id do prato. Assim os 450 pratos têm números estáveis entre recargas
 * (o mesmo prato mostra sempre a mesma nota) sem inflar o arquivo de cardápios.
 */

import type { ImgKey } from './images'
import { menuSpecs } from './menus'

export interface Dish {
  id: string
  name: string
  /** id do restaurante dono do prato. */
  rid: string
  price: number
  rating: string
  reviews: string
  imgKey: ImgKey
  desc: string
  best?: boolean
}

/** Hash FNV-1a de 32 bits — determinístico e suficiente para gerar números. */
function hash(str: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

/** Nota entre 4.2 e 4.9, com um passo de 0.1. */
function ratingFor(id: string): string {
  return (4.2 + (hash(id) % 8) / 10).toFixed(1)
}

/** Entre 60 e 3 mil avaliações, com "k" a partir de mil. */
function reviewsFor(id: string, best: boolean): string {
  const base = 60 + (hash(id + 'r') % 940)
  const n = best ? base * 3 : base
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n)
}

export const dishes: Dish[] = menuSpecs.flatMap(([rid, items]) =>
  items.map(([name, price, imgKey, desc, best], i) => {
    const id = `${rid}-${i + 1}`
    return {
      id,
      name,
      rid,
      price,
      rating: ratingFor(id),
      reviews: reviewsFor(id, best === 'best'),
      imgKey,
      desc,
      ...(best === 'best' ? { best: true } : {}),
    }
  }),
)

export const getDish = (id: string) => dishes.find((d) => d.id === id)

/** Pratos de um restaurante, na ordem em que aparecem no cardápio. */
export const dishesOf = (rid: string) => dishes.filter((d) => d.rid === rid)
