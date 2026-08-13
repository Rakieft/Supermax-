import { Link, useParams } from 'react-router-dom'
import EmptyState from '../../components/ui/EmptyState.jsx'
import { mockOrders } from '../../data/mockOrders.js'
import { formatCurrency } from '../../utils/format.js'

const allStatuses = ['En attente', 'Confirmee', 'En preparation', 'Prete', 'En livraison', 'Livree']

export default function OrderDetails() {
  const { id } = useParams()
  const order = mockOrders.find((item) => item.id === id)
  if (!order) {
    return <section className="section py-12"><EmptyState title="Commande introuvable" text="Cette commande n existe pas dans les donnees mockees." actionLabel="Voir mes commandes" actionTo="/orders" /></section>
  }
  const activeIndex = allStatuses.indexOf(order.status)
  return (
    <section className="section py-10">
      <Link to="/orders" className="text-sm font-bold text-brand-red">Retour aux commandes</Link>
      <div className="mt-6 rounded-lg border border-gray-200 bg-white p-6 shadow-soft">
        <div className="flex flex-col justify-between gap-4 md:flex-row">
          <div>
            <h1 className="text-3xl font-black text-brand-ink">#{order.id}</h1>
            <p className="mt-2 text-gray-600">{order.date}</p>
          </div>
          <div className="text-2xl font-black text-brand-red">{formatCurrency(order.total)}</div>
        </div>
        <div className="mt-8 grid gap-3 md:grid-cols-6">
          {allStatuses.map((status, index) => (
            <div key={status} className={`rounded-md border p-3 text-xs font-black ${index <= activeIndex ? 'border-brand-red bg-red-50 text-brand-red' : 'border-gray-200 text-gray-500'}`}>
              {status}
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-black text-brand-ink">Produits</h2>
            <div className="mt-3 grid gap-2 text-sm text-gray-700">
              {order.items.map((item) => <span key={item}>{item}</span>)}
            </div>
          </div>
          <div>
            <h2 className="font-black text-brand-ink">Livraison et paiement</h2>
            <p className="mt-3 text-sm text-gray-700">{order.address}</p>
            <p className="mt-2 text-sm text-gray-700">{order.payment}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
