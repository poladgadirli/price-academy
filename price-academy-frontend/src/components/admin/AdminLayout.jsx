import { LogOut } from 'lucide-react'
import { Outlet, useNavigate } from 'react-router-dom'
import useAuth from '../../context/useAuth'

const AdminLayout = () => {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate('/admin')}
            className="flex items-center gap-3 text-left"
            aria-label="Admin panelinə keç"
          >
            <img src="/logo.svg" alt="Price Academy" className="h-10 w-10" />
            <div>
              <p className="text-sm text-slate-500">Price Academy</p>
              <p className="font-semibold text-[#095F6D]">Admin paneli</p>
            </div>
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-[#095F6D] transition hover:border-[#095F6D]/30 hover:bg-[#EEF4FE] sm:px-4"
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">Çıxış et</span>
          </button>
        </div>
      </header>

      <Outlet />
    </div>
  )
}

export default AdminLayout
