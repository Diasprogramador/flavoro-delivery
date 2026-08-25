import { useNavigate } from 'react-router-dom'
import {
  IMG,
  categoriesDef,
  customer,
  dishes,
  offersDef,
  popularDishIds,
  restaurants,
} from '../../data/catalog'
import { money } from '../../lib/format'
import { useApp } from '../../store/AppStore'
import { IconChevron, IconFilter, IconHeart, IconSearch } from '../../components/Icon/Icon'
import './Home.css'

export function Home() {
  const navigate = useNavigate()
  const { loading, isFavorite, toggleFavorite } = useApp()

  // Os seis melhores avaliados; o resto da lista fica na busca.
  const top = [...restaurants]
    .sort((a, b) => Number(b.rating) - Number(a.rating))
    .slice(0, 6)
  const popular = popularDishIds
    .map((id) => dishes.find((d) => d.id === id))
    .filter((d) => d !== undefined)
  const promo = offersDef[0]

  return (
    <div className="screen">
      <div className="scroll-y home">
        <header className="home__head">
          <div>
            <p className="home__hello">Olá, {customer.firstName} 👋</p>
            <h1 className="home__title">O que você quer comer hoje?</h1>
          </div>
          <button
            type="button"
            className="home__avatar"
            aria-label="Abrir perfil"
            onClick={() => navigate('/perfil')}
          >
            {customer.initials}
          </button>
        </header>

        <div className="home__searchrow">
          <button
            type="button"
            className="home__searchbtn"
            aria-label="Buscar restaurantes e pratos"
            onClick={() => navigate('/buscar')}
          >
            <IconSearch />
            <span>Buscar restaurantes, pratos…</span>
          </button>
          <button
            type="button"
            className="home__filter"
            aria-label="Filtros"
            onClick={() => navigate('/buscar')}
          >
            <IconFilter />
          </button>
        </div>

        <button
          type="button"
          className="home__promo"
          aria-label={'Ver ofertas: ' + promo.headline + ' · ' + promo.sub}
          onClick={() => navigate('/ofertas')}
        >
          <span>
            <span className="home__promo-title">{promo.headline}</span>
            <span className="home__promo-sub">
              {promo.sub} · use {promo.code}
            </span>
          </span>
          <IconChevron size={20} />
        </button>

        <div className="section-head">
          <h2 className="section-head__title">Categorias</h2>
          <button type="button" className="link-btn" onClick={() => navigate('/buscar')}>
            Ver tudo
          </button>
        </div>
        <div className="home__categories scroll-x">
          {categoriesDef.map((c) => (
            <button
              key={c.name}
              type="button"
              className="home__category"
              aria-label={'Buscar ' + c.name}
              onClick={() => navigate('/buscar?q=' + encodeURIComponent(c.q))}
            >
              <span className="home__category-img">
                <img src={IMG[c.imgKey]} alt="" loading="lazy" />
              </span>
              <span className="home__category-name">{c.name}</span>
            </button>
          ))}
        </div>

        <div className="section-head">
          <h2 className="section-head__title">Restaurantes Populares</h2>
          <button type="button" className="link-btn" onClick={() => navigate('/buscar')}>
            Ver tudo
          </button>
        </div>

        {loading ? (
          <div className="stack home__block">
            <div className="sk home__sk" />
            <div className="sk home__sk" />
          </div>
        ) : (
          <div className="stack home__block">
            {top.map((r) => (
              <div key={r.id} className="card home__rest">
                <button
                  type="button"
                  className="thumb home__rest-thumb"
                  onClick={() => navigate('/restaurante/' + r.id)}
                  aria-label={'Abrir ' + r.name}
                >
                  <img src={IMG[r.imgKey]} alt="" loading="lazy" />
                </button>
                <div className="home__rest-info">
                  <div className="home__rest-top">
                    <button
                      type="button"
                      className="home__rest-name"
                      onClick={() => navigate('/restaurante/' + r.id)}
                    >
                      {r.name}
                    </button>
                    <button
                      type="button"
                      className="home__heart"
                      aria-label={
                        isFavorite(r.id)
                          ? 'Remover ' + r.name + ' dos favoritos'
                          : 'Salvar ' + r.name + ' nos favoritos'
                      }
                      aria-pressed={isFavorite(r.id)}
                      onClick={() => toggleFavorite(r.id)}
                    >
                      <IconHeart filled={isFavorite(r.id)} />
                    </button>
                  </div>
                  <p className="home__rest-tags">{r.tags}</p>
                  <p className="meta">
                    <span className="meta__star">★</span>
                    <span className="meta__value">{r.rating}</span>
                    <span className="meta__sep">|</span>
                    <span>{r.eta}</span>
                    <span className="meta__sep">|</span>
                    <span>{money(r.fee)}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="section-head">
          <h2 className="section-head__title">Pratos Populares</h2>
          <button type="button" className="link-btn" onClick={() => navigate('/buscar')}>
            Ver tudo
          </button>
        </div>
        <div className="home__dishes">
          {popular.map((d) => (
            <button
              key={d.id}
              type="button"
              className="home__dish"
              aria-label={'Abrir ' + d.name}
              onClick={() => navigate('/prato/' + d.id)}
            >
              <span className="home__dish-img">
                <img src={IMG[d.imgKey]} alt="" loading="lazy" />
              </span>
              <span className="home__dish-name">{d.name}</span>
              <span className="home__dish-foot">
                <span className="home__dish-price">{money(d.price)}</span>
                <span className="home__dish-rating">
                  <span className="meta__star">★</span> {d.rating}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
