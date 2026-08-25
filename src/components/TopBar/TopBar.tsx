import { useNavigate } from 'react-router-dom'
import { IconBack } from '../Icon/Icon'

/** Cabeçalho com botão voltar + título, usado nas telas internas. */
export function TopBar({ title, fallback = '/' }: { title: string; fallback?: string }) {
  const navigate = useNavigate()

  const back = () => {
    if (window.history.length > 1) navigate(-1)
    else navigate(fallback, { replace: true })
  }

  return (
    <div className="topbar">
      <button type="button" className="icon-btn" aria-label="Voltar" onClick={back}>
        <IconBack />
      </button>
      <h1 className="topbar__title">{title}</h1>
    </div>
  )
}

/** Mesma navegação do TopBar, para botões de voltar sobre imagens. */
export function useBack(fallback = '/') {
  const navigate = useNavigate()
  return () => {
    if (window.history.length > 1) navigate(-1)
    else navigate(fallback, { replace: true })
  }
}
