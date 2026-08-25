import { useApp } from '../../store/AppStore'
import { IconCheck, IconX } from '../Icon/Icon'
import './Toast.css'

/** Aviso curto que aparece no topo do app (item adicionado, cupom recusado…). */
export function Toast() {
  const { toast, toastTone } = useApp()
  if (!toast) return null
  const erro = toastTone === 'error'
  return (
    <div className="toast" role="status" aria-live="polite">
      <span className={'toast__check' + (erro ? ' toast__check--error' : '')}>
        {erro ? <IconX size={12} color="#0A0A0A" strokeWidth={3} /> : <IconCheck size={12} color="#0A0A0A" />}
      </span>
      <span className="toast__text">{toast}</span>
    </div>
  )
}
