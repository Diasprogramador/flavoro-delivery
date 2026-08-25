import type { ReactNode } from 'react'
import './PhoneFrame.css'

/**
 * Moldura do app.
 *
 * Em telas largas mostra o aparelho de 390×844 centralizado, como no design.
 * No celular o app ocupa a tela inteira e a moldura desaparece.
 */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="stage">
      <div className="frame">{children}</div>
    </div>
  )
}

/** Barra de status decorativa — só aparece dentro da moldura, no desktop. */
export function StatusBar() {
  return (
    <div className="statusbar" aria-hidden>
      <span className="statusbar__time">9:41</span>
      <span className="statusbar__icons">
        <svg width="17" height="12" viewBox="0 0 17 12" fill="#FFFFFF">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="4.6" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="9.2" y="3" width="3" height="9" rx="1" />
          <rect x="13.8" y="0" width="3" height="12" rx="1" opacity=".4" />
        </svg>
        <svg
          width="15"
          height="12"
          viewBox="0 0 15 12"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <path d="M1 4.2a9 9 0 0 1 13 0" />
          <path d="M3.6 7a5.6 5.6 0 0 1 7.8 0" />
          <circle cx="7.5" cy="10" r=".9" fill="#FFFFFF" stroke="none" />
        </svg>
        <svg width="24" height="12" viewBox="0 0 24 12" fill="none">
          <rect
            x=".7"
            y=".7"
            width="19.6"
            height="10.6"
            rx="3"
            stroke="#FFFFFF"
            strokeOpacity=".5"
          />
          <rect x="2.6" y="2.6" width="13" height="6.8" rx="1.6" fill="#FFFFFF" />
          <path d="M22 4.2v3.6a2 2 0 0 0 0-3.6z" fill="#FFFFFF" fillOpacity=".55" />
        </svg>
      </span>
    </div>
  )
}
