import { useNavigate } from 'react-router-dom'
import { IMG, restaurants } from '../../data/catalog'
import { useApp } from '../../store/AppStore'
import { TopBar } from '../../components/TopBar/TopBar'
import { ResultRow } from '../../components/ResultRow/ResultRow'
import { IconHeart } from '../../components/Icon/Icon'
import './Saved.css'

export function Saved() {
  const navigate = useNavigate()
  const { isFavorite, toggleFavorite } = useApp()

  const saved = restaurants.filter((r) => isFavorite(r.id))

  return (
    <div className="screen">
      <TopBar title="Restaurantes Salvos" />

      <div className="scroll-y screen__body">
        {saved.length > 0 ? (
          <div className="stack">
            {saved.map((r) => (
              <ResultRow
                key={r.id}
                img={IMG[r.imgKey]}
                name={r.name}
                tags={r.tags}
                rating={r.rating}
                meta={r.eta}
                favorite
                thumbSize={72}
                onOpen={() => navigate('/restaurante/' + r.id)}
                onToggleFav={() => toggleFavorite(r.id)}
              />
            ))}
          </div>
        ) : (
          <div className="empty saved__empty">
            <span className="empty__icon">
              <IconHeart size={38} color="var(--brand)" strokeWidth={1.6} />
            </span>
            <p className="empty__title">Nenhum restaurante salvo</p>
            <p className="empty__text">
              Toque no coração de um restaurante para salvá-lo aqui.
            </p>
            <button
              type="button"
              className="btn btn--sm saved__cta"
              onClick={() => navigate('/', { replace: true })}
            >
              Descobrir Lugares
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
