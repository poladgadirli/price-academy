import { useEffect, useState } from 'react'
import { LoaderCircle, Plus, Save, X } from 'lucide-react'
import { getYouTubeVideoId } from '../../utils/youtube'

const inputClassName = 'h-12 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-slate-800 outline-none transition focus:border-[#863BFF] focus:ring-4 focus:ring-[#863BFF]/10 disabled:opacity-60'
const textareaClassName = `${inputClassName} min-h-24 resize-y py-3`

const QuizFormModal = ({ mode, quiz, programs, onClose, onSubmit }) => {
  const isEdit = mode === 'edit'
  const [form, setForm] = useState({
    title: quiz?.title ?? '',
    youtubeUrl: quiz?.youtubeUrl ?? '',
    description: quiz?.description ?? '',
    optionA: quiz?.optionA ?? '',
    optionB: quiz?.optionB ?? '',
    optionC: quiz?.optionC ?? '',
    correctOption: quiz?.correctOption ?? '',
    programId: quiz?.programId ? String(quiz.programId) : '',
    displayOrder: quiz?.displayOrder ? String(quiz.displayOrder) : '1',
    showOnMainPage: quiz?.showOnMainPage ?? false,
    explanation: quiz?.explanation ?? '',
  })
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

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: '' }))
  }

  const validate = () => {
    const nextErrors = {}
    const options = [form.optionA.trim(), form.optionB.trim(), form.optionC.trim()]
    const normalizedOptions = options.map((option) => option.toLocaleLowerCase('az'))
    const numericDisplayOrder = Number(form.displayOrder)

    if (!form.title.trim()) nextErrors.title = 'Başlıq boş ola bilməz.'
    if (!form.youtubeUrl.trim()) {
      nextErrors.youtubeUrl = 'YouTube linki boş ola bilməz.'
    } else if (!getYouTubeVideoId(form.youtubeUrl)) {
      nextErrors.youtubeUrl = 'Düzgün YouTube linki daxil edin.'
    }
    if (!form.description.trim()) nextErrors.description = 'Sual boş ola bilməz.'
    if (!options[0]) nextErrors.optionA = 'Variant 1 boş ola bilməz.'
    if (!options[1]) nextErrors.optionB = 'Variant 2 boş ola bilməz.'
    if (!options[2]) nextErrors.optionC = 'Variant 3 boş ola bilməz.'
    if (options.every(Boolean) && new Set(normalizedOptions).size !== 3) {
      nextErrors.options = 'Cavab variantları bir-birindən fərqli olmalıdır.'
    }
    if (!form.correctOption) nextErrors.correctOption = 'Düzgün cavabı seçin.'
    if (!form.programId) nextErrors.programId = 'Xidmət seçilməlidir.'
    if (!Number.isInteger(numericDisplayOrder) || numericDisplayOrder < 1) {
      nextErrors.displayOrder = 'Sıra nömrəsi 1 və ya daha böyük tam ədəd olmalıdır.'
    }

    return { nextErrors, numericDisplayOrder, options }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isSubmitting) return

    const { nextErrors, numericDisplayOrder, options } = validate()
    setErrors(nextErrors)
    setSubmitError('')
    if (Object.keys(nextErrors).length > 0) return

    setIsSubmitting(true)
    try {
      await onSubmit({
        title: form.title.trim(),
        youtubeUrl: form.youtubeUrl.trim(),
        description: form.description.trim(),
        optionA: options[0],
        optionB: options[1],
        optionC: options[2],
        correctOption: form.correctOption,
        programId: Number(form.programId),
        displayOrder: numericDisplayOrder,
        showOnMainPage: form.showOnMainPage,
        explanation: form.explanation.trim(),
      })
      onClose()
    } catch (error) {
      const fallback = isEdit ? 'Quizi redaktə etmək mümkün olmadı.' : 'Quizi əlavə etmək mümkün olmadı.'
      setSubmitError(error instanceof Error ? error.message : fallback)
    } finally {
      setIsSubmitting(false)
    }
  }

  const fieldError = (name) => errors[name] && <p className="mt-1.5 text-xs text-red-600">{errors[name]}</p>
  const options = [
    { key: 'A', field: 'optionA', label: 'Variant 1' },
    { key: 'B', field: 'optionB', label: 'Variant 2' },
    { key: 'C', field: 'optionC', label: 'Variant 3' },
  ]

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-slate-950/55 p-4 backdrop-blur-sm sm:py-8" onClick={(event) => event.target === event.currentTarget && !isSubmitting && onClose()} role="presentation">
      <section role="dialog" aria-modal="true" aria-labelledby="quiz-form-title" className="my-auto w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <div className="mb-6 flex items-start justify-between gap-4">
          <h2 id="quiz-form-title" className="text-xl font-semibold text-[#095F6D] sm:text-2xl">
            {isEdit ? 'Quizi redaktə et' : 'Yeni quiz'}
          </h2>
          <button type="button" onClick={onClose} disabled={isSubmitting} aria-label="Pəncərəni bağla" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-[#EEF4FE] hover:text-[#095F6D] disabled:opacity-50">
            <X size={21} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="quiz-title" className="mb-2 block text-sm font-medium text-[#095F6D]">Başlıq</label>
              <input id="quiz-title" value={form.title} onChange={(event) => updateField('title', event.target.value)} disabled={isSubmitting} className={inputClassName} />
              {fieldError('title')}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="quiz-youtube-url" className="mb-2 block text-sm font-medium text-[#095F6D]">YouTube linki</label>
              <input id="quiz-youtube-url" type="url" value={form.youtubeUrl} onChange={(event) => updateField('youtubeUrl', event.target.value)} disabled={isSubmitting} placeholder="https://www.youtube.com/watch?v=..." className={inputClassName} />
              {fieldError('youtubeUrl')}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="quiz-question" className="mb-2 block text-sm font-medium text-[#095F6D]">Sual</label>
              <textarea id="quiz-question" value={form.description} onChange={(event) => updateField('description', event.target.value)} disabled={isSubmitting} className={textareaClassName} />
              {fieldError('description')}
            </div>

            <fieldset className="space-y-4 sm:col-span-2">
              <legend className="text-sm font-medium text-[#095F6D]">Cavab variantları</legend>
              {options.map((option) => (
                <div key={option.key}>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <input aria-label={option.label} value={form[option.field]} onChange={(event) => updateField(option.field, event.target.value)} disabled={isSubmitting} placeholder={option.label} className={inputClassName} />
                    <label className="flex h-12 shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-slate-700">
                      <input type="radio" name="correct-option" value={option.key} checked={form.correctOption === option.key} onChange={(event) => updateField('correctOption', event.target.value)} disabled={isSubmitting} className="h-4 w-4 accent-[#863BFF]" />
                      Düzgün cavab
                    </label>
                  </div>
                  {fieldError(option.field)}
                </div>
              ))}
              {fieldError('options')}
              {fieldError('correctOption')}
            </fieldset>

            <div>
              <label htmlFor="quiz-program" className="mb-2 block text-sm font-medium text-[#095F6D]">Xidmət</label>
              <select id="quiz-program" value={form.programId} onChange={(event) => updateField('programId', event.target.value)} disabled={isSubmitting} className={inputClassName}>
                <option value="">Xidmət seçin</option>
                {programs.map((program) => <option key={program.id} value={program.id}>{program.name}</option>)}
              </select>
              {fieldError('programId')}
            </div>

            <div>
              <label htmlFor="quiz-display-order" className="mb-2 block text-sm font-medium text-[#095F6D]">Sıra nömrəsi</label>
              <input id="quiz-display-order" type="number" min="1" step="1" value={form.displayOrder} onChange={(event) => updateField('displayOrder', event.target.value)} disabled={isSubmitting} className={inputClassName} />
              {fieldError('displayOrder')}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="quiz-explanation" className="mb-2 block text-sm font-medium text-[#095F6D]">Düzgün cavabın izahı <span className="font-normal text-slate-400">(istəyə bağlı)</span></label>
              <textarea id="quiz-explanation" value={form.explanation} onChange={(event) => updateField('explanation', event.target.value)} disabled={isSubmitting} className={textareaClassName} />
            </div>

            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#095F6D] sm:col-span-2">
              <input type="checkbox" checked={form.showOnMainPage} onChange={(event) => updateField('showOnMainPage', event.target.checked)} disabled={isSubmitting} className="h-4 w-4 accent-[#863BFF]" />
              Əsas səhifədə göstər
            </label>
          </div>

          {submitError && <div role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{submitError}</div>}

          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button type="button" onClick={onClose} disabled={isSubmitting} className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50">Ləğv et</button>
            <button type="submit" disabled={isSubmitting} className="flex items-center justify-center gap-2 rounded-xl bg-[#095F6D] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#074D59] disabled:cursor-not-allowed disabled:opacity-70">
              {isSubmitting ? <LoaderCircle size={18} className="animate-spin" /> : isEdit ? <Save size={18} /> : <Plus size={18} />}
              {isSubmitting ? (isEdit ? 'Yadda saxlanılır...' : 'Əlavə edilir...') : (isEdit ? 'Yadda saxla' : 'Əlavə et')}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default QuizFormModal
