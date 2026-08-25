/**
 * Campo de cupom do checkout.
 *
 * Aparece no carrinho e no pagamento com o mesmo comportamento: digitar e
 * aplicar, ou tocar num dos cupons sugeridos. Quando há cupom ativo o campo dá
 * lugar ao resumo do desconto, com um botão para remover.
 */

import { useState } from 'react'
import { coupons } from '../../data/catalog'
import { money } from '../../lib/format'
import { useApp } from '../../store/AppStore'
import { IconCheck, IconTag, IconX } from '../Icon/Icon'
import './CouponBox.css'

export function CouponBox() {
  const { coupon, couponError, totals, applyCoupon, clearCoupon } = useApp()
  const [code, setCode] = useState('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (applyCoupon(code)) setCode('')
  }

  if (coupon) {
    const linha = totals.freeShipping && coupon.kind === 'freeShipping'
      ? 'Entrega grátis neste pedido'
      : `${money(totals.disc)} de desconto`

    return (
      <div className="card coupon coupon--on">
        <span className="coupon__badge" aria-hidden>
          <IconCheck size={13} color="#2ecc71" />
        </span>
        <span className="coupon__applied">
          <span className="coupon__applied-code">{coupon.code}</span>
          <span className="coupon__applied-sub">{linha}</span>
        </span>
        <button
          type="button"
          className="coupon__remove"
          aria-label={'Remover cupom ' + coupon.code}
          onClick={clearCoupon}
        >
          <IconX />
        </button>
      </div>
    )
  }

  return (
    <div className="card coupon">
      <div className="coupon__head">
        <IconTag />
        <span className="coupon__title">Cupom de desconto</span>
      </div>

      <form className="coupon__form" onSubmit={submit}>
        <input
          className="field coupon__input"
          aria-label="Código do cupom"
          placeholder="Digite o código"
          autoCapitalize="characters"
          autoComplete="off"
          spellCheck={false}
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
        />
        <button type="submit" className="btn btn--sm coupon__apply">
          Aplicar
        </button>
      </form>

      {couponError && (
        <p className="coupon__error" role="status">
          {couponError}
        </p>
      )}

      <div className="coupon__chips">
        {coupons.slice(0, 4).map((c) => (
          <button
            key={c.code}
            type="button"
            className="coupon__chip"
            aria-label={'Aplicar cupom ' + c.code + ' · ' + c.sub}
            onClick={() => applyCoupon(c.code)}
          >
            {c.code}
          </button>
        ))}
      </div>
    </div>
  )
}
