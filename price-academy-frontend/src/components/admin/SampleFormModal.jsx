import { useEffect, useState } from 'react'
import { LoaderCircle, Plus, X } from 'lucide-react'
import { getYouTubeVideoId } from '../../utils/youtube'

const inputClassName = 'h-12 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-slate-800 outline-none focus:border-[#863BFF] focus:ring-4 focus:ring-[#863BFF]/10'

const SampleFormModal = ({
  mode,
  sample,
  onClose,
  createTitle = 'Yeni dərs nümunəsi',
  editTitle = 'Dərs nümunəsini redaktə et',
  programs = [],
  onSubmit,
  enableFullEdit = false,
  submitFallbackMessage = 'Əməliyyatı tamamlamaq mümkün olmadı.',
  urlField = 'youtubeUrl',
}) => {
  const isEdit = mode === 'edit'
  const isFunctionalCreate = mode === 'create' && Boolean(onSubmit)
  const isFunctionalEdit = mode === 'edit' && Boolean(onSubmit)
  const isFunctionalForm = isFunctionalCreate || isFunctionalEdit
  const isFullEdit = isEdit && enableFullEdit
  const showFullFields = isFunctionalCreate || isFullEdit
  const [title, setTitle] = useState(sample?.title ?? '')
  const [youtubeUrl, setYoutubeUrl] = useState(sample?.[urlField] ?? '')
  const [programId, setProgramId] = useState(sample?.programId ? String(sample.programId) : '')
  const [displayOrder, setDisplayOrder] = useState(sample?.displayOrder ? String(sample.displayOrder) : '1')
  const [showOnMainPage, setShowOnMainPage] = useState(sample?.showOnMainPage ?? false)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isSubmitting) onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isSubmitting, onClose])

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!isFunctionalForm || isSubmitting) return

    const nextErrors = {}
    const trimmedTitle = title.trim()
    const trimmedYoutubeUrl = youtubeUrl.trim()
    const numericDisplayOrder = Number(displayOrder)

    if (!trimmedTitle) nextErrors.title = 'Başlıq boş ola bilməz.'
    if (!trimmedYoutubeUrl) {
      nextErrors.youtubeUrl = 'YouTube linki boş ola bilməz.'
    } else if (!getYouTubeVideoId(trimmedYoutubeUrl)) {
      nextErrors.youtubeUrl = 'Düzgün YouTube linki daxil edin.'
    }
    if (!programId) nextErrors.programId = 'Xidmət seçilməlidir.'
    if (!Number.isInteger(numericDisplayOrder) || numericDisplayOrder < 1) {
      nextErrors.displayOrder = 'Sıra nömrəsi 1 və ya daha böyük tam ədəd olmalıdır.'
    }

    setErrors(nextErrors)
    setSubmitError('')
    if (Object.keys(nextErrors).length > 0) return

    setIsSubmitting(true)
    try {
      await onSubmit({
        title: trimmedTitle,
        [urlField]: trimmedYoutubeUrl,
        programId: Number(programId),
        displayOrder: numericDisplayOrder,
        showOnMainPage,
      })
      onClose()
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : submitFallbackMessage)
    } finally {
      setIsSubmitting(false)
    }
  }

  const fieldError = (name) => errors[name] && <p className="mt-1.5 text-xs text-red-600">{errors[name]}</p>

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/55 p-4 backdrop-blur-sm" onClick={(event) => event.target === event.currentTarget && !isSubmitting && onClose()} role="presentation">
      <section role="dialog" aria-modal="true" aria-labelledby="sample-form-title" className="my-auto w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 id="sample-form-title" className="text-xl font-semibold text-[#095F6D] sm:text-2xl">{isEdit ? editTitle : createTitle}</h2>
            {!isFunctionalForm && <p className="mt-2 text-sm leading-6 text-slate-500">Bu formun yadda saxlanılması növbəti mərhələdə hazırlanacaq.</p>}
          </div>
          <button type="button" onClick={onClose} disabled={isSubmitting} aria-label="Pəncərəni bağla" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-[#EEF4FE] hover:text-[#095F6D] disabled:opacity-50">
            <X size={21} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-4">
            <div>
              <label htmlFor="sample-title" className="mb-2 block text-sm font-medium text-[#095F6D]">Başlıq</label>
              <input id="sample-title" type="text" value={title} onChange={(event) => setTitle(event.target.value)} disabled={isSubmitting} placeholder="Dərs videosunun başlığı" className={inputClassName} />
              {fieldError('title')}
            </div>
            <div>
              <label htmlFor="sample-youtube-url" className="mb-2 block text-sm font-medium text-[#095F6D]">YouTube linki</label>
              <input id="sample-youtube-url" type="url" value={youtubeUrl} onChange={(event) => setYoutubeUrl(event.target.value)} disabled={isSubmitting} placeholder="https://www.youtube.com/watch?v=..." className={inputClassName} />
              {fieldError('youtubeUrl')}
            </div>

            {showFullFields && (
              <>
                <div>
                  <label htmlFor="sample-program" className="mb-2 block text-sm font-medium text-[#095F6D]">Xidmət</label>
                  <select id="sample-program" value={programId} onChange={(event) => setProgramId(event.target.value)} disabled={isSubmitting} className={inputClassName}>
                    <option value="">Xidmət seçin</option>
                    {programs.map((program) => <option key={program.id} value={program.id}>{program.name}</option>)}
                  </select>
                  {fieldError('programId')}
                </div>
                <div>
                  <label htmlFor="sample-display-order" className="mb-2 block text-sm font-medium text-[#095F6D]">Sıra nömrəsi</label>
                  <input id="sample-display-order" type="number" min="1" step="1" value={displayOrder} onChange={(event) => setDisplayOrder(event.target.value)} disabled={isSubmitting} className={inputClassName} />
                  {fieldError('displayOrder')}
                </div>
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#095F6D]">
                  <input type="checkbox" checked={showOnMainPage} onChange={(event) => setShowOnMainPage(event.target.checked)} disabled={isSubmitting} className="h-4 w-4 accent-[#863BFF]" />
                  Əsas səhifədə göstər
                </label>
              </>
            )}

            {isEdit && !isFullEdit && (sample?.programName || sample?.subtitle) && (
              <div>
                <span className="mb-2 block text-sm font-medium text-[#095F6D]">Proqram</span>
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">{sample.programName || sample.subtitle}</div>
              </div>
            )}
          </div>

          {submitError && <div role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{submitError}</div>}

          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            {isFunctionalCreate ? (
              <>
                <button type="button" onClick={onClose} disabled={isSubmitting} className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50">Ləğv et</button>
                <button type="submit" disabled={isSubmitting} className="flex items-center justify-center gap-2 rounded-xl bg-[#095F6D] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#074D59] disabled:cursor-not-allowed disabled:opacity-70">
                  {isSubmitting ? <LoaderCircle size={18} className="animate-spin" /> : <Plus size={18} />}
                  {isSubmitting ? 'Əlavə edilir...' : 'Əlavə et'}
                </button>
              </>
            ) : isFunctionalEdit ? (
              <>
                <button type="button" onClick={onClose} disabled={isSubmitting} className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50">Ləğv et</button>
                <button type="submit" disabled={isSubmitting} className="flex items-center justify-center gap-2 rounded-xl bg-[#095F6D] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#074D59] disabled:cursor-not-allowed disabled:opacity-70">
                  {isSubmitting && <LoaderCircle size={18} className="animate-spin" />}
                  {isSubmitting ? 'Yadda saxlanılır...' : 'Yadda saxla'}
                </button>
              </>
            ) : isFullEdit ? (
              <>
                <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50">Ləğv et</button>
                <button type="button" onClick={onClose} className="rounded-xl bg-[#095F6D] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#074D59]">Yadda saxla</button>
              </>
            ) : (
              <button type="button" onClick={onClose} className="rounded-xl bg-[#095F6D] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#074D59]">Bağla</button>
            )}
          </div>
        </form>
      </section>
    </div>
  )
}

export default SampleFormModal
