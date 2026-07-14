import { useEffect } from 'react'
import { X } from 'lucide-react'

const SampleFormModal = ({ mode, sample, onClose, createTitle = 'Yeni dərs nümunəsi', editTitle = 'Dərs nümunəsini redaktə et' }) => {
  const isEdit = mode === 'edit'

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
      onClick={(event) => event.target === event.currentTarget && onClose()}
      role="presentation"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="sample-form-title"
        className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 id="sample-form-title" className="text-xl font-semibold text-[#095F6D] sm:text-2xl">
              {isEdit ? editTitle : createTitle}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Bu formun yadda saxlanılması növbəti mərhələdə hazırlanacaq.
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Pəncərəni bağla" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-[#EEF4FE] hover:text-[#095F6D]">
            <X size={21} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="sample-title" className="mb-2 block text-sm font-medium text-[#095F6D]">Başlıq</label>
            <input
              id="sample-title"
              type="text"
              defaultValue={sample?.title ?? ''}
              placeholder="Dərs nümunəsinin başlığı"
              className="h-12 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-slate-800 outline-none focus:border-[#863BFF] focus:ring-4 focus:ring-[#863BFF]/10"
            />
          </div>
          <div>
            <label htmlFor="sample-youtube-url" className="mb-2 block text-sm font-medium text-[#095F6D]">YouTube linki</label>
            <input
              id="sample-youtube-url"
              type="url"
              defaultValue={sample?.youtubeUrl ?? ''}
              placeholder="https://www.youtube.com/watch?v=..."
              className="h-12 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-slate-800 outline-none focus:border-[#863BFF] focus:ring-4 focus:ring-[#863BFF]/10"
            />
          </div>
          {isEdit && (sample?.programName || sample?.subtitle) && (
            <div>
              <span className="mb-2 block text-sm font-medium text-[#095F6D]">Proqram</span>
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">{sample.programName || sample.subtitle}</div>
            </div>
          )}
        </div>

        <div className="mt-7 flex justify-end">
          <button type="button" onClick={onClose} className="rounded-xl bg-[#095F6D] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#074D59]">
            Bağla
          </button>
        </div>
      </section>
    </div>
  )
}

export default SampleFormModal
