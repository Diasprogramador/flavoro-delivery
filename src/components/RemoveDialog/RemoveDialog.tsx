import { useEffect } from 'react'
import { useApp } from '../../store/AppStore'
import './RemoveDialog.css'

/** Confirmação exibida quando o cliente diminui a quantidade do último item. */
export function RemoveDialog() {
  const { removeUid, removeTargetName, cancelRemove, confirmRemove } = useApp()

  useEffect(() => {
    if (removeUid === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') cancelRemove()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [removeUid, cancelRemove])

  if (removeUid === null) return null

  return (
    <div className="overlay" onClick={cancelRemove}>
      <div
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="remove-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="dialog__title" id="remove-title">
          Remover item?
        </div>
        <div className="dialog__text">
          {removeTargetName} será removido do seu pedido.
        </div>
        <div className="dialog__actions">
          <button type="button" className="btn btn--ghost dialog__btn" onClick={cancelRemove}>
            Manter
          </button>
          <button type="button" className="btn dialog__btn" onClick={confirmRemove}>
            Remover
          </button>
        </div>
      </div>
    </div>
  )
}
