import { Download, ShoppingBag } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import Button from '../../components/ui/Button.jsx'
import { formatCurrency } from '../../utils/format.js'

const fallback = {
  payment: 'Paiement a la livraison',
  customer: { address: 'Delmas 33', commune: 'Port-au-Prince', zone: 'Ouest' },
  items: [{ id: 1, name: 'Riz long grain 10 lb', quantity: 1, price: 1250 }],
  total: 1600,
}

export default function OrderConfirmation() {
  const { state } = useLocation()
  const order = state || fallback
  return (
    <section className="section py-12">
      <div className="mx-auto max-w-3xl rounded-lg border border-gray-200 bg-white p-6 text-center shadow-soft">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-700">
          <ShoppingBag size={28} />
        </div>
        <h1 className="mt-5 text-4xl font-black text-brand-ink">Commande confirmee !</h1>
        <p className="mt-3 text-gray-600">Merci pour votre commande chez SuperMax.</p>
        <div className="mt-8 grid gap-4 rounded-lg bg-gray-50 p-5 text-left sm:grid-cols-2">
          <div><p className="text-xs font-bold uppercase text-gray-500">Numero</p><p className="mt-1 font-black">SM-2026-000001</p></div>
          <div><p className="text-xs font-bold uppercase text-gray-500">Statut</p><p className="mt-1 font-black text-green-700">Commande recue</p></div>
          <div><p className="text-xs font-bold uppercase text-gray-500">Adresse</p><p className="mt-1 font-bold">{order.customer.address}, {order.customer.commune}</p></div>
          <div><p className="text-xs font-bold uppercase text-gray-500">Paiement</p><p className="mt-1 font-bold">{order.payment}</p></div>
        </div>
        <div className="mt-6 rounded-lg border border-gray-200 p-5 text-left">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between border-b border-gray-100 py-3 last:border-0">
              <span>{item.quantity} x {item.name}</span>
              <span className="font-bold">{formatCurrency(item.price * item.quantity)}</span>
            </div>
          ))}
          <div className="mt-4 flex justify-between text-lg font-black">
            <span>Total</span>
            <span>{formatCurrency(order.total)}</span>
          </div>
        </div>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button to="/orders">Voir ma commande</Button>
          <Button variant="secondary" onClick={() => window.print()}><Download size={18} /> Telecharger ma fiche</Button>
          <Button to="/products" variant="dark">Continuer mes achats</Button>
        </div>
      </div>
    </section>
  )
}
