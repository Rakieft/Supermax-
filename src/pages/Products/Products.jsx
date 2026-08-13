import { SlidersHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductGrid from '../../components/product/ProductGrid.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import LoadingState from '../../components/ui/LoadingState.jsx'
import { categories, products } from '../../data/mockProducts.js'

export default function Products() {
  const [params] = useSearchParams()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(params.get('category') || 'Tous')
  const [promoOnly, setPromoOnly] = useState(params.get('promo') === 'true')
  const [sort, setSort] = useState('popular')
  const [loading] = useState(false)

  const filtered = useMemo(() => {
    let result = products.filter((product) => {
      const matchesQuery = product.name.toLowerCase().includes(query.toLowerCase())
      const matchesCategory = category === 'Tous' || product.category === category
      const matchesPromo = !promoOnly || product.discount > 0
      return matchesQuery && matchesCategory && matchesPromo
    })
    if (sort === 'price-asc') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') result = [...result].sort((a, b) => b.price - a.price)
    return result
  }, [category, promoOnly, query, sort])

  return (
    <section className="section py-10">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-4xl font-black text-brand-ink">Tous les produits</h1>
          <p className="mt-2 text-gray-600">{filtered.length} produits disponibles</p>
        </div>
        <div className="flex gap-3">
          <input className="focus-ring w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm md:w-72" placeholder="Rechercher dans le catalogue" value={query} onChange={(event) => setQuery(event.target.value)} />
          <select className="focus-ring rounded-md border border-gray-200 px-3 py-2.5 text-sm" value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Trier">
            <option value="popular">Tri populaire</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix decroissant</option>
          </select>
        </div>
      </div>
      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit rounded-lg border border-gray-200 bg-white p-5">
          <div className="flex items-center gap-2 font-black text-brand-ink"><SlidersHorizontal size={18} /> Filtres</div>
          <div className="mt-5">
            <p className="text-sm font-bold text-brand-ink">Categories</p>
            <div className="mt-3 grid gap-2">
              {['Tous', ...categories].map((item) => (
                <button key={item} className={`focus-ring rounded-md px-3 py-2 text-left text-sm font-semibold ${category === item ? 'bg-red-50 text-brand-red' : 'text-gray-600 hover:bg-gray-100'}`} onClick={() => setCategory(item)}>
                  {item}
                </button>
              ))}
            </div>
          </div>
          <label className="mt-6 flex items-center gap-3 text-sm font-semibold text-gray-700">
            <input type="checkbox" checked={promoOnly} onChange={(event) => setPromoOnly(event.target.checked)} />
            Promotions uniquement
          </label>
          <div className="mt-6">
            <p className="text-sm font-bold text-brand-ink">Prix</p>
            <p className="mt-2 text-sm text-gray-600">HTG 100 - HTG 1 500</p>
          </div>
          <div className="mt-6">
            <p className="text-sm font-bold text-brand-ink">Disponibilite</p>
            <p className="mt-2 text-sm text-gray-600">Produits en stock</p>
          </div>
        </aside>
        <div>
          {loading ? <LoadingState /> : null}
          {!loading && filtered.length ? <ProductGrid products={filtered} /> : null}
          {!loading && !filtered.length ? <EmptyState title="Aucun produit trouve" text="Essayez un autre mot-cle ou retirez certains filtres." actionLabel="Voir tous les produits" actionTo="/products" /> : null}
          <div className="mt-8 flex justify-center">
            <button className="focus-ring rounded-md border border-gray-200 px-5 py-2.5 text-sm font-bold text-brand-ink hover:bg-gray-100">Charger plus</button>
          </div>
        </div>
      </div>
    </section>
  )
}
