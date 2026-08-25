import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { IMG, extrasDef, getDish, getRestaurant } from '../../data/catalog'
import { money } from '../../lib/format'
import { useApp } from '../../store/AppStore'
import { useBack } from '../../components/TopBar/TopBar'
import { IconBack, IconCheck, IconHeart, IconShare } from '../../components/Icon/Icon'
import './Dish.css'

export function Dish() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const back = useBack()
  const { isFavorite, toggleFavorite, addToCart, showToast } = useApp()

  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const [qty, setQty] = useState(1)

  const dish = getDish(id)
  if (!dish) return <Navigate to="/" replace />

  const rest = getRestaurant(dish.rid)
  const fav = isFavorite(dish.rid)
  const chosen = extrasDef.filter((e) => checked[e.key])
  const unit = dish.price + chosen.reduce((a, e) => a + e.price, 0)

  return (
    <div className="screen">
      <div className="scroll-y">
        <div className="dish__hero">
          <img src={IMG[dish.imgKey]} alt={dish.name} />
          <div className="dish__hero-shade" />
          <div className="dish__hero-actions">
            <button type="button" className="icon-btn icon-btn--glass" aria-label="Voltar" onClick={back}>
              <IconBack size={19} />
            </button>
            <span className="dish__hero-right">
              <button
                type="button"
                className="icon-btn icon-btn--glass"
                aria-label={
                  fav ? 'Remover ' + dish.name + ' dos favoritos' : 'Salvar ' + dish.name + ' nos favoritos'
                }
                aria-pressed={fav}
                onClick={() => toggleFavorite(dish.rid)}
              >
                <IconHeart size={19} filled={fav} strokeWidth={1.9} />
              </button>
              <button
                type="button"
                className="icon-btn icon-btn--glass"
                aria-label="Compartilhar prato"
                onClick={() => showToast('Link copiado')}
              >
                <IconShare />
              </button>
            </span>
          </div>
        </div>

        <div className="dish__body">
          <h1 className="dish__name">{dish.name}</h1>
          <p className="dish__rest">{rest?.name}</p>
          <p className="meta">
            <span className="meta__star">★</span>
            <span className="meta__value">{dish.rating}</span>
            <span>({dish.reviews} avaliações)</span>
          </p>
          <p className="dish__desc">{dish.desc}</p>

          <h2 className="dish__section">Adicionais</h2>
          <div className="dish__extras">
            {extrasDef.map((e) => {
              const on = !!checked[e.key]
              return (
                <button
                  key={e.key}
                  type="button"
                  className="dish__extra"
                  aria-pressed={on}
                  onClick={() => setChecked((prev) => ({ ...prev, [e.key]: !prev[e.key] }))}
                >
                  <span className={'dish__box' + (on ? ' is-on' : '')}>
                    {on && <IconCheck />}
                  </span>
                  <span className="dish__extra-name">{e.name}</span>
                  <span className="dish__extra-price">+{money(e.price)}</span>
                </button>
              )
            })}
          </div>

          <h2 className="dish__section">Quantidade</h2>
          <div className="dish__qty">
            <button
              type="button"
              className="dish__qty-btn"
              aria-label="Diminuir quantidade"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
            >
              −
            </button>
            <span className="dish__qty-value" aria-live="polite">
              {qty}
            </span>
            <button
              type="button"
              className="dish__qty-btn dish__qty-btn--add"
              aria-label="Aumentar quantidade"
              onClick={() => setQty((q) => q + 1)}
            >
              +
            </button>
          </div>
        </div>
      </div>

      <div className="footbar dish__foot">
        <span className="dish__total">
          <span className="dish__total-label">Total</span>
          <span className="dish__total-value">{money(unit * qty)}</span>
        </span>
        <button
          type="button"
          className="btn dish__cta"
          onClick={() => {
            addToCart(dish, chosen, qty)
            navigate('/carrinho')
          }}
        >
          Adicionar ao Carrinho
        </button>
      </div>
    </div>
  )
}
