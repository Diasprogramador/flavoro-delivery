import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { PhoneFrame, StatusBar } from './components/PhoneFrame/PhoneFrame'
import { BottomNav } from './components/BottomNav/BottomNav'
import { RemoveDialog } from './components/RemoveDialog/RemoveDialog'
import { Toast } from './components/Toast/Toast'
import { Home } from './screens/Home/Home'
import { Restaurant } from './screens/Restaurant/Restaurant'
import { Dish } from './screens/Dish/Dish'
import { Cart } from './screens/Cart/Cart'
import { Payment } from './screens/Payment/Payment'
import { Confirmed } from './screens/Confirmed/Confirmed'
import { Track } from './screens/Track/Track'
import { Search } from './screens/Search/Search'
import { Offers } from './screens/Offers/Offers'
import { Saved } from './screens/Saved/Saved'
import { Orders } from './screens/Orders/Orders'
import { Profile } from './screens/Profile/Profile'

const titles: Record<string, string> = {
  '/': 'Flavoro · Delivery de comida',
  '/buscar': 'Buscar · Flavoro',
  '/carrinho': 'Meu pedido · Flavoro',
  '/pagamento': 'Pagamento · Flavoro',
  '/pedido-confirmado': 'Pedido confirmado · Flavoro',
  '/acompanhar': 'Acompanhar pedido · Flavoro',
  '/ofertas': 'Ofertas · Flavoro',
  '/favoritos': 'Favoritos · Flavoro',
  '/pedidos': 'Pedidos · Flavoro',
  '/perfil': 'Perfil · Flavoro',
}

export default function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = titles[pathname] ?? 'Flavoro · Delivery de comida'
  }, [pathname])

  return (
    <PhoneFrame>
      <StatusBar />
      <Toast />
      <main className="frame__body">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/restaurante/:id" element={<Restaurant />} />
          <Route path="/prato/:id" element={<Dish />} />
          <Route path="/carrinho" element={<Cart />} />
          <Route path="/pagamento" element={<Payment />} />
          <Route path="/pedido-confirmado" element={<Confirmed />} />
          <Route path="/acompanhar" element={<Track />} />
          <Route path="/buscar" element={<Search />} />
          <Route path="/ofertas" element={<Offers />} />
          <Route path="/favoritos" element={<Saved />} />
          <Route path="/pedidos" element={<Orders />} />
          <Route path="/perfil" element={<Profile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <BottomNav />
      <RemoveDialog />
    </PhoneFrame>
  )
}
