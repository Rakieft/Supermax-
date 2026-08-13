import { Minus, Plus, Trash2 } from 'lucide-react'
import { useCart } from '../../context/CartContext.jsx'
import { formatCurrency } from '../../utils/format.js'

export default function CartItem({ item }) {
  const { removeItem, updateQuantity } = useCart()
  return (
    <div className="grid gap-4 border-b border-gray-200 py-5 sm:grid-cols-[96px_1fr_auto] sm:items-center">
      <img src={item.image} alt={item.name} className="h-24 w-24 rounded-md object-cover product-image" />
      <div>
        <p className="text-sm font-semibold uppercase text-gray-500">{item.category}</p>
        <h3 className="mt-1 font-bold text-brand-ink">{item.name}</h3>
        <p className="mt-2 text-sm text-gray-600">{formatCurrency(item.price)}</p>
      </div>
      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <div className="flex items-center rounded-md border border-gray-200">
          <button className="focus-ring p-2" aria-label="Diminuer la quantite" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
            <Minus size={16} />
          </button>
          <span className="w-10 text-center text-sm font-bold">{item.quantity}</span>
          <button className="focus-ring p-2" aria-label="Augmenter la quantite" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
            <Plus size={16} />
          </button>
        </div>
        <div className="w-28 text-right font-black text-brand-ink">{formatCurrency(item.price * item.quantity)}</div>
        <button className="focus-ring rounded-md p-2 text-gray-500 hover:bg-red-50 hover:text-brand-red" aria-label="Supprimer le produit" onClick={() => removeItem(item.id)}>
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  )
}
