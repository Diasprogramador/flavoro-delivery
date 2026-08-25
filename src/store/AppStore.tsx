import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import type { ReactNode } from 'react'
import {
  DELIVERY_FEE,
  dishes,
  extrasDef,
  getDish,
  getRestaurant,
  restaurants,
} from '../data/catalog'
import type { Coupon, Dish, Extra, ImgKey } from '../data/catalog'
import { evaluateCoupon } from '../lib/coupon'

export type ToastTone = 'ok' | 'error'

export interface CartItem {
  uid: number
  did: string
  name: string
  price: number
  qty: number
  imgKey: ImgKey
  extras: Extra[]
}

export interface Totals {
  sub: number
  /** Taxa de entrega antes do cupom — mostrada riscada quando o frete sai grátis. */
  feeBase: number
  /** Taxa cobrada de fato. */
  fee: number
  disc: number
  total: number
  /** true quando a entrega saiu de graça (por cupom ou pelo mínimo do restaurante). */
  freeShipping: boolean
}

interface AppState {
  cart: CartItem[]
  favorites: string[]
  /** Skeleton da home, exibido no primeiro carregamento. */
  loading: boolean
  toast: string
  /** Aparência do aviso: confirmação ou recusa. */
  toastTone: ToastTone
  /** Há um pedido em andamento (aparece em Pedidos e no badge da nav). */
  hasOrder: boolean
  /** Restaurante do pedido em andamento, usado em Pedidos e Acompanhar. */
  orderRestaurant: string
  payMethod: string
  paying: boolean
  /** uid do item que aguarda confirmação de remoção. */
  removeUid: number | null
  /** Cupom aplicado ao carrinho, ou null. */
  coupon: Coupon | null
  /** Motivo da última recusa de cupom, para exibir abaixo do campo. */
  couponError: string
}

interface AppActions {
  totals: Totals
  cartCount: number
  isFavorite: (id: string) => boolean
  toggleFavorite: (id: string) => void
  addToCart: (dish: Dish, extras?: Extra[], qty?: number) => void
  incItem: (uid: number) => void
  decItem: (uid: number) => void
  removeTargetName: string
  cancelRemove: () => void
  confirmRemove: () => void
  setPayMethod: (key: string) => void
  placeOrder: (onDone: () => void) => void
  reorder: (dishIds: string[], onDone: () => void) => void
  showToast: (msg: string, tone?: ToastTone) => void
  /** Valida e aplica um cupom. Devolve true quando entrou. */
  applyCoupon: (code: string) => boolean
  clearCoupon: () => void
}

type AppContextValue = AppState & AppActions

const AppContext = createContext<AppContextValue | null>(null)

// v2: o catálogo mudou de ids ('d1' virou 'r1-1'), carrinhos antigos não servem.
const CART_KEY = 'flavoro:cart:v2'
const FAV_KEY = 'flavoro:favorites:v2'
const ORDER_KEY = 'flavoro:order:v2'
const COUPON_KEY = 'flavoro:coupon:v2'

const defaultCart: CartItem[] = [
  {
    uid: 1,
    did: 'r10-1',
    name: 'Spaghetti Carbonara',
    price: 46.9,
    qty: 1,
    imgKey: 'spaghetti',
    extras: [],
  },
  {
    uid: 2,
    did: 'r10-11',
    name: 'Bruschetta 4 fatias',
    price: 26.9,
    qty: 1,
    imgKey: 'garlic',
    extras: [],
  },
  {
    uid: 3,
    did: 'r10-15',
    name: 'Água com Gás',
    price: 8.9,
    qty: 1,
    imgKey: 'drink',
    extras: [],
  },
]

const defaultFavorites = ['r1', 'r7', 'r10', 'r13']

function load<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function save(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* modo privado / storage cheio: seguimos sem persistir */
  }
}

const extrasSignature = (extras: Extra[]) =>
  extras
    .map((e) => e.key)
    .sort()
    .join(',')

