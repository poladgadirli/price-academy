import { useEffect } from 'react'
import { AlertTriangle, X } from 'lucide-react'

const DeleteSampleConfirmationModal = ({ sample, onClose, question = 'Bu dərs nümunəsini silmək istədiyinizə əminsiniz?' }) => {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
      onClick={(event) => event.target === event.currentTarget && onClose()}
      role="presentation"
    >
      <section role="alertdialog" aria-modal="true" aria-labelledby="delete-sample-title" className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <AlertTriangle size={24} />
          </span>
          <button type="button" onClick={onClose} aria-label="Pəncərəni bağla" className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100">
            <X size={20} />
          </button>
        </div>

        <h2 id="delete-sample-title" className="mt-5 text-xl font-semibold text-[#095F6D]">
          {question}
        </h2>
        <p className="mt-2 text-sm font-medium text-slate-600">{sample.title}</p>

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50">
            Ləğv et
          </button>
          <button type="button" onClick={onClose} className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-700">
            Sil
          </button>
        </div>
      </section>
    </div>
  )
}

export default DeleteSampleConfirmationModal
