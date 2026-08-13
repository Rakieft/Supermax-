import CartItem from '../../components/cart/CartItem.jsx'
import OrderSummary from '../../components/cart/OrderSummary.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import { useCart } from '../../context/CartContext.jsx'

export default function Cart() {
  const { items, subtotal, deliveryFee, total } = useCart()

  if (!items.length) {
    return (
      <section className="section py-12">
        <EmptyState title="Votre panier est vide" text="Ajoutez quelques produits SuperMax avant de passer la commande." actionLabel="Continuer mes achats" actionTo="/products" />
      </section>
    )
  }

  return (
    <section className="section py-10">
      <h1 className="text-4xl font-black text-brand-ink">Panier</h1>
      <p className="mt-2 text-gray-600">Modifiez vos quantites avant de commencer la commande.</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="rounded-lg border border-gray-200 bg-white px-5">
          {items.map((item) => <CartItem key={item.id} item={item} />)}
        </div>
        <OrderSummary subtotal={subtotal} deliveryFee={deliveryFee} total={total} ctaLabel="Passer la commande" ctaTo="/checkout" />
      </div>
    </section>
  )
}
