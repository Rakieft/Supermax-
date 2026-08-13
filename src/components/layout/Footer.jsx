import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-gray-200 bg-gray-50">
      <div className="section grid gap-10 py-12 md:grid-cols-4">
        <div>
          <div className="text-2xl font-black text-brand-ink">SUPERMAX</div>
          <p className="mt-3 text-sm leading-6 text-gray-600">
            Une experience e-commerce moderne pour faire vos courses en Haiti avec simplicite.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold text-brand-ink">Navigation</h3>
          <div className="mt-4 grid gap-2 text-sm text-gray-600">
            <Link to="/">Accueil</Link>
            <Link to="/products">Produits</Link>
            <Link to="/orders">Mes commandes</Link>
            <Link to="/profile">Profil</Link>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold text-brand-ink">Contact</h3>
          <div className="mt-4 grid gap-3 text-sm text-gray-600">
            <span className="flex items-center gap-2"><Phone size={16} /> +509 0000-0000</span>
            <span className="flex items-center gap-2"><Mail size={16} /> contact@supermax.ht</span>
            <span className="flex items-center gap-2"><MapPin size={16} /> Port-au-Prince, Haiti</span>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold text-brand-ink">Informations</h3>
          <div className="mt-4 flex gap-3 text-brand-red">
            <Facebook aria-label="Facebook" />
            <Instagram aria-label="Instagram" />
          </div>
          <p className="mt-6 text-xs text-gray-500">© 2026 SUPERMAX. Tous droits reserves.</p>
        </div>
      </div>
    </footer>
  )
}
