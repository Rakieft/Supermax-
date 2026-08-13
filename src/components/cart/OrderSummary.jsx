import { formatCurrency } from '../../utils/format.js'
import Button from '../ui/Button.jsx'

export default function OrderSummary({ subtotal, deliveryFee, total, ctaLabel, ctaTo, onClick, disabled }) {
  return (
    <aside className="rounded-lg border border-gray-200 bg-white p-5 shadow-soft">
      <h2 className="text-lg font-black text-brand-ink">Resume de la commande</h2>
      <div className="mt-5 grid gap-3 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>Sous-total</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Livraison</span>
          <span>{formatCurrency(deliveryFee)}</span>
        </div>
        <div className="border-t border-gray-200 pt-4">
          <div className="flex justify-between text-lg font-black text-brand-ink">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>
      </div>
      <Button to={ctaTo} onClick={onClick} disabled={disabled} className="mt-6 w-full">
        {ctaLabel}
      </Button>
    </aside>
  )
}
