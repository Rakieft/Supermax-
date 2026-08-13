import { Link } from 'react-router-dom'

const variants = {
  primary: 'bg-brand-red text-white hover:bg-brand-deep border-brand-red',
  secondary: 'bg-white text-brand-red hover:bg-red-50 border-red-200',
  dark: 'bg-brand-ink text-white hover:bg-black border-brand-ink',
  ghost: 'bg-transparent text-brand-ink hover:bg-gray-100 border-transparent',
}

export default function Button({
  to,
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  const classes = `focus-ring inline-flex items-center justify-center gap-2 rounded-md border px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`
  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }
  return <button className={classes} {...props}>{children}</button>
}
