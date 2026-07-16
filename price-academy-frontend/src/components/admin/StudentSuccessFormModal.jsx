import { useEffect, useState } from 'react'
import { FileImage, ImagePlus, LoaderCircle, Plus, Save, X } from 'lucide-react'
import StudentImage from '../student-success/StudentImage'

const MAX_IMAGE_SIZE = 5 * 1024 * 1024
const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])
const inputClassName = 'h-12 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-slate-800 outline-none transition focus:border-[#863BFF] focus:ring-4 focus:ring-[#863BFF]/10 disabled:opacity-60'

const StudentSuccessFormModal = ({ mode, result, onClose, onSubmit }) => {
  const isEdit = mode === 'edit'
  const [studentName, setStudentName] = useState(result?.studentName ?? '')
  const [title, setTitle] = useState(result?.title ?? '')
  const [description, setDescription] = useState(result?.description ?? '')
  const [youtubeUrl, setYoutubeUrl] = useState(result?.youtubeUrl ?? '')
  const [displayOrder, setDisplayOrder] = useState(result?.displayOrder ? String(result.displayOrder) : '1')
  const [studentImage, setStudentImage] = useState(null)
  const [achievementImage, setAchievementImage] = useState(null)
  const [studentPreview, setStudentPreview] = useState(result?.studentImageUrl ?? '')
  const [achievementPreview, setAchievementPreview] = useState(result?.achievementImageUrl ?? '')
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

  useEffect(() => () => {
    if (studentPreview.startsWith('blob:')) URL.revokeObjectURL(studentPreview)
  }, [studentPreview])

  useEffect(() => () => {
    if (achievementPreview.startsWith('blob:')) URL.revokeObjectURL(achievementPreview)
  }, [achievementPreview])

  const handleImageChange = (event, field) => {
    const selectedImage = event.target.files?.[0]
    setErrors((current) => ({ ...current, [field]: '' }))
    if (!selectedImage) return

    if (!ALLOWED_IMAGE_TYPES.has(selectedImage.type)) {
      setErrors((current) => ({ ...current, [field]: 'Yalnız JPEG, PNG və WEBP şəkilləri qəbul edilir.' }))
      event.target.value = ''
      return
    }
    if (selectedImage.size > MAX_IMAGE_SIZE) {
      setErrors((current) => ({ ...current, [field]: 'Şəklin ölçüsü maksimum 5 MB ola bilər.' }))
      event.target.value = ''
      return
    }

    const previewUrl = URL.createObjectURL(selectedImage)
    if (field === 'studentImage') {
      setStudentImage(selectedImage)
      setStudentPreview(previewUrl)
    } else {
      setAchievementImage(selectedImage)
      setAchievementPreview(previewUrl)
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isSubmitting) return

    const nextErrors = {}
    const trimmedStudentName = studentName.trim()
    const trimmedTitle = title.trim()
    const trimmedYoutubeUrl = youtubeUrl.trim()
    const numericDisplayOrder = Number(displayOrder)

    if (!trimmedStudentName) nextErrors.studentName = 'Şagirdin adı boş ola bilməz.'
    else if (trimmedStudentName.length > 100) nextErrors.studentName = 'Şagirdin adı maksimum 100 simvol ola bilər.'
    if (!trimmedTitle) nextErrors.title = 'Nailiyyət başlığı boş ola bilməz.'
    else if (trimmedTitle.length > 200) nextErrors.title = 'Başlıq maksimum 200 simvol ola bilər.'
    if (trimmedYoutubeUrl.length > 500) nextErrors.youtubeUrl = 'YouTube linki maksimum 500 simvol ola bilər.'
    if (!Number.isInteger(numericDisplayOrder) || numericDisplayOrder < 1) {
      nextErrors.displayOrder = 'Sıra nömrəsi 1 və ya daha böyük tam ədəd olmalıdır.'
    }

    setErrors(nextErrors)
    setSubmitError('')
    if (Object.keys(nextErrors).length > 0) return

    setIsSubmitting(true)
    try {
      await onSubmit({
        studentName: trimmedStudentName,
        title: trimmedTitle,
        description: description.trim(),
        youtubeUrl: trimmedYoutubeUrl,
        displayOrder: numericDisplayOrder,
      }, studentImage, achievementImage)
      onClose()
    } catch (error) {
      const fallback = isEdit ? 'Nəticə məlumatlarını yeniləmək mümkün olmadı.' : 'Nəticəni əlavə etmək mümkün olmadı.'
      setSubmitError(error instanceof Error ? error.message : fallback)
    } finally {
      setIsSubmitting(false)
    }
  }

  const fieldError = (field) => errors[field] && <p className="mt-1.5 text-xs text-red-600">{errors[field]}</p>

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-slate-950/55 p-4 backdrop-blur-sm sm:py-8" onClick={(event) => event.target === event.currentTarget && !isSubmitting && onClose()} role="presentation">
      <section role="dialog" aria-modal="true" aria-labelledby="student-success-form-title" className="my-auto w-full max-w-4xl rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <div className="mb-6 flex items-start justify-between gap-4">
          <h2 id="student-success-form-title" className="text-xl font-semibold text-[#095F6D] sm:text-2xl">
            {isEdit ? 'Nəticəni redaktə et' : 'Yeni nəticə əlavə et'}
          </h2>
          <button type="button" onClick={onClose} disabled={isSubmitting} aria-label="Pəncərəni bağla" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-[#EEF4FE] hover:text-[#095F6D] disabled:opacity-50">
            <X size={21} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
            <div className="space-y-5">
              <div>
                <p className="mb-2 text-sm font-medium text-[#095F6D]">Şagirdin şəkli <span className="font-normal text-slate-400">(istəyə bağlı)</span></p>
                <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-[#EAF2F3]">
                  <StudentImage src={studentPreview} alt="Şagird şəkli önizləməsi" className="h-full w-full" placeholderClassName="p-7" />
                </div>
                <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#095F6D]/20 bg-[#EEF4FE] px-3 py-2.5 text-sm font-medium text-[#095F6D] transition hover:border-[#095F6D]/40">
                  <ImagePlus size={18} /> Şəkil seç
                  <input type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" onChange={(event) => handleImageChange(event, 'studentImage')} disabled={isSubmitting} className="sr-only" />
                </label>
                {fieldError('studentImage')}
              </div>

              <div>
                <p className="mb-2 text-sm font-medium text-[#095F6D]">Nailiyyət şəkli <span className="font-normal text-slate-400">(istəyə bağlı)</span></p>
                <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-dashed border-slate-300 bg-slate-50">
                  {achievementPreview ? (
                    <img src={achievementPreview} alt="Nailiyyət şəkli önizləməsi" className="h-full w-full object-contain" />
                  ) : (
                    <FileImage size={36} className="text-slate-300" aria-hidden="true" />
                  )}
                </div>
                <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#095F6D]/20 bg-[#EEF4FE] px-3 py-2.5 text-sm font-medium text-[#095F6D] transition hover:border-[#095F6D]/40">
                  <ImagePlus size={18} /> Şəkil seç
                  <input type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" onChange={(event) => handleImageChange(event, 'achievementImage')} disabled={isSubmitting} className="sr-only" />
                </label>
                {fieldError('achievementImage')}
              </div>
              <p className="text-center text-xs text-slate-400">JPEG, PNG və ya WEBP · maksimum 5 MB</p>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="student-success-name" className="mb-2 block text-sm font-medium text-[#095F6D]">Şagirdin adı</label>
                <input id="student-success-name" value={studentName} onChange={(event) => setStudentName(event.target.value)} disabled={isSubmitting} className={inputClassName} />
                {fieldError('studentName')}
              </div>
              <div>
                <label htmlFor="student-success-title" className="mb-2 block text-sm font-medium text-[#095F6D]">Nailiyyət başlığı</label>
                <input id="student-success-title" value={title} onChange={(event) => setTitle(event.target.value)} disabled={isSubmitting} className={inputClassName} />
                {fieldError('title')}
              </div>
              <div>
                <label htmlFor="student-success-description" className="mb-2 block text-sm font-medium text-[#095F6D]">Açıqlama <span className="font-normal text-slate-400">(istəyə bağlı)</span></label>
                <textarea id="student-success-description" value={description} onChange={(event) => setDescription(event.target.value)} disabled={isSubmitting} rows="5" className={`${inputClassName} h-auto resize-y py-3`} />
              </div>
              <div>
                <label htmlFor="student-success-youtube" className="mb-2 block text-sm font-medium text-[#095F6D]">YouTube linki <span className="font-normal text-slate-400">(istəyə bağlı)</span></label>
                <input id="student-success-youtube" type="url" value={youtubeUrl} onChange={(event) => setYoutubeUrl(event.target.value)} disabled={isSubmitting} className={inputClassName} />
                {fieldError('youtubeUrl')}
              </div>
              <div>
                <label htmlFor="student-success-display-order" className="mb-2 block text-sm font-medium text-[#095F6D]">Sıra nömrəsi</label>
                <input id="student-success-display-order" type="number" min="1" step="1" value={displayOrder} onChange={(event) => setDisplayOrder(event.target.value)} disabled={isSubmitting} className={inputClassName} />
                {fieldError('displayOrder')}
                <p className="mt-1.5 text-xs text-slate-400">Seçilmiş sıra backend-ə göndərilir; digər nəticələr avtomatik sürüşdürülür.</p>
              </div>
            </div>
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

export default StudentSuccessFormModal
