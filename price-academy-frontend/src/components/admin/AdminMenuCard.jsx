import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const AdminMenuCard = ({ to, icon: Icon, title, description }) => (
  <Link
    to={to}
    className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#863BFF]/25 hover:shadow-xl hover:shadow-[#095F6D]/10 focus:outline-none focus:ring-4 focus:ring-[#863BFF]/15"
  >
    <div className="mb-5 flex items-start justify-between">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#863BFF]/10 text-[#863BFF]">
        <Icon size={25} />
      </span>
      <ArrowRight size={20} className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-[#863BFF]" />
    </div>

    <h2 className="text-lg font-semibold text-[#095F6D]">{title}</h2>
    <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
  </Link>
)

export default AdminMenuCard
