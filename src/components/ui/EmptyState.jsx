import { ShoppingBasket } from 'lucide-react'
import Button from './Button.jsx'

export default function EmptyState({ title, text, actionLabel, actionTo }) {
  return (
    <div className="rounded-lg border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-red-50 text-brand-red">
        <ShoppingBasket size={24} aria-hidden="true" />
      </div>
      <h2 className="text-xl font-bold text-brand-ink">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-gray-600">{text}</p>
      {actionLabel && actionTo ? (
        <Button to={actionTo} className="mt-6">
          {actionLabel}
        </Button>
      ) : null}
    </div>
  )
}
