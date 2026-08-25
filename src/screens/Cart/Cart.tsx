import { useNavigate } from 'react-router-dom'
import { IMG, deliveryAddress } from '../../data/catalog'
import { money } from '../../lib/format'
import { useApp } from '../../store/AppStore'
import { TopBar } from '../../components/TopBar/TopBar'
import { IconBag, IconClock, IconInfo } from '../../components/Icon/Icon'
import { CouponBox } from '../../components/CouponBox/CouponBox'
import './Cart.css'

export function Cart() {
  const navigate = useNavigate()
  const { cart, coupon, totals, incItem, decItem, showToast } = useApp()

  return (
    <div className="screen">
      <TopBar title="Meu Pedido" />

      <div className="scroll-y screen__body">
        <div className="card cart__address">
          <div className="cart__address-row">
            <span>
              <span className="cart__address-label">Entregar em</span>
              <span className="cart__address-line1">{deliveryAddress.line1}</span>
              <span className="cart__address-line2">{deliveryAddress.line2}</span>
            </span>
            <button
              type="button"
              className="cart__change"
              onClick={() => showToast('Seletor de endereço em breve')}
            >
              Alterar
            </button>
          </div>
          <div className="cart__eta">
            <IconClock />
            <span>{deliveryAddress.eta}</span>
          </div>
        </div>

        {cart.length > 0 ? (
          <>
            <div className="stack cart__items">
              {cart.map((item) => {
                const extrasTotal = item.extras.reduce((a, e) => a + e.price, 0)
                return (
                  <div key={item.uid} className="card cart__item">
                    <span className="thumb cart__item-thumb">
                      <img src={IMG[item.imgKey]} alt="" loading="lazy" />
                    </span>
                    <span className="cart__item-info">
                      <span className="cart__item-name">{item.name}</span>
                      <span className="cart__item-sub">
                        {item.extras.length
                          ? item.extras.map((e) => e.name).join(' · ')
                          : 'Sem adicionais'}
                      </span>
                      <span className="cart__item-price">
                        {money(item.qty * (item.price + extrasTotal))}
                      </span>
                    </span>
                    <span className="cart__stepper">
                      <button
                        type="button"
                        className="cart__step"
                        aria-label={'Diminuir quantidade de ' + item.name}
                        onClick={() => decItem(item.uid)}
                      >
                        −
                      </button>
                      <span className="cart__qty">{item.qty}</span>
                      <button
                        type="button"
                        className="cart__step cart__step--add"
                        aria-label={'Aumentar quantidade de ' + item.name}
                        onClick={() => incItem(item.uid)}
                      >
                        +
                      </button>
                    </span>
                  </div>
                )
              })}
            </div>

            <CouponBox />

            <div className="card cart__summary">
              <div className="cart__line">
                <span className="cart__line-k">Subtotal</span>
                <span className="cart__line-v">{money(totals.sub)}</span>
              </div>
              <div className="cart__line">
                <span className="cart__line-k">
                  Taxa de Entrega <IconInfo />
                </span>
                <span className="cart__line-v">
                  {totals.freeShipping && totals.feeBase > 0 && (
                    <span className="cart__line-was">{money(totals.feeBase)}</span>
                  )}
                  {totals.freeShipping ? (
                    <span className="cart__line-v--green">Grátis</span>
                  ) : (
                    money(totals.fee)
                  )}
                </span>
              </div>
              <div className="cart__line cart__line--last">
                <span className="cart__line-k">
                  Desconto{coupon ? ' · ' + coupon.code : ''}
                </span>
                <span className="cart__line-v cart__line-v--green">− {money(totals.disc)}</span>
              </div>
              <div className="cart__total">
                <span className="cart__total-k">Total</span>
                <span className="cart__total-v">{money(totals.total)}</span>
              </div>
            </div>
          </>
        ) : (
          <div className="empty cart__empty">
            <span className="empty__icon">
              <IconBag />
            </span>
            <p className="empty__title">Seu carrinho está vazio</p>
            <p className="empty__text">Explore restaurantes e adicione seu primeiro prato.</p>
            <button
              type="button"
              className="btn btn--sm cart__empty-btn"
              onClick={() => navigate('/', { replace: true })}
            >
              Ver Restaurantes
            </button>
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <div className="footbar">
          <button type="button" className="btn" onClick={() => navigate('/pagamento')}>
            Ir para o Pagamento
          </button>
        </div>
      )}
    </div>
  )
}
