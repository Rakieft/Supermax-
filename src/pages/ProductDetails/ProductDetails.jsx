import { Heart, Minus, Plus, ShoppingCart } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductGrid from '../../components/product/ProductGrid.jsx'
import Button from '../../components/ui/Button.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import { useCart } from '../../context/CartContext.jsx'
import { getProductById, products } from '../../data/mockProducts.js'
import { formatCurrency } from '../../utils/format.js'

export default function ProductDetails() {
  const { id } = useParams()
  const product = getProductById(id)
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()

  const similar = useMemo(
    () => products.filter((item) => item.category === product?.category && item.id !== product.id).slice(0, 4),
    [product],
  )

  if (!product) {
    return <section className="section py-12"><EmptyState title="Produit introuvable" text="Ce produit n existe pas dans le catalogue actuel." actionLabel="Retour au catalogue" actionTo="/products" /></section>
  }

  return (
    <section className="section py-10">
      <Link to="/products" className="text-sm font-bold text-brand-red">Retour aux produits</Link>
      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <img src={product.image} alt={product.name} className="h-[420px] w-full rounded-lg object-cover product-image" />
          <div className="mt-4 grid grid-cols-4 gap-3">
            {[product.image, product.image, product.image, product.image].map((image, index) => (
              <img key={index} src={image} alt="" className="h-24 rounded-md border border-gray-200 object-cover" />
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-bold uppercase text-brand-red">{product.category}</p>
          <h1 className="mt-3 text-4xl font-black leading-tight text-brand-ink">{product.name}</h1>
          <div className="mt-5 flex items-center gap-3">
            <span className="text-3xl font-black text-brand-red">{formatCurrency(product.price)}</span>
            {product.oldPrice ? <span className="text-lg text-gray-400 line-through">{formatCurrency(product.oldPrice)}</span> : null}
            {product.discount ? <span className="rounded-md bg-brand-gold px-2 py-1 text-sm font-black text-brand-ink">-{product.discount}%</span> : null}
          </div>
          <p className="mt-4 text-sm font-semibold text-green-700">{product.stock} unites disponibles</p>
          <p className="mt-6 leading-8 text-gray-650">{product.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-md border border-gray-200">
              <button className="focus-ring p-3" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Diminuer">
                <Minus size={18} />
              </button>
              <span className="w-12 text-center font-black">{quantity}</span>
              <button className="focus-ring p-3" onClick={() => setQuantity((value) => value + 1)} aria-label="Augmenter">
                <Plus size={18} />
              </button>
            </div>
            <Button onClick={() => addItem(product, quantity)} className="px-6 py-3">
              <ShoppingCart size={18} />
              Ajouter au panier
            </Button>
            <Button variant="secondary" aria-label="Ajouter aux favoris">
              <Heart size={18} />
            </Button>
          </div>
        </div>
      </div>
      {similar.length ? (
        <div className="mt-16">
          <h2 className="text-2xl font-black text-brand-ink">Vous pourriez aussi aimer</h2>
          <div className="mt-6"><ProductGrid products={similar} /></div>
        </div>
      ) : null}
    </section>
  )
}
