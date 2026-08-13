import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { mockOrders } from '../../data/mockOrders.js'
import { formatCurrency } from '../../utils/format.js'

const statusStyles = {
  'En attente': 'bg-yellow-50 text-yellow-800',
  Confirmee: 'bg-blue-50 text-blue-800',
  'En preparation': 'bg-orange-50 text-orange-800',
  Prete: 'bg-purple-50 text-purple-800',
  'En livraison': 'bg-cyan-50 text-cyan-800',
  Livree: 'bg-green-50 text-green-800',
}

export default function Orders() {
  return (
    <section className="section py-10">
      <h1 className="text-4xl font-black text-brand-ink">Mes commandes</h1>
      <p className="mt-2 text-gray-600">Suivez vos commandes SuperMax et leurs statuts.</p>
      <div className="mt-8 overflow-hidden rounded-lg border border-gray-200 bg-white">
        {mockOrders.map((order) => (
          <Link key={order.id} to={`/orders/${order.id}`} className="grid gap-3 border-b border-gray-200 p-5 transition last:border-0 hover:bg-gray-50 md:grid-cols-[1fr_160px_160px_40px] md:items-center">
            <div>
              <h2 className="font-black text-brand-ink">#{order.id}</h2>
              <p className="mt-1 text-sm text-gray-600">{order.date}</p>
            </div>
            <div className="font-black text-brand-ink">{formatCurrency(order.total)}</div>
            <span className={`w-fit rounded-md px-3 py-1 text-xs font-black ${statusStyles[order.status] || 'bg-gray-100 text-gray-700'}`}>{order.status}</span>
            <ChevronRight size={20} className="hidden text-gray-400 md:block" />
          </Link>
        ))}
      </div>
    </section>
  )
}
