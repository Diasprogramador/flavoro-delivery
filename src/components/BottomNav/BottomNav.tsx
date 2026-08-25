import { useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../../store/AppStore'
import { IconPath } from '../Icon/Icon'
import './BottomNav.css'

interface NavItem {
  path: string
  label: string
  aria: string
  d: string
}

export const navDef: NavItem[] = [
  {
    path: '/',
    label: 'Início',
    aria: 'Ir para o início',
    d: 'M3 10.8 12 3.6l9 7.2V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z',
  },
  {
    path: '/buscar',
    label: 'Buscar',
    aria: 'Ir para a busca',
    d: 'M10.5 17.2a6.6 6.6 0 1 1 0-13.2 6.6 6.6 0 0 1 0 13.2zM15.4 16 20.4 21',
  },
  {
    path: '/pedidos',
    label: 'Pedidos',
    aria: 'Ir para os pedidos',
    d: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9.5 9h5M9.5 13h5',
  },
  {
    path: '/favoritos',
    label: 'Favoritos',
    aria: 'Ir para os favoritos',
    d: 'M12 20.4S4 15.9 4 10.6A4.6 4.6 0 0 1 12 7.4a4.6 4.6 0 0 1 8 3.2c0 5.3-8 9.8-8 9.8z',
  },
  {
    path: '/perfil',
    label: 'Perfil',
    aria: 'Ir para o perfil',
    d: 'M12 11.2a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2zM5 20.4c0-3.4 3.1-5.6 7-5.6s7 2.2 7 5.6',
  },
]

/** Rotas onde a barra inferior aparece. */
export const navPaths = navDef.map((n) => n.path)

export function BottomNav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { hasOrder } = useApp()

  if (!navPaths.includes(pathname)) return null

  return (
    <nav className="bottomnav" aria-label="Navegação principal">
      {navDef.map((item) => {
        const active = pathname === item.path
        const badge = item.path === '/pedidos' && hasOrder
        return (
          <button
            key={item.path}
            type="button"
            aria-label={item.aria}
            aria-current={active ? 'page' : undefined}
            className={'bottomnav__item' + (active ? ' is-active' : '')}
            onClick={() => navigate(item.path, { replace: true })}
          >
            <IconPath
              d={item.d}
              size={22}
              color={active ? 'var(--brand)' : 'var(--text-dim)'}
              fill={active && item.path === '/favoritos' ? 'var(--brand)' : 'none'}
            />
            <span className="bottomnav__label">{item.label}</span>
            {badge && <span className="bottomnav__badge">1</span>}
          </button>
        )
      })}
    </nav>
  )
}
