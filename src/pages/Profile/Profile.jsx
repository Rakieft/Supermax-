import { Home, Mail, MapPin, Phone, UserRound } from 'lucide-react'

const sections = ['Informations personnelles', 'Adresse', 'Telephone', 'Email', 'Adresses de livraison']

export default function Profile() {
  return (
    <section className="section py-10">
      <h1 className="text-4xl font-black text-brand-ink">Profil</h1>
      <p className="mt-2 text-gray-600">Gerez les informations de votre compte client.</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="flex gap-2 overflow-auto rounded-lg border border-gray-200 bg-white p-3 lg:block">
          {sections.map((section, index) => (
            <button key={section} className={`focus-ring whitespace-nowrap rounded-md px-3 py-2 text-left text-sm font-bold lg:w-full ${index === 0 ? 'bg-red-50 text-brand-red' : 'text-gray-600 hover:bg-gray-100'}`}>
              {section}
            </button>
          ))}
        </aside>
        <div className="grid gap-6">
          <div className="rounded-lg border border-gray-200 bg-white p-6">
            <div className="flex items-center gap-3">
              <UserRound className="text-brand-red" />
              <h2 className="text-xl font-black text-brand-ink">Informations personnelles</h2>
            </div>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {[
                ['Prenom', 'Client'],
                ['Nom', 'SuperMax'],
                ['Email', 'client@supermax.ht'],
                ['Telephone', '+509 0000-0000'],
              ].map(([label, value]) => (
                <label key={label} className="text-sm font-bold text-brand-ink">
                  {label}
                  <input className="focus-ring mt-2 w-full rounded-md border border-gray-200 px-4 py-3 text-sm font-normal" defaultValue={value} />
                </label>
              ))}
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-lg border border-gray-200 bg-white p-5">
              <Home className="text-brand-red" />
              <h3 className="mt-4 font-black text-brand-ink">Adresse principale</h3>
              <p className="mt-2 text-sm text-gray-600">Delmas 33, Port-au-Prince</p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-white p-5">
              <Phone className="text-brand-red" />
              <h3 className="mt-4 font-black text-brand-ink">Telephone</h3>
              <p className="mt-2 text-sm text-gray-600">+509 0000-0000</p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-white p-5">
              <Mail className="text-brand-red" />
              <h3 className="mt-4 font-black text-brand-ink">Email</h3>
              <p className="mt-2 text-sm text-gray-600">client@supermax.ht</p>
            </div>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-6">
            <div className="flex items-center gap-3">
              <MapPin className="text-brand-red" />
              <h2 className="text-xl font-black text-brand-ink">Adresses de livraison</h2>
            </div>
            <div className="mt-5 grid gap-3">
              <div className="rounded-md border border-gray-200 p-4">
                <p className="font-bold text-brand-ink">Maison</p>
                <p className="mt-1 text-sm text-gray-600">Delmas 33, Zone centre, Port-au-Prince</p>
              </div>
              <div className="rounded-md border border-gray-200 p-4">
                <p className="font-bold text-brand-ink">Bureau</p>
                <p className="mt-1 text-sm text-gray-600">Petion-Ville, Rue Panamericaine</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
