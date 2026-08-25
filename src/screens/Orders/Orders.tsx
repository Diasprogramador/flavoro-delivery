import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IMG, ORDER_ID, pastOrdersDef } from '../../data/catalog'
import { money } from '../../lib/format'
import { useApp } from '../../store/AppStore'
import { TopBar } from '../../components/TopBar/TopBar'
import { IconPath, IconReceipt } from '../../components/Icon/Icon'
import './Orders.css'

/** Ícones das quatro etapas do pedido: recebido, preparo, saiu, entregue. */
const progressDef = [
  'M6 3h12v18l-3-2-3 2-3-2-3 2z',
  'M5 11h14l-1 8H6zM9 11V7a3 3 0 0 1 6 0v4',
  'M3 16h3l2-6h6l2 3h3v3h-2M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  'M4 12.5 9.5 18 20 6.5',
]

const CURRENT_STEP = 2

export function Orders() {
  const navigate = useNavigate()
  const { hasOrder, orderRestaurant, reorder } = useApp()
  const [tab, setTab] = useState<'current' | 'past'>('current')

  return (
    <div className="screen">
      <TopBar title="Pedidos" />

      <div className="orders__tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'current'}
          className={'orders__tab' + (tab === 'current' ? ' is-active' : '')}
          onClick={() => setTab('current')}
        >
          Em andamento
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'past'}
          className={'orders__tab' + (tab === 'past' ? ' is-active' : '')}
          onClick={() => setTab('past')}
        >
          Anteriores
        </button>
      </div>

      <div className="scroll-y screen__body">
        {tab === 'current' &&
          (hasOrder ? (
            <button
              type="button"
              className="card orders__active"
              aria-label="Acompanhar pedido em andamento"
              onClick={() => navigate('/acompanhar')}
            >
              <span className="orders__active-head">
                <span>
                  <span className="orders__active-name">{orderRestaurant}</span>
                  <span className="orders__active-id">Pedido: {ORDER_ID}</span>
                </span>
                <span className="orders__badge">A caminho</span>
              </span>

              <span className="orders__progress">
                {progressDef.map((d, i) => (
                  <span key={d} className="orders__progress-step">
                    <span
                      className={
                        'orders__dot' +
                        (i < CURRENT_STEP ? ' is-done' : '') +
                        (i === CURRENT_STEP ? ' is-now' : '')
                      }
                    >
                      <IconPath
                        d={d}
                        size={15}
                        color={i <= CURRENT_STEP ? '#0A0A0A' : 'var(--text-dim)'}
                        strokeWidth={2}
                      />
                    </span>
                    {i < progressDef.length - 1 && (
                      <span
                        className={'orders__bar' + (i < CURRENT_STEP ? ' is-done' : '')}
                      />
                    )}
                  </span>
                ))}
              </span>

              <span className="orders__active-foot">
                <span className="orders__active-eta">Chega em 30–40 min</span>
                <span className="orders__active-link">Acompanhar →</span>
              </span>
            </button>
          ) : (
            <div className="empty orders__empty">
              <span className="empty__icon">
                <IconReceipt />
              </span>
              <p className="empty__title">Nenhum pedido em andamento</p>
              <p className="empty__text">
                Seu próximo pedido aparece aqui com rastreio em tempo real.
              </p>
              <button
                type="button"
                className="btn btn--sm orders__empty-cta"
                onClick={() => navigate('/', { replace: true })}
              >
                Fazer um Pedido
              </button>
            </div>
          ))}

        {tab === 'past' && (
          <div className="stack">
            {pastOrdersDef.map((o) => (
              <div key={o.name} className="card orders__past">
                <div className="orders__past-row">
                  <span className="thumb orders__past-thumb">
                    <img src={IMG[o.imgKey]} alt="" loading="lazy" />
                  </span>
                  <div className="orders__past-info">
                    <div className="orders__past-top">
                      <span className="orders__past-name">{o.name}</span>
                      <span className="orders__past-status">Entregue</span>
                    </div>
                    <div className="orders__past-date">{o.date}</div>
                    <div className="orders__past-total">{money(o.total)}</div>
                  </div>
                </div>
                <button
                  type="button"
                  className="orders__reorder"
                  onClick={() => reorder(o.itemIds, () => navigate('/carrinho'))}
                >
                  Pedir de novo
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
