import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button.jsx'

const initial = { firstName: '', lastName: '', email: '', phone: '', password: '', confirm: '', terms: false }

export default function Register() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  const submit = (event) => {
    event.preventDefault()
    const next = {}
    Object.entries(form).forEach(([key, value]) => {
      if (!value) next[key] = 'Champ requis'
    })
    if (form.password && form.password.length < 6) next.password = '6 caracteres minimum'
    if (form.password !== form.confirm) next.confirm = 'Les mots de passe ne correspondent pas'
    setErrors(next)
    if (!Object.keys(next).length) navigate('/profile')
  }

  return (
    <section className="section py-10">
      <form onSubmit={submit} className="mx-auto max-w-2xl rounded-lg border border-gray-200 bg-white p-6 shadow-soft">
        <h1 className="text-3xl font-black text-brand-ink">Creer un compte</h1>
        <p className="mt-2 text-sm text-gray-600">Une authentification mockee, prete pour une integration JWT future.</p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {[
            ['firstName', 'Prenom'],
            ['lastName', 'Nom'],
            ['email', 'Email'],
            ['phone', 'Telephone'],
            ['password', 'Mot de passe'],
            ['confirm', 'Confirmation du mot de passe'],
          ].map(([name, label]) => (
            <label key={name} className="text-sm font-bold text-brand-ink">
              {label}
              <input
                type={name.includes('password') || name === 'confirm' ? 'password' : name === 'email' ? 'email' : 'text'}
                className="focus-ring mt-2 w-full rounded-md border border-gray-200 px-4 py-3 text-sm font-normal"
                value={form[name]}
                onChange={(event) => setForm((value) => ({ ...value, [name]: event.target.value }))}
                aria-invalid={Boolean(errors[name])}
              />
              {errors[name] ? <span className="mt-1 block text-xs text-brand-red">{errors[name]}</span> : null}
            </label>
          ))}
        </div>
        <label className="mt-5 flex items-start gap-3 text-sm text-gray-700">
          <input type="checkbox" checked={form.terms} onChange={(event) => setForm((value) => ({ ...value, terms: event.target.checked }))} />
          J accepte les conditions d utilisation de SuperMax.
        </label>
        {errors.terms ? <span className="mt-1 block text-xs text-brand-red">{errors.terms}</span> : null}
        <Button className="mt-6 w-full">Creer mon compte</Button>
        <p className="mt-5 text-center text-sm text-gray-600">Deja inscrit ? <Link to="/login" className="font-bold text-brand-red">Se connecter</Link></p>
      </form>
    </section>
  )
}
