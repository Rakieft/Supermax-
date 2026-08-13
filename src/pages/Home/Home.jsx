import { ArrowRight, BadgePercent, Clock, PackageCheck, Search, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductGrid from '../../components/product/ProductGrid.jsx'
import Button from '../../components/ui/Button.jsx'
import { categories, popularProducts, promotedProducts } from '../../data/mockProducts.js'

const categoryImages = {
  Epicerie: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
  Boissons: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80',
  'Produits frais': 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
  Hygiene: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=600&q=80',
  Entretien: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&w=600&q=80',
  'Produits laitiers': 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=600&q=80',
  Surgeles: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=600&q=80',
  Snacks: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=600&q=80',
}

export default function Home() {
  return (
    <>
      <section className="border-b border-gray-200 bg-gradient-to-br from-white via-white to-red-50">
        <div className="section grid min-h-[560px] items-center gap-10 py-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h1 className="max-w-xl text-5xl font-black leading-tight text-brand-ink md:text-6xl">
              Vos courses, simplement.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-gray-650">
              Decouvrez les produits SuperMax et faites vos achats facilement en ligne.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/products" className="px-6 py-3">
                Commencer mes achats
                <ArrowRight size={18} />
              </Button>
              <Button to="/products?promo=true" variant="secondary" className="px-6 py-3">
                Voir les promotions
              </Button>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {['Large choix', 'Prix competitifs', 'Livraison pratique'].map((item) => (
                <div key={item} className="rounded-md border border-gray-200 bg-white px-4 py-3 text-sm font-bold text-brand-ink">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=1400&q=85"
              alt="Rayons de supermarche avec produits frais"
              className="h-[360px] w-full rounded-lg object-cover shadow-soft md:h-[500px]"
            />
            <div className="absolute bottom-5 left-5 right-5 rounded-md bg-white/95 p-4 shadow-soft backdrop-blur">
              <div className="flex items-center gap-3">
                <Search className="text-brand-red" size={22} />
                <div>
                  <p className="text-sm font-black text-brand-ink">Recherche rapide</p>
                  <p className="text-sm text-gray-600">Epicerie, boissons, produits frais et essentiels du quotidien.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section py-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black text-brand-ink">Categories</h2>
            <p className="mt-2 text-gray-600">Parcourez les rayons les plus demandes.</p>
          </div>
          <Link to="/products" className="hidden text-sm font-bold text-brand-red sm:block">Voir tout</Link>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link key={category} to={`/products?category=${encodeURIComponent(category)}`} className="group overflow-hidden rounded-lg border border-gray-200 bg-white">
              <img src={categoryImages[category]} alt={category} className="h-32 w-full object-cover transition group-hover:scale-105" />
              <div className="p-4 font-bold text-brand-ink">{category}</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-14">
        <div className="section">
          <h2 className="text-3xl font-black text-brand-ink">Promotions</h2>
          <p className="mt-2 text-gray-600">Des prix avantageux sur les produits essentiels.</p>
          <div className="mt-7">
            <ProductGrid products={promotedProducts.slice(0, 4)} />
          </div>
        </div>
      </section>

      <section className="section py-14">
        <h2 className="text-3xl font-black text-brand-ink">Produits populaires</h2>
        <p className="mt-2 text-gray-600">Une selection pratique pour remplir votre panier rapidement.</p>
        <div className="mt-7">
          <ProductGrid products={popularProducts.slice(0, 8)} />
        </div>
      </section>

      <section className="section py-14">
        <div className="grid gap-4 md:grid-cols-4">
          <div className="rounded-lg border border-gray-200 bg-white p-5">
            <PackageCheck className="text-brand-red" size={24} />
            <h3 className="mt-4 font-black text-brand-ink">Large choix</h3>
            <p className="mt-2 text-sm leading-6 text-gray-600">Des rayons organises pour les besoins du quotidien.</p>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-5">
            <BadgePercent className="text-brand-red" size={24} />
            <h3 className="mt-4 font-black text-brand-ink">Prix competitifs</h3>
            <p className="mt-2 text-sm leading-6 text-gray-600">Des promotions claires et faciles a comparer.</p>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-5">
            <Clock className="text-brand-red" size={24} />
            <h3 className="mt-4 font-black text-brand-ink">Commande simple</h3>
            <p className="mt-2 text-sm leading-6 text-gray-600">Un parcours rapide du produit a la confirmation.</p>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-5">
            <Truck className="text-brand-red" size={24} />
            <h3 className="mt-4 font-black text-brand-ink">Livraison pratique</h3>
            <p className="mt-2 text-sm leading-6 text-gray-600">Une structure prete pour les options de livraison futures.</p>
          </div>
        </div>
      </section>
    </>
  )
}
