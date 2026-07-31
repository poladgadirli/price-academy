import { useState } from 'react'
import { ArrowLeft, Eye, EyeOff, LoaderCircle, LockKeyhole } from 'lucide-react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import useAuth from '../../context/useAuth'

const AdminLoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { isAuthenticated, login } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      await login({ email: email.trim(), password })
      const requestedPath = location.state?.from?.pathname
      navigate(requestedPath?.startsWith('/admin') ? requestedPath : '/admin', { replace: true })
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : 'Giriş zamanı xəta baş verdi.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#EEF4FE] px-4 py-10 sm:px-6">
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#863BFF]/10 blur-3xl" />
      <div className="absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-[#00C2FF]/10 blur-3xl" />

      <div className="relative w-full max-w-[440px]">
        <button
          type="button"
          onClick={() => navigate('/')}
          aria-label="Əsas səhifəyə qayıt"
          className="absolute -top-14 left-0 z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-white/80 bg-white/95 text-[#095F6D] shadow-md transition hover:bg-white hover:text-[#863BFF] focus:outline-none focus:ring-4 focus:ring-[#863BFF]/15 sm:-left-14 sm:top-0"
        >
          <ArrowLeft size={22} />
        </button>

        <section className="relative w-full rounded-3xl border border-white/80 bg-white/95 p-6 shadow-[0_24px_70px_rgba(9,95,109,0.12)] sm:p-9">
        <div className="mb-8 text-center">
          <img src="/logo.svg" alt="Price Academy" className="mx-auto mb-4 h-14 w-14" />
          <p className="mb-2 text-sm font-medium text-[#863BFF]">Price Academy</p>
          <h1 className="text-2xl font-semibold text-[#095F6D] sm:text-[28px]">Admin panelinə giriş</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">İdarəetmə panelinə daxil olmaq üçün admin məlumatlarınızı yazın.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="admin-email" className="mb-2 block text-sm font-medium text-[#095F6D]">Email</label>
            <input
              id="admin-email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={isLoading}
              placeholder="admin@example.com"
              className="h-12 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-[15px] text-slate-800 outline-none transition focus:border-[#863BFF] focus:ring-4 focus:ring-[#863BFF]/10 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="mb-2 block text-sm font-medium text-[#095F6D]">Şifrə</label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                disabled={isLoading}
                placeholder="Şifrənizi daxil edin"
                className="h-12 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 pr-12 text-[15px] text-slate-800 outline-none transition focus:border-[#863BFF] focus:ring-4 focus:ring-[#863BFF]/10 disabled:cursor-not-allowed disabled:opacity-60"
              />
              <button
                type="button"
                onClick={() => setShowPassword((isVisible) => !isVisible)}
                disabled={isLoading}
                aria-label={showPassword ? 'Şifrəni gizlət' : 'Şifrəni göstər'}
                aria-pressed={showPassword}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 transition hover:text-[#095F6D] focus:outline-none focus:ring-2 focus:ring-[#863BFF]/30 disabled:cursor-not-allowed"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {error && (
            <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#095F6D] px-5 font-medium text-white shadow-lg shadow-[#095F6D]/15 transition hover:bg-[#074D59] focus:outline-none focus:ring-4 focus:ring-[#095F6D]/20 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoading ? <LoaderCircle size={20} className="animate-spin" /> : <LockKeyhole size={19} />}
            {isLoading ? 'Giriş edilir...' : 'Daxil ol'}
          </button>
        </form>
        </section>
      </div>
    </main>
  )
}

export default AdminLoginPage
