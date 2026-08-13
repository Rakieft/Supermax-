import { Heart, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext.jsx'
import { formatCurrency } from '../../utils/format.js'
import Button from '../ui/Button.jsx'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  return (
    <article className="group rounded-lg border border-gray-200 bg-white p-3 transition hover:-translate-y-0.5 hover:shadow-soft">
      <Link to={`/products/${product.id}`} className="block overflow-hidden rounded-md product-image">
        <img src={product.image} alt={product.name} className="h-44 w-full object-cover transition duration-300 group-hover:scale-105" loading="lazy" />
      </Link>
      <div className="mt-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase text-gray-500">{product.category}</span>
          <button className="focus-ring rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-brand-red" aria-label="Ajouter aux favoris">
            <Heart size={17} />
          </button>
        </div>
        <Link to={`/products/${product.id}`} className="mt-2 line-clamp-2 min-h-11 text-base font-bold text-brand-ink hover:text-brand-red">
          {product.name}
        </Link>
        <div className="mt-3 flex items-end gap-2">
          <span className="text-lg font-black text-brand-red">{formatCurrency(product.price)}</span>
          {product.oldPrice ? <span className="text-sm text-gray-400 line-through">{formatCurrency(product.oldPrice)}</span> : null}
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
          <span>{product.stock > 0 ? `${product.stock} en stock` : 'Indisponible'}</span>
          {product.discount ? <span className="font-bold text-brand-deep">-{product.discount}%</span> : null}
        </div>
        <Button className="mt-4 w-full" onClick={() => addItem(product)} disabled={product.stock <= 0}>
          <Plus size={17} />
          Ajouter au panier
        </Button>
      </div>
    </article>
  )
}
