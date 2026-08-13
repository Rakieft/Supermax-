import { Menu, Search, ShoppingCart, UserRound, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../../context/CartContext.jsx'

const navItems = [
  { label: 'Accueil', to: '/' },
  { label: 'Produits', to: '/products' },
  { label: 'Categories', to: '/products' },
  { label: 'Promotions', to: '/products?promo=true' },
]

function Logo() {
  return (
    <Link to="/" className="focus-ring flex items-center gap-2 rounded-md" aria-label="SuperMax accueil">
      <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-red text-sm font-black text-white">
        SM
      </span>
      <span className="text-xl font-black tracking-normal text-brand-ink">SUPERMAX</span>
    </Link>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const { itemCount } = useCart()

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="section flex h-20 items-center gap-4">
        <button
          type="button"
          className="focus-ring rounded-md p-2 lg:hidden"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <Logo />
        <nav className="ml-4 hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `focus-ring rounded-md px-3 py-2 text-sm font-semibold transition ${
                  isActive ? 'text-brand-red' : 'text-gray-700 hover:bg-gray-100'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <form className="ml-auto hidden min-w-72 max-w-md flex-1 items-center rounded-md border border-gray-200 bg-gray-50 px-3 lg:flex">
          <Search size={18} className="text-gray-400" aria-hidden="true" />
          <input
            className="focus-ring w-full bg-transparent px-3 py-2.5 text-sm outline-none"
            placeholder="Rechercher un produit"
            aria-label="Rechercher un produit"
          />
        </form>
        <Link
          to="/cart"
          className="focus-ring relative rounded-md border border-gray-200 p-2.5 transition hover:bg-gray-100"
          aria-label="Voir le panier"
        >
          <ShoppingCart size={21} />
          {itemCount > 0 ? (
            <span className="absolute -right-2 -top-2 min-w-5 rounded-full bg-brand-gold px-1.5 text-center text-xs font-bold text-brand-ink">
              {itemCount}
            </span>
          ) : null}
        </Link>
        <Link
          to="/login"
          className="focus-ring hidden rounded-md border border-gray-200 p-2.5 transition hover:bg-gray-100 sm:inline-flex"
          aria-label="Connexion"
        >
          <UserRound size={21} />
        </Link>
      </div>
      <div className="section pb-3 lg:hidden">
        <form className="flex items-center rounded-md border border-gray-200 bg-gray-50 px-3">
          <Search size={18} className="text-gray-400" aria-hidden="true" />
          <input className="w-full bg-transparent px-3 py-2.5 text-sm outline-none" placeholder="Rechercher" aria-label="Rechercher" />
        </form>
      </div>
      {open ? (
        <nav className="border-t border-gray-200 bg-white px-4 py-3 lg:hidden">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="block rounded-md px-3 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-100"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link to="/profile" className="block rounded-md px-3 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-100" onClick={() => setOpen(false)}>
            Mon profil
          </Link>
        </nav>
      ) : null}
    </header>
  )
}
