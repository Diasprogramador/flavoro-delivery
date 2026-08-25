import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { paymentMethods } from '../../data/catalog'
import { money } from '../../lib/format'
import { useApp } from '../../store/AppStore'
import { TopBar } from '../../components/TopBar/TopBar'
import { IconCheck, IconSpinner } from '../../components/Icon/Icon'
import { CouponBox } from '../../components/CouponBox/CouponBox'
import './Payment.css'

export function Payment() {
  const navigate = useNavigate()
  const {
    cart,
    cartCount,
    coupon,
    totals,
    payMethod,
    setPayMethod,
    paying,
    placeOrder,
    showToast,
  } = useApp()
  const [cardModal, setCardModal] = useState(false)
  // O pedido esvazia o carrinho; sem esta marca o guarda abaixo roubaria a
  // navegação para a tela de confirmação.
  const [placed, setPlaced] = useState(false)

  if (!cart.length && !paying && !placed) return <Navigate to="/carrinho" replace />

  return (
    <div className="screen">
      <TopBar title="Pagamento" fallback="/carrinho" />

      <div className="scroll-y screen__body">
        <h2 className="pay__title">Formas de Pagamento</h2>
        <div className="pay__methods">
          {paymentMethods.map((m) => {
            const on = payMethod === m.key
            return (
              <button
                key={m.key}
                type="button"
                className={'pay__method' + (on ? ' is-on' : '')}
                aria-label={'Pagar com ' + m.name}
                aria-pressed={on}
                onClick={() => setPayMethod(m.key)}
              >
                <span
                  className="pay__logo"
                  style={{ background: m.logoBg, color: m.logoFg }}
                  aria-hidden
                >
                  {m.logo}
                </span>
                <span className="pay__method-info">
                  <span className="pay__method-name">{m.name}</span>
                  <span className="pay__method-sub">{m.sub}</span>
                </span>
                <span className={'pay__radio' + (on ? ' is-on' : '')}>
                  {on && <IconCheck size={12} strokeWidth={3.6} />}
                </span>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          className="pay__addcard"
          aria-label="Adicionar cartão"
          onClick={() => setCardModal(true)}
        >
          <span>+ Adicionar Cartão</span>
          <span className="pay__addcard-plus" aria-hidden>
            +
          </span>
        </button>

        <CouponBox />

        <div className="card pay__summary">
          <div className="pay__line">
            <span className="pay__line-k">Itens ({cartCount})</span>
            <span className="pay__line-v">{money(totals.sub)}</span>
          </div>
          <div className="pay__line">
            <span className="pay__line-k">Taxa de Entrega</span>
            <span className="pay__line-v">
              {totals.freeShipping && totals.feeBase > 0 && (
                <span className="pay__line-was">{money(totals.feeBase)}</span>
              )}
              {totals.freeShipping ? (
                <span className="pay__line-v--green">Grátis</span>
              ) : (
                money(totals.fee)
              )}
            </span>
          </div>
          <div className="pay__line pay__line--last">
            <span className="pay__line-k">
              Desconto{coupon ? ' · ' + coupon.code : ''}
            </span>
            <span className="pay__line-v pay__line-v--green">− {money(totals.disc)}</span>
          </div>
        </div>
      </div>

      <div className="footbar pay__foot">
        <div className="pay__totalrow">
          <span className="pay__total-k">Total a Pagar</span>
          <span className="pay__total-v">{money(totals.total)}</span>
        </div>
        <button
          type="button"
          className="btn"
          disabled={paying}
          onClick={() => {
            setPlaced(true)
            placeOrder(() => navigate('/pedido-confirmado', { replace: true }))
          }}
        >
          {paying && <IconSpinner />}
          {paying ? 'Processando…' : 'Pagar Agora'}
        </button>
      </div>

      {cardModal && (
        <div className="pay__sheet-bg" onClick={() => setCardModal(false)}>
          <div
            className="pay__sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="card-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pay__sheet-grab" />
            <h2 className="pay__sheet-title" id="card-title">
              Adicionar Cartão
            </h2>
            <form
              className="pay__form"
              onSubmit={(e) => {
                e.preventDefault()
                setCardModal(false)
                setPayMethod('visa')
                showToast('Cartão salvo')
              }}
            >
              <input
                className="field pay__card-number"
                aria-label="Número do cartão"
                placeholder="0000 0000 0000 0000"
                inputMode="numeric"
                autoComplete="off"
              />
              <div className="pay__form-row">
                <input
                  className="field"
                  aria-label="Validade"
                  placeholder="MM / AA"
                  inputMode="numeric"
                  autoComplete="off"
                />
                <input
                  className="field pay__cvv"
                  aria-label="Código de segurança"
                  placeholder="CVV"
                  inputMode="numeric"
                  autoComplete="off"
                />
              </div>
              <input
                className="field"
                aria-label="Nome do titular"
                placeholder="Nome impresso no cartão"
                autoComplete="off"
              />
              <div className="pay__form-actions">
                <button
                  type="button"
                  className="btn btn--ghost pay__form-btn"
                  onClick={() => setCardModal(false)}
                >
                  Cancelar
                </button>
                <button type="submit" className="btn pay__form-btn">
                  Salvar Cartão
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
