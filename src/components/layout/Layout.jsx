import { CheckCircle2 } from 'lucide-react'
import { Outlet } from 'react-router-dom'
import { useCart } from '../../context/CartContext.jsx'
import Footer from './Footer.jsx'
import Header from './Header.jsx'

export default function Layout() {
  const { toast } = useCart()
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      {toast ? (
        <div className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-md bg-brand-ink px-4 py-3 text-sm font-semibold text-white shadow-soft">
          <CheckCircle2 size={18} className="text-brand-gold" />
          {toast}
        </div>
      ) : null}
    </div>
  )
}
