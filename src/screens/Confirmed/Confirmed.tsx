import { useNavigate } from 'react-router-dom'
import { IMG, ORDER_ID } from '../../data/catalog'
import { IconCheck } from '../../components/Icon/Icon'
import './Confirmed.css'

export function Confirmed() {
  const navigate = useNavigate()

  return (
    <div className="screen">
      <div className="scroll-y confirmed">
        <div className="confirmed__art">
          <span className="confirmed__bag">
            <img src={IMG.bag} alt="Sacola do pedido" />
          </span>
          <span className="confirmed__stamp" aria-hidden>
            <IconCheck size={26} color="#0A0A0A" />
          </span>
        </div>

        <h1 className="confirmed__title">Pedido Confirmado!</h1>
        <p className="confirmed__text">Tudo certo! Seu pedido foi realizado com sucesso.</p>

        <div className="card confirmed__card">
          <div className="confirmed__row confirmed__row--first">
            <span className="confirmed__k">Nº do Pedido</span>
            <span className="confirmed__v">{ORDER_ID}</span>
          </div>
          <div className="confirmed__row">
            <span className="confirmed__k">Entrega Estimada</span>
            <span className="confirmed__v">30–40 min</span>
          </div>
        </div>

        <p className="confirmed__note">Você receberá atualizações por e-mail e SMS.</p>
      </div>

      <div className="confirmed__foot">
        <button
          type="button"
          className="btn"
          onClick={() => navigate('/acompanhar', { replace: true })}
        >
          Acompanhar Pedido
        </button>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => navigate('/', { replace: true })}
        >
          Continuar Comprando
        </button>
      </div>
    </div>
  )
}
