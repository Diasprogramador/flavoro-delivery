import { useNavigate } from 'react-router-dom'
import { IMG, offersDef } from '../../data/catalog'
import { useApp } from '../../store/AppStore'
import { TopBar } from '../../components/TopBar/TopBar'
import { IconCheck, IconCopy } from '../../components/Icon/Icon'
import './Offers.css'

export function Offers() {
  const navigate = useNavigate()
  const { coupon, applyCoupon, showToast } = useApp()

  const copy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code)
    } catch {
      /* sem permissão de clipboard: o aviso abaixo já mostra o código */
    }
    showToast('Código copiado · ' + code)
  }

  // O cupom aplicado aqui já vale no carrinho: leva direto para o checkout.
  const use = (code: string) => {
    if (applyCoupon(code)) navigate('/carrinho')
  }

  return (
    <div className="screen">
      <TopBar title="Ofertas" />

      <div className="scroll-y offers">
        {offersDef.map((o) => {
          const on = coupon?.code === o.code
          return (
            <div key={o.code} className="offers__card" style={{ background: o.bg }}>
              <div className="offers__inner">
                <div className="offers__text">
                  <span className="offers__headline">{o.headline}</span>
                  <span className="offers__sub">{o.sub}</span>
                  <span className="offers__terms">{o.terms}</span>
                  <span className="offers__actions">
                    <button
                      type="button"
                      className="offers__code"
                      aria-label={'Copiar código ' + o.code}
                      onClick={() => copy(o.code)}
                    >
                      <span>{o.code}</span>
                      <IconCopy />
                    </button>
                    <button
                      type="button"
                      className={'offers__use' + (on ? ' is-on' : '')}
                      aria-label={
                        on ? o.code + ' já aplicado ao pedido' : 'Aplicar cupom ' + o.code
                      }
                      onClick={() => (on ? navigate('/carrinho') : use(o.code))}
                    >
                      {on && <IconCheck size={12} color="#0a0a0a" strokeWidth={3.4} />}
                      {on ? 'Aplicado' : 'Usar'}
                    </button>
                  </span>
                </div>
                <span className="offers__img">
                  <img src={IMG[o.imgKey]} alt="" loading="lazy" />
                </span>
              </div>
            </div>
          )
        })}

        <button
          type="button"
          className="btn offers__cta"
          onClick={() => navigate('/', { replace: true })}
        >
          Ver Restaurantes
        </button>
      </div>
    </div>
  )
}
