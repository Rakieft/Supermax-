import { CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import OrderSummary from '../../components/cart/OrderSummary.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import { useCart } from '../../context/CartContext.jsx'
import { formatCurrency } from '../../utils/format.js'

const fields = [
  ['firstName', 'Prenom'],
  ['lastName', 'Nom'],
  ['phone', 'Telephone'],
  ['email', 'Email'],
  ['address', 'Adresse'],
  ['commune', 'Commune'],
  ['zone', 'Zone'],
]

const payments = ['Paiement a la livraison', 'MonCash', 'NatCash', 'Carte bancaire']

export default function Checkout() {
  const navigate = useNavigate()
  const cart = useCart()
  const [payment, setPayment] = useState(payments[0])
  const [form, setForm] = useState({})
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  if (!cart.items.length) {
    return <section className="section py-12"><EmptyState title="Aucun produit a commander" text="Votre panier est vide pour le moment." actionLabel="Retour au catalogue" actionTo="/products" /></section>
  }

  const submit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    fields.forEach(([name, label]) => {
      if (!form[name]) nextErrors[name] = `${label} requis`
    })
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    setSubmitting(true)
    window.setTimeout(() => {
      cart.clearCart()
      navigate('/order-confirmation', {
        state: {
          payment,
          customer: form,
          items: cart.items,
          subtotal: cart.subtotal,
          deliveryFee: cart.deliveryFee,
          total: cart.total,
        },
      })
    }, 700)
  }

  return (
    <section className="section py-10">
      <h1 className="text-4xl font-black text-brand-ink">Checkout</h1>
      <div className="mt-6 grid gap-3 md:grid-cols-4">
        {['Informations client', 'Adresse de livraison', 'Mode de paiement', 'Confirmation'].map((step, index) => (
          <div key={step} className="rounded-md border border-gray-200 bg-white p-3 text-sm font-bold text-brand-ink">
            <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-red text-xs text-white">{index + 1}</span>
            {step}
          </div>
        ))}
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <form onSubmit={submit} className="rounded-lg border border-gray-200 bg-white p-5">
          <div className="grid gap-5 md:grid-cols-2">
            {fields.map(([name, label]) => (
              <label key={name} className="text-sm font-bold text-brand-ink">
                {label}
                <input
                  className="focus-ring mt-2 w-full rounded-md border border-gray-200 px-4 py-3 text-sm font-normal"
                  value={form[name] || ''}
                  onChange={(event) => setForm((value) => ({ ...value, [name]: event.target.value }))}
                  aria-invalid={Boolean(errors[name])}
                />
                {errors[name] ? <span className="mt-1 block text-xs text-brand-red">{errors[name]}</span> : null}
              </label>
            ))}
            <label className="text-sm font-bold text-brand-ink md:col-span-2">
              Instructions de livraison
              <textarea className="focus-ring mt-2 min-h-28 w-full rounded-md border border-gray-200 px-4 py-3 text-sm font-normal" value={form.instructions || ''} onChange={(event) => setForm((value) => ({ ...value, instructions: event.target.value }))} />
            </label>
          </div>
          <div className="mt-8">
            <h2 className="text-lg font-black text-brand-ink">Mode de paiement</h2>
            <p className="mt-1 text-sm text-gray-600">Options visuelles pour le prototype, aucune transaction reelle.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {payments.map((item) => (
                <label key={item} className={`flex cursor-pointer items-center gap-3 rounded-md border p-4 text-sm font-bold ${payment === item ? 'border-brand-red bg-red-50 text-brand-red' : 'border-gray-200 text-brand-ink'}`}>
                  <input type="radio" name="payment" checked={payment === item} onChange={() => setPayment(item)} />
                  {item}
                </label>
              ))}
            </div>
          </div>
          <button type="submit" disabled={submitting} className="focus-ring mt-8 inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand-red px-5 py-3 font-bold text-white transition hover:bg-brand-deep disabled:opacity-60">
            <CheckCircle2 size={18} />
            {submitting ? 'Confirmation...' : 'Confirmer la commande'}
          </button>
        </form>
        <div>
          <div className="mb-4 rounded-lg border border-gray-200 bg-white p-5">
            <h2 className="font-black text-brand-ink">Produits</h2>
            <div className="mt-4 grid gap-3">
              {cart.items.map((item) => (
                <div key={item.id} className="flex justify-between gap-3 text-sm">
                  <span className="text-gray-600">{item.quantity} x {item.name}</span>
                  <span className="font-bold">{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
          </div>
          <OrderSummary subtotal={cart.subtotal} deliveryFee={cart.deliveryFee} total={cart.total} ctaLabel="Confirmer la commande" disabled />
        </div>
      </div>
    </section>
  )
}
