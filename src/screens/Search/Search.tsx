import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  IMG,
  cuisineLabel,
  dishes,
  getRestaurant,
  restaurants,
  searchChips,
} from '../../data/catalog'
import { money, normalize } from '../../lib/format'
import { useApp } from '../../store/AppStore'
import { ResultRow } from '../../components/ResultRow/ResultRow'
import { IconSearch, IconSearchEmpty } from '../../components/Icon/Icon'
import './Search.css'

export function Search() {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const { isFavorite, toggleFavorite } = useApp()
  const [query, setQuery] = useState(() => params.get('q') ?? '')

  // Mantém a URL sincronizada: a busca fica compartilhável e volta no histórico.
  useEffect(() => {
    const current = params.get('q') ?? ''
    if (current === query) return
    const next = new URLSearchParams(params)
    if (query) next.set('q', query)
    else next.delete('q')
    setParams(next, { replace: true })
  }, [query, params, setParams])

  const q = normalize(query.trim())

  const restaurantHits = (
    q
      ? restaurants.filter((r) =>
          normalize(r.name + ' ' + r.tags + ' ' + cuisineLabel[r.cuisine]).includes(q),
        )
      : restaurants
  ).map((r) => ({
    key: r.id,
    img: IMG[r.imgKey],
    name: r.name,
    tags: r.tags,
    rating: r.rating,
    meta: r.eta + ' · ' + money(r.fee) + ' de entrega',
    favId: r.id,
    open: () => navigate('/restaurante/' + r.id),
  }))

  // São 450 pratos: sem teto, uma busca genérica como "de" devolveria a lista inteira.
  const dishHits = q
    ? dishes
        .filter((d) => normalize(d.name + ' ' + d.desc).includes(q))
        .slice(0, 40)
        .map((d) => ({
          key: d.id,
          img: IMG[d.imgKey],
          name: d.name,
          tags: (getRestaurant(d.rid)?.name ?? '') + ' · prato',
          rating: d.rating,
          meta: money(d.price),
          favId: d.rid,
          open: () => navigate('/prato/' + d.id),
        }))
    : []

  const results = [...restaurantHits, ...dishHits]

  return (
    <div className="screen">
      <div className="search__head">
        <h1 className="search__title">Buscar</h1>
        <div className="search__field">
          <IconSearch color="var(--brand)" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar comida ou restaurantes"
            aria-label="Buscar comida ou restaurantes"
            className="search__input"
            autoFocus
          />
          {query && (
            <button
              type="button"
              className="search__clear"
              aria-label="Limpar busca"
              onClick={() => setQuery('')}
            >
              ×
            </button>
          )}
        </div>
      </div>

      <div className="scroll-y search__body">
        {!q && (
          <div className="search__chips-wrap">
            <h2 className="search__section">Buscas Populares</h2>
            <div className="search__chips">
              {searchChips.map((c) => (
                <button key={c} type="button" className="search__chip" onClick={() => setQuery(c)}>
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="search__results-head">
          <h2 className="search__section">{q ? 'Resultados' : 'Todos os Restaurantes'}</h2>
          {q && (
            <span className="search__count">
              {results.length} {results.length === 1 ? 'encontrado' : 'encontrados'}
            </span>
          )}
        </div>

        {results.length > 0 ? (
          <div className="stack">
            {results.map((r) => (
              <ResultRow
                key={r.key}
                img={r.img}
                name={r.name}
                tags={r.tags}
                rating={r.rating}
                meta={r.meta}
                favorite={isFavorite(r.favId)}
                onOpen={r.open}
                onToggleFav={() => toggleFavorite(r.favId)}
              />
            ))}
          </div>
        ) : (
          <div className="empty search__empty">
            <span className="empty__icon search__empty-icon">
              <IconSearchEmpty />
            </span>
            <p className="empty__title">Nada encontrado para “{query.trim()}”</p>
            <p className="empty__text">Tente outro prato, cozinha ou nome de restaurante.</p>
          </div>
        )}
      </div>
    </div>
  )
}
