import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { IMG, cuisineLabel, dishes, getRestaurant, reviewsDef } from '../../data/catalog'
import { money, plural } from '../../lib/format'
import { useApp } from '../../store/AppStore'
import { useBack } from '../../components/TopBar/TopBar'
import { IconBack, IconHeart, IconPlus, IconShare } from '../../components/Icon/Icon'
import './Restaurant.css'

type Tab = 'menu' | 'reviews' | 'info'

const tabs: { key: Tab; label: string }[] = [
  { key: 'menu', label: 'Menu' },
  { key: 'reviews', label: 'Avaliações' },
  { key: 'info', label: 'Info' },
]

export function Restaurant() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const back = useBack()
  const { isFavorite, toggleFavorite, addToCart, cart, cartCount, totals, showToast } = useApp()
  const [tab, setTab] = useState<Tab>('menu')

  const rest = getRestaurant(id)
  if (!rest) return <Navigate to="/" replace />

  const menu = dishes.filter((d) => d.rid === rest.id)
  const fav = isFavorite(rest.id)

  const infoRows = [
    { k: 'Endereço', v: rest.address },
    { k: 'Horário', v: rest.hours },
    {
      k: 'Taxa de entrega',
      v: money(rest.fee) + ' · grátis acima de ' + money(rest.freeFrom),
    },
    { k: 'Cozinha', v: cuisineLabel[rest.cuisine] },
    { k: 'Tempo médio', v: rest.eta },
  ]

  return (
    <div className="screen">
      <div className="scroll-y">
        <div className="rest__hero">
          <img src={IMG[rest.imgKey]} alt={rest.name} />
          <div className="rest__hero-shade" />
          <div className="rest__hero-actions">
            <button type="button" className="icon-btn icon-btn--glass" aria-label="Voltar" onClick={back}>
              <IconBack size={19} />
            </button>
            <span className="rest__hero-right">
              <button
                type="button"
                className="icon-btn icon-btn--glass"
                aria-label={
                  fav ? 'Remover ' + rest.name + ' dos favoritos' : 'Salvar ' + rest.name + ' nos favoritos'
                }
                aria-pressed={fav}
                onClick={() => toggleFavorite(rest.id)}
              >
                <IconHeart size={19} filled={fav} strokeWidth={1.9} />
              </button>
              <button
                type="button"
                className="icon-btn icon-btn--glass"
                aria-label="Compartilhar restaurante"
                onClick={() => showToast('Link copiado')}
              >
                <IconShare />
              </button>
            </span>
          </div>
        </div>

        <div className="rest__head">
          <h1 className="rest__name">{rest.name}</h1>
          <p className="rest__tags">{rest.tags}</p>
          <p className="meta rest__meta">
            <span className="meta__star">★</span>
            <span className="meta__value">{rest.rating}</span>
            <span>({rest.reviews} avaliações)</span>
            <span className="meta__sep">|</span>
            <span>{rest.eta}</span>
          </p>
          <p className="meta rest__meta">
            <span>{money(rest.fee)} de entrega</span>
            <span className="meta__sep">|</span>
            <span>Grátis acima de {money(rest.freeFrom)}</span>
          </p>
          {rest.badge && (
            <p className="rest__badge">
              <span className="rest__badge-dot" />
              {rest.badge}
            </p>
          )}
        </div>

        <div className="rest__tabs" role="tablist">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={tab === t.key}
              className={'rest__tab' + (tab === t.key ? ' is-active' : '')}
              onClick={() => setTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'menu' && (
          <div className="rest__panel">
            <h2 className="rest__panel-title">
              Cardápio · {plural(menu.length, 'item', 'itens')}
            </h2>
            <div className="rest__menu">
              {menu.map((d) => (
                <div key={d.id} className="rest__item">
                  <button
                    type="button"
                    className="thumb rest__item-thumb"
                    aria-label={'Abrir ' + d.name}
                    onClick={() => navigate('/prato/' + d.id)}
                  >
                    <img src={IMG[d.imgKey]} alt="" loading="lazy" />
                  </button>
                  <div className="rest__item-info">
                    <div className="rest__item-top">
                      <button
                        type="button"
                        className="rest__item-name"
                        onClick={() => navigate('/prato/' + d.id)}
                      >
                        {d.name}
                      </button>
                      {d.best && <span className="rest__item-tag">Mais pedido</span>}
                    </div>
                    <p className="rest__item-desc">{d.desc}</p>
                    <p className="rest__item-price">{money(d.price)}</p>
                  </div>
                  <button
                    type="button"
                    className="rest__add"
                    aria-label={'Adicionar ' + d.name + ' ao carrinho'}
                    onClick={() => addToCart(d)}
                  >
                    <IconPlus />
                  </button>
                </div>
              ))}
            </div>
            <label className="rest__note">
              <span className="sr-only">Adicionar observação para o restaurante</span>
              <input
                className="field rest__note-input"
                placeholder="Adicionar observação para o restaurante"
              />
            </label>
          </div>
        )}

        {tab === 'reviews' && (
          <div className="rest__panel stack">
            {reviewsDef.map((v) => (
              <div key={v.name} className="card rest__review">
                <div className="rest__review-head">
                  <span className="rest__review-avatar">{v.initials}</span>
                  <span className="rest__review-who">
                    <span className="rest__review-name">{v.name}</span>
                    <span className="rest__review-date">{v.date}</span>
                  </span>
                  <span className="rest__review-stars">{v.stars}</span>
                </div>
                <p className="rest__review-text">{v.text}</p>
              </div>
            ))}
          </div>
        )}

        {tab === 'info' && (
          <div className="rest__panel stack">
            {infoRows.map((row) => (
              <div key={row.k} className="card rest__info">
                <span className="rest__info-k">{row.k}</span>
                <span className="rest__info-v">{row.v}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <div className="footbar">
          <button type="button" className="btn rest__cartbtn" onClick={() => navigate('/carrinho')}>
            <span>Ver Carrinho</span>
            <span className="rest__cartbtn-sum">
              {plural(cartCount, 'item', 'itens')} · {money(totals.sub)}
            </span>
          </button>
        </div>
      )}
    </div>
  )
}
