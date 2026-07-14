import { LogOut, ShieldCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import useAuth from '../../context/useAuth'

const AdminDashboardPage = () => {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/admin/login', { replace: true })
  }

  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <img src="/logo.svg" alt="Price Academy" className="h-10 w-10" />
            <div>
              <p className="text-sm text-slate-500">Price Academy</p>
              <h1 className="font-semibold text-[#095F6D]">Admin paneli</h1>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-[#095F6D] transition hover:border-[#095F6D]/30 hover:bg-[#EEF4FE] sm:px-4"
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">Çıxış et</span>
          </button>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#863BFF]/10 text-[#863BFF]">
            <ShieldCheck size={25} />
          </div>
          <h2 className="text-2xl font-semibold text-[#095F6D]">Admin panelinə xoş gəlmisiniz</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
            Bu səhifə yalnız etibarlı admin tokeni olan istifadəçilər üçün açıqdır.
          </p>
        </div>
      </section>
    </main>
  )
}

export default AdminDashboardPage
