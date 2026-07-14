import { ChevronLeft, ChevronRight } from 'lucide-react'

const getVisiblePages = (currentPage, totalPages) => {
  if (totalPages <= 5) return Array.from({ length: totalPages }, (_, index) => index)

  const pages = new Set([0, totalPages - 1, currentPage - 1, currentPage, currentPage + 1])
  return [...pages].filter((page) => page >= 0 && page < totalPages).sort((a, b) => a - b)
}

const AdminPagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 0) return null

  const pages = getVisiblePages(currentPage, totalPages)

  return (
    <nav className="mt-12 flex flex-wrap items-center justify-center gap-2" aria-label="Səhifələmə">
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 0}
        className="flex h-10 items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-[#095F6D] transition hover:border-[#095F6D]/30 hover:bg-[#EEF4FE] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft size={18} />
        <span className="hidden sm:inline">Əvvəlki</span>
      </button>

      {pages.map((page, index) => {
        const previousPage = pages[index - 1]
        const hasGap = previousPage !== undefined && page - previousPage > 1

        return (
          <span key={page} className="flex items-center gap-2">
            {hasGap && <span className="px-1 text-slate-400">…</span>}
            <button
              type="button"
              onClick={() => onPageChange(page)}
              aria-current={page === currentPage ? 'page' : undefined}
              className={`flex h-10 min-w-10 items-center justify-center rounded-xl px-3 text-sm font-semibold transition ${
                page === currentPage
                  ? 'bg-[#095F6D] text-white shadow-md shadow-[#095F6D]/20'
                  : 'border border-slate-200 bg-white text-[#095F6D] hover:bg-[#EEF4FE]'
              }`}
            >
              {page + 1}
            </button>
          </span>
        )
      })}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages - 1}
        className="flex h-10 items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-[#095F6D] transition hover:border-[#095F6D]/30 hover:bg-[#EEF4FE] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <span className="hidden sm:inline">Növbəti</span>
        <ChevronRight size={18} />
      </button>
    </nav>
  )
}

export default AdminPagination
