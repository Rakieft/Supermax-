import { Mail, LockKeyhole } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button.jsx'

export default function Login() {
  const navigate = useNavigate()
  return (
    <section className="section grid min-h-[620px] items-center py-10 lg:grid-cols-2">
      <div className="hidden h-full rounded-lg bg-[url('https://images.unsplash.com/photo-1601599963565-b7ba29c8e67b?auto=format&fit=crop&w=1200&q=85')] bg-cover bg-center lg:block" />
      <form
        className="mx-auto w-full max-w-md rounded-lg border border-gray-200 bg-white p-6 shadow-soft"
        onSubmit={(event) => {
          event.preventDefault()
          navigate('/profile')
        }}
      >
        <h1 className="text-3xl font-black text-brand-ink">Connexion</h1>
        <p className="mt-2 text-sm text-gray-600">Accedez a votre compte SuperMax.</p>
        <label className="mt-6 block text-sm font-bold text-brand-ink">
          Email
          <span className="mt-2 flex items-center gap-2 rounded-md border border-gray-200 px-3">
            <Mail size={18} className="text-gray-400" />
            <input type="email" required className="focus-ring w-full py-3 outline-none" placeholder="client@email.com" />
          </span>
        </label>
        <label className="mt-4 block text-sm font-bold text-brand-ink">
          Mot de passe
          <span className="mt-2 flex items-center gap-2 rounded-md border border-gray-200 px-3">
            <LockKeyhole size={18} className="text-gray-400" />
            <input type="password" required className="focus-ring w-full py-3 outline-none" placeholder="••••••••" />
          </span>
        </label>
        <button type="button" className="focus-ring mt-4 text-sm font-bold text-brand-red">Mot de passe oublie</button>
        <Button className="mt-6 w-full">Se connecter</Button>
        <p className="mt-5 text-center text-sm text-gray-600">
          Nouveau client ? <Link className="font-bold text-brand-red" to="/register">Creer un compte</Link>
        </p>
      </form>
    </section>
  )
}
