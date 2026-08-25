import { useNavigate } from 'react-router-dom'
import { customer } from '../../data/catalog'
import { useApp } from '../../store/AppStore'
import { TopBar } from '../../components/TopBar/TopBar'
import { IconChevron, IconPath } from '../../components/Icon/Icon'
import './Profile.css'

interface ProfileRow {
  label: string
  d: string
  /** Rotas internas do app; sem `to`, a linha só mostra um aviso de demo. */
  to?: string
  danger?: boolean
}

const profileDef: ProfileRow[] = [
  {
    label: 'Formas de Pagamento',
    d: 'M3 9h18M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 17V7A1.5 1.5 0 0 1 5 5.5z',
  },
  { label: 'Endereços', d: 'M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z' },
  {
    label: 'Indique e Ganhe',
    d: 'M4 11.5h16V20H4zM4 7.5h16v4H4zM12 7.5V20M12 7.5C9.6 3.4 5.5 4.4 6.6 7.5M12 7.5c2.4-4.1 6.5-3.1 5.4 0',
  },
  { label: 'Cupons', d: 'M4.5 12.5 12 5h7v7l-7.5 7.5zM15.5 8.5h.01', to: '/ofertas' },
  { label: 'Notificações', d: 'M6 16.5V11a6 6 0 1 1 12 0v5.5l1.8 2H4.2zM10 21.5a2.2 2.2 0 0 0 4 0' },
  {
    label: 'Central de Ajuda',
    d: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.6 9.6A2.5 2.5 0 1 1 12 13v1.4M12 17.4h.01',
  },
  {
    label: 'Configurações',
    d: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 12l1.8-1.3-1.6-3-2.1.7-1.8-1L15.3 5h-3.4L11.5 7.4l-1.8 1-2.1-.7-1.6 3L7.8 12 6 13.3l1.6 3 2.1-.7 1.8 1 .4 2.4h3.4l.4-2.4 1.8-1 2.1.7 1.6-3z',
  },
  {
    label: 'Sair',
    d: 'M14.5 5.5H6.5A1.5 1.5 0 0 0 5 7v10a1.5 1.5 0 0 0 1.5 1.5h8M12 12h8m0 0-3-3m3 3-3 3',
    danger: true,
  },
]

export function Profile() {
  const navigate = useNavigate()
  const { favorites, showToast } = useApp()

  const tap = (row: ProfileRow) => {
    if (row.to) navigate(row.to)
    else if (row.danger) showToast('Você saiu do Flavoro')
    else showToast(row.label + ' · tela demo')
  }

  return (
    <div className="screen">
      <TopBar title="Perfil" />

      <div className="scroll-y screen__body">
        <div className="profile__head">
          <span className="profile__avatar">{customer.initials}</span>
          <span>
            <span className="profile__name">
              {customer.firstName} {customer.lastName}
            </span>
            <span className="profile__email">{customer.email}</span>
          </span>
        </div>

        <div className="card profile__stats">
          <span className="profile__stat">
            <span className="profile__stat-value">{customer.orders}</span>
            <span className="profile__stat-label">Pedidos</span>
          </span>
          <span className="profile__stat">
            <span className="profile__stat-value">{favorites.length}</span>
            <span className="profile__stat-label">Favoritos</span>
          </span>
          <span className="profile__stat">
            <span className="profile__stat-value">{customer.addresses}</span>
            <span className="profile__stat-label">Endereços</span>
          </span>
        </div>

        <div className="card profile__rows">
          {profileDef.map((row) => (
            <button
              key={row.label}
              type="button"
              className={'profile__row' + (row.danger ? ' is-danger' : '')}
              onClick={() => tap(row)}
            >
              <IconPath
                d={row.d}
                size={19}
                color={row.danger ? 'var(--danger)' : 'var(--text)'}
                strokeWidth={1.7}
              />
              <span className="profile__row-label">{row.label}</span>
              <IconChevron size={17} color="var(--text-dim)" strokeWidth={2} />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