export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => load(CART_KEY, defaultCart))
  const [favorites, setFavorites] = useState<string[]>(() =>
    load(FAV_KEY, defaultFavorites),
  )
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState('')
  const [toastTone, setToastTone] = useState<ToastTone>('ok')
  const [order, setOrder] = useState(() =>
    load(ORDER_KEY, { active: false, restaurant: 'The Pasta Bowl' }),
  )
  const hasOrder = order.active
  const orderRestaurant = order.restaurant
  const [payMethod, setPayMethod] = useState('pix')
  const [paying, setPaying] = useState(false)
  const [removeUid, setRemoveUid] = useState<number | null>(null)
  const [couponCode, setCouponCode] = useState(() => load(COUPON_KEY, ''))
  /** Erro da última tentativa manual; o cupom já guardado tem erro próprio, derivado. */
  const [applyError, setApplyError] = useState('')

  const nextUid = useRef(
    cart.reduce((max, item) => Math.max(max, item.uid), 0) + 1,
  )
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const payTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    return () => {
      clearTimeout(toastTimer.current)
      clearTimeout(payTimer.current)
    }
  }, [])

  useEffect(() => save(CART_KEY, cart), [cart])
  useEffect(() => save(FAV_KEY, favorites), [favorites])
  useEffect(() => save(ORDER_KEY, order), [order])
  useEffect(() => save(COUPON_KEY, couponCode), [couponCode])

  const showToast = useCallback((msg: string, tone: ToastTone = 'ok') => {
    clearTimeout(toastTimer.current)
    setToast(msg)
    setToastTone(tone)
    toastTimer.current = setTimeout(() => setToast(''), 1900)
  }, [])

  const isFavorite = useCallback(
    (id: string) => favorites.includes(id),
    [favorites],
  )

  const toggleFavorite = useCallback(
    (id: string) => {
      setFavorites((prev) => {
        const on = prev.includes(id)
        showToast(on ? 'Removido dos favoritos' : 'Salvo nos favoritos')
        return on ? prev.filter((f) => f !== id) : prev.concat([id])
      })
    },
    [showToast],
  )

  const addToCart = useCallback(
    (dish: Dish, extras: Extra[] = [], qty = 1) => {
      const sig = extrasSignature(extras)
      setCart((prev) => {
        const idx = prev.findIndex(
          (c) => c.did === dish.id && extrasSignature(c.extras) === sig,
        )
        if (idx > -1) {
          const copy = prev.slice()
          copy[idx] = { ...copy[idx], qty: copy[idx].qty + qty }
          return copy
        }
        return prev.concat([
          {
            uid: nextUid.current++,
            did: dish.id,
            name: dish.name,
            price: dish.price,
            qty,
            imgKey: dish.imgKey,
            extras,
          },
        ])
      })
      showToast(dish.name + ' adicionado ao carrinho')
    },
    [showToast],
  )

  const incItem = useCallback((uid: number) => {
    setCart((prev) =>
      prev.map((c) => (c.uid === uid ? { ...c, qty: c.qty + 1 } : c)),
    )
  }, [])

  const decItem = useCallback(
    (uid: number) => {
      const item = cart.find((c) => c.uid === uid)
      if (!item) return
      if (item.qty > 1) {
        setCart((prev) =>
          prev.map((c) => (c.uid === uid ? { ...c, qty: c.qty - 1 } : c)),
        )
      } else {
        setRemoveUid(uid)
      }
    },
    [cart],
  )

  const cancelRemove = useCallback(() => setRemoveUid(null), [])

  const confirmRemove = useCallback(() => {
    setCart((prev) => prev.filter((c) => c.uid !== removeUid))
    setRemoveUid(null)
  }, [removeUid])

  const subtotal = useMemo(
    () =>
      cart.reduce(
        (acc, item) =>
          acc +
          item.qty * (item.price + item.extras.reduce((x, e) => x + e.price, 0)),
        0,
      ),
    [cart],
  )

  /**
   * Taxa de entrega antes do cupom: vem do restaurante do primeiro item e some
   * quando o subtotal passa do mínimo de entrega grátis daquele restaurante.
   */
  const feeBase = useMemo(() => {
    if (!cart.length) return 0
    const rest = getRestaurant(getDish(cart[0].did)?.rid ?? '')
    if (!rest) return DELIVERY_FEE
    return subtotal >= rest.freeFrom ? 0 : rest.fee
  }, [cart, subtotal])

  const couponEval = useMemo(
    () => (couponCode ? evaluateCoupon(couponCode, cart, feeBase) : null),
    [couponCode, cart, feeBase],
  )

  // O cupom guardado é reavaliado a cada mudança do carrinho: se deixou de
  // valer (item removido, quantidade menor), ele para de descontar e a razão
  // aparece no campo — voltando a valer sozinho quando o carrinho crescer.
  const couponError =
    couponEval && !couponEval.ok ? couponEval.message : applyError

  const applyCoupon = useCallback(
    (code: string) => {
      const clean = code.trim().toUpperCase()
      if (!clean) {
        setApplyError('Digite um código de cupom.')
        return false
      }
      const result = evaluateCoupon(clean, cart, feeBase)
      if (!result.ok) {
        setApplyError(result.message)
        showToast(result.message, 'error')
        return false
      }
      setCouponCode(clean)
      setApplyError('')
      showToast(`Cupom ${clean} aplicado`)
      return true
    },
    [cart, feeBase, showToast],
  )

  const clearCoupon = useCallback(() => {
    setCouponCode('')
    setApplyError('')
  }, [])

  const placeOrder = useCallback(
    (onDone: () => void) => {
      if (paying) return
      setPaying(true)
      // O restaurante do pedido vem do primeiro item, antes do carrinho ser limpo.
      const firstDish = dishes.find((d) => d.id === cart[0]?.did)
      const name = restaurants.find((r) => r.id === firstDish?.rid)?.name
      payTimer.current = setTimeout(() => {
        setPaying(false)
        setOrder((prev) => ({ active: true, restaurant: name ?? prev.restaurant }))
        setCart([])
        setCouponCode('')
        setApplyError('')
        onDone()
      }, 1500)
    },
    [paying, cart],
  )

  const reorder = useCallback(
    (dishIds: string[], onDone: () => void) => {
      const items = dishIds
        .map((id) => dishes.find((d) => d.id === id))
        .filter((d): d is Dish => Boolean(d))
        .map((d) => ({
          uid: nextUid.current++,
          did: d.id,
          name: d.name,
          price: d.price,
          qty: 1,
          imgKey: d.imgKey,
          extras: [] as Extra[],
        }))
      setCart(items)
      showToast('Itens adicionados ao carrinho')
      onDone()
    },
    [showToast],
  )

  const totals = useMemo<Totals>(() => {
    if (!cart.length) {
      return { sub: 0, feeBase: 0, fee: 0, disc: 0, total: 0, freeShipping: false }
    }
    const applied = couponEval?.ok ? couponEval : null
    const fee = applied ? applied.fee : feeBase
    const disc = applied ? applied.disc : 0
    return {
      sub: subtotal,
      feeBase,
      fee,
      disc,
      total: Math.max(0, subtotal + fee - disc),
      freeShipping: fee === 0,
    }
  }, [cart, subtotal, feeBase, couponEval])

  const coupon = couponEval?.ok ? couponEval.coupon : null

  const cartCount = useMemo(
    () => cart.reduce((acc, i) => acc + i.qty, 0),
    [cart],
  )

  const removeTargetName = useMemo(
    () => cart.find((c) => c.uid === removeUid)?.name ?? '',
    [cart, removeUid],
  )

  const value: AppContextValue = {
    cart,
    favorites,
    loading,
    toast,
    toastTone,
    hasOrder,
    orderRestaurant,
    payMethod,
    paying,
    removeUid,
    coupon,
    couponError,
    totals,
    cartCount,
    isFavorite,
    toggleFavorite,
    addToCart,
    incItem,
    decItem,
    removeTargetName,
    cancelRemove,
    confirmRemove,
    setPayMethod,
    placeOrder,
    reorder,
    showToast,
    applyCoupon,
    clearCoupon,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp precisa estar dentro de <AppProvider>')
  return ctx
}

/** Adicionais disponíveis, exportado para as telas de prato. */
export { extrasDef, restaurants }
