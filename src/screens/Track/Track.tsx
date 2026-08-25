import { rider } from '../../data/catalog'
import { useApp } from '../../store/AppStore'
import { TopBar } from '../../components/TopBar/TopBar'
import { IconCheck, IconHeadset, IconPhone, IconHome } from '../../components/Icon/Icon'
import './Track.css'

/** Índice da etapa atual da entrega. */
const CURRENT_STEP = 2

export function Track() {
  const { orderRestaurant, showToast } = useApp()

  const steps = [
    {
      title: 'Pedido Confirmado',
      sub: 'Recebemos seu pedido',
      time: '10:15',
      state: 'done' as const,
    },
    {
      title: 'Preparando seu Pedido',
      sub: orderRestaurant + ' está cozinhando',
      time: '10:18',
      state: 'done' as const,
    },
    {
      title: 'A Caminho',
      sub: rider.name + ' retirou seu pedido',
      time: '10:25',
      state: 'now' as const,
    },
    { title: 'Entregue', sub: 'Bom apetite!', time: 'Pendente', state: 'todo' as const },
  ]

  return (
    <div className="screen">
      <TopBar title="Acompanhar Pedido" />

      <div className="scroll-y track">
        <div className="track__map">
          <svg
            viewBox="0 0 350 250"
            preserveAspectRatio="xMidYMid slice"
            className="track__map-svg"
            aria-label="Mapa com o trajeto do entregador"
            role="img"
          >
            <rect width="350" height="250" fill="#121212" />
            <g stroke="#1F1F1F" strokeWidth="14">
              <path d="M-10 62h370" />
              <path d="M-10 168h370" />
              <path d="M78 -10v270" />
              <path d="M232 -10v270" />
            </g>
            <g stroke="#191919" strokeWidth="6">
              <path d="M-10 116h370" />
              <path d="M155 -10v270" />
              <path d="M300 -10v270" />
            </g>
            <g fill="#171717">
              <rect x="94" y="76" width="46" height="26" rx="3" />
              <rect x="170" y="76" width="46" height="26" rx="3" />
              <rect x="94" y="130" width="46" height="24" rx="3" />
              <rect x="170" y="130" width="46" height="24" rx="3" />
              <rect x="248" y="76" width="38" height="26" rx="3" />
              <rect x="248" y="182" width="38" height="30" rx="3" />
              <rect x="18" y="182" width="46" height="30" rx="3" />
              <rect x="94" y="182" width="46" height="30" rx="3" />
            </g>
            <rect x="248" y="130" width="38" height="24" rx="3" fill="#16241a" />
            <path
              d="M52 200C112 200 120 168 155 168S200 116 232 116 292 96 300 62"
              fill="none"
              stroke="#FF6B2C"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeDasharray="9 9"
              className="track__route"
            />
            <circle cx="52" cy="200" r="6.5" fill="#FF6B2C" />
            <circle cx="52" cy="200" r="12" fill="#FF6B2C" fillOpacity=".2" />
          </svg>

          <div className="track__eta">
            <div className="track__eta-label">CHEGADA ESTIMADA</div>
            <div className="track__eta-value">30–40 min</div>
          </div>

          <div className="track__pin" aria-hidden>
            <IconHome />
          </div>
        </div>

        <div className="card track__rider">
          <div className="track__rider-title">Entregador a caminho</div>
          <div className="track__rider-sub">Seu pedido está a caminho. Já está quase!</div>
          <div className="track__rider-row">
            <span className="track__rider-avatar">{rider.initials}</span>
            <span className="track__rider-info">
              <span className="track__rider-name">{rider.name}</span>
              <span className="track__rider-meta">
                <span className="meta__star">★</span> {rider.rating} · {rider.vehicle}
              </span>
            </span>
            <button
              type="button"
              className="track__call"
              aria-label={'Ligar para ' + rider.name}
              onClick={() => showToast('Ligando para ' + rider.name + '…')}
            >
              <IconPhone />
            </button>
          </div>
        </div>

        <ol className="card track__steps">
          {steps.map((s, i) => (
            <li key={s.title} className="track__step">
              <span className="track__step-rail">
                <span
                  className={
                    'track__dot' +
                    (s.state === 'done' ? ' is-done' : '') +
                    (s.state === 'now' ? ' is-now' : '')
                  }
                >
                  {s.state === 'done' && <IconCheck size={11} color="#0A0A0A" strokeWidth={3.6} />}
                </span>
                {i < steps.length - 1 && (
                  <span className={'track__line' + (i < CURRENT_STEP ? ' is-done' : '')} />
                )}
              </span>
              <span className="track__step-body">
                <span className="track__step-head">
                  <span
                    className={'track__step-title' + (s.state === 'todo' ? ' is-todo' : '')}
                  >
                    {s.title}
                  </span>
                  <span className="track__step-time">{s.time}</span>
                </span>
                <span className="track__step-sub">{s.sub}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="footbar">
        <button
          type="button"
          className="btn btn--ghost track__help"
          onClick={() => showToast('Um atendente vai te ligar')}
        >
          <IconHeadset />
          Preciso de ajuda
        </button>
      </div>
    </div>
  )
}
