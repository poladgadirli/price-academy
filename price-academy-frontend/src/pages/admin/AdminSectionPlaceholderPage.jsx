import { ArrowLeft, Construction } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const AdminSectionPlaceholderPage = ({ title }) => {
  const navigate = useNavigate()

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <button
        type="button"
        onClick={() => navigate('/admin')}
        className="mb-7 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#095F6D] transition hover:border-[#863BFF]/30 hover:text-[#863BFF]"
      >
        <ArrowLeft size={18} />
        Admin panelə qayıt
      </button>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#863BFF]/10 text-[#863BFF]">
          <Construction size={25} />
        </span>
        <h1 className="text-2xl font-semibold text-[#095F6D] sm:text-3xl">{title}</h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">Bu bölmə növbəti mərhələdə hazırlanacaq</p>
      </section>
    </main>
  )
}

export default AdminSectionPlaceholderPage
