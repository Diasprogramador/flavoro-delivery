import { IconHeart } from '../Icon/Icon'
import './ResultRow.css'

interface ResultRowProps {
  img: string
  name: string
  tags: string
  rating: string
  /** Texto à direita da nota: tempo de entrega, preço… */
  meta: string
  favorite: boolean
  onOpen: () => void
  onToggleFav: () => void
  thumbSize?: number
}

/** Linha de resultado usada na busca e na lista de favoritos. */
export function ResultRow({
  img,
  name,
  tags,
  rating,
  meta,
  favorite,
  onOpen,
  onToggleFav,
  thumbSize = 66,
}: ResultRowProps) {
  return (
    <div className="card row">
      <button
        type="button"
        className="thumb row__thumb"
        style={{ width: thumbSize, height: thumbSize }}
        aria-label={'Abrir ' + name}
        onClick={onOpen}
      >
        <img src={img} alt="" loading="lazy" />
      </button>
      <button type="button" className="row__info" onClick={onOpen}>
        <span className="row__name">{name}</span>
        <span className="row__tags">{tags}</span>
        <span className="meta">
          <span className="meta__star">★</span>
          <span className="meta__value">{rating}</span>
          <span className="meta__sep">|</span>
          <span>{meta}</span>
        </span>
      </button>
      <button
        type="button"
        className="row__fav"
        aria-label={favorite ? 'Remover ' + name + ' dos favoritos' : 'Salvar ' + name + ' nos favoritos'}
        aria-pressed={favorite}
        onClick={onToggleFav}
      >
        <IconHeart size={20} filled={favorite} />
      </button>
    </div>
  )
}
