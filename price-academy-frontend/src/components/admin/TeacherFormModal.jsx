import { useEffect, useState } from 'react'
import { ImagePlus, LoaderCircle, Plus, Save, X } from 'lucide-react'

const MAX_IMAGE_SIZE = 5 * 1024 * 1024
const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])
const PLACEHOLDER_IMAGE = '/assets/img/person.jpg'
const inputClassName = 'h-12 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-slate-800 outline-none transition focus:border-[#863BFF] focus:ring-4 focus:ring-[#863BFF]/10 disabled:opacity-60'

const TeacherFormModal = ({ mode, teacher, onClose, onSubmit }) => {
  const isEdit = mode === 'edit'
  const [fullName, setFullName] = useState(teacher?.fullName ?? '')
  const [title, setTitle] = useState(teacher?.title ?? '')
  const [bio, setBio] = useState(teacher?.bio ?? '')
  const [displayOrder, setDisplayOrder] = useState(teacher?.displayOrder ? String(teacher.displayOrder) : '1')
  const [image, setImage] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(teacher?.imageUrl ?? '')
  const [imageLoadFailed, setImageLoadFailed] = useState(false)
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
    if (previewUrl.startsWith('blob:')) URL.revokeObjectURL(previewUrl)
  }, [previewUrl])

  const handleImageChange = (event) => {
    const selectedImage = event.target.files?.[0]
    setErrors((current) => ({ ...current, image: '' }))
    setImageLoadFailed(false)

    if (!selectedImage) return

    if (!ALLOWED_IMAGE_TYPES.has(selectedImage.type)) {
      setImage(null)
      setPreviewUrl(teacher?.imageUrl ?? '')
      setErrors((current) => ({ ...current, image: 'Yalnız JPEG, PNG və WEBP şəkilləri qəbul edilir.' }))
      event.target.value = ''
      return
    }

    if (selectedImage.size > MAX_IMAGE_SIZE) {
      setImage(null)
      setPreviewUrl(teacher?.imageUrl ?? '')
      setErrors((current) => ({ ...current, image: 'Şəklin ölçüsü maksimum 5 MB ola bilər.' }))
      event.target.value = ''
      return
    }

    setImage(selectedImage)
    setPreviewUrl(URL.createObjectURL(selectedImage))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isSubmitting) return

    const nextErrors = {}
    const numericDisplayOrder = Number(displayOrder)
    const trimmedFullName = fullName.trim()
    const trimmedTitle = title.trim()
    const trimmedBio = bio.trim()

    if (!trimmedFullName) nextErrors.fullName = 'Ad və soyad boş ola bilməz.'
    else if (trimmedFullName.length > 100) nextErrors.fullName = 'Ad və soyad maksimum 100 simvol ola bilər.'
    if (!trimmedTitle) nextErrors.title = 'Vəzifə boş ola bilməz.'
    else if (trimmedTitle.length > 150) nextErrors.title = 'Vəzifə maksimum 150 simvol ola bilər.'
    if (trimmedBio.length > 3000) nextErrors.bio = 'Bio maksimum 3000 simvol ola bilər.'
    if (!isEdit && !image) nextErrors.image = 'Müəllim şəkli seçilməlidir.'
    if (!Number.isInteger(numericDisplayOrder) || numericDisplayOrder < 1) {
      nextErrors.displayOrder = 'Sıra nömrəsi 1 və ya daha böyük tam ədəd olmalıdır.'
    }

    setErrors(nextErrors)
    setSubmitError('')
    if (Object.keys(nextErrors).length > 0) return

    setIsSubmitting(true)
    try {
      await onSubmit({
        fullName: trimmedFullName,
        title: trimmedTitle,
        bio: trimmedBio,
        displayOrder: numericDisplayOrder,
      }, image)
      onClose()
    } catch (error) {
      const fallback = isEdit
        ? 'Müəllim məlumatlarını yeniləmək mümkün olmadı.'
        : 'Müəllimi əlavə etmək mümkün olmadı.'
      setSubmitError(error instanceof Error ? error.message : fallback)
    } finally {
      setIsSubmitting(false)
    }
  }

  const fieldError = (field) => errors[field] && <p className="mt-1.5 text-xs text-red-600">{errors[field]}</p>
  const displayedImage = imageLoadFailed || !previewUrl ? PLACEHOLDER_IMAGE : previewUrl

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-slate-950/55 p-4 backdrop-blur-sm sm:py-8" onClick={(event) => event.target === event.currentTarget && !isSubmitting && onClose()} role="presentation">
      <section role="dialog" aria-modal="true" aria-labelledby="teacher-form-title" className="my-auto w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <div className="mb-6 flex items-start justify-between gap-4">
          <h2 id="teacher-form-title" className="text-xl font-semibold text-[#095F6D] sm:text-2xl">
            {isEdit ? 'Müəllim məlumatlarını redaktə et' : 'Yeni müəllim'}
          </h2>
          <button type="button" onClick={onClose} disabled={isSubmitting} aria-label="Pəncərəni bağla" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-[#EEF4FE] hover:text-[#095F6D] disabled:opacity-50">
            <X size={21} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid gap-5 sm:grid-cols-[180px_1fr]">
            <div>
              <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-slate-200 bg-[#EAF2F3]">
                <img src={displayedImage} alt="Müəllim şəkli önizləməsi" onError={() => setImageLoadFailed(true)} className={`h-full w-full ${imageLoadFailed || !previewUrl ? 'object-contain p-5' : 'object-cover'}`} />
              </div>
              <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#095F6D]/20 bg-[#EEF4FE] px-3 py-2.5 text-center text-sm font-medium text-[#095F6D] transition hover:border-[#095F6D]/40">
                <ImagePlus size={18} />
                {isEdit ? 'Yeni şəkil seç' : 'Şəkil seç'}
                <input type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" onChange={handleImageChange} disabled={isSubmitting} className="sr-only" />
              </label>
              <p className="mt-2 text-center text-xs text-slate-400">JPEG, PNG və ya WEBP · maksimum 5 MB</p>
              {fieldError('image')}
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="teacher-full-name" className="mb-2 block text-sm font-medium text-[#095F6D]">Ad və soyad</label>
                <input id="teacher-full-name" value={fullName} onChange={(event) => setFullName(event.target.value)} disabled={isSubmitting} className={inputClassName} />
                {fieldError('fullName')}
              </div>
              <div>
                <label htmlFor="teacher-title" className="mb-2 block text-sm font-medium text-[#095F6D]">Vəzifə / ixtisas</label>
                <input id="teacher-title" value={title} onChange={(event) => setTitle(event.target.value)} disabled={isSubmitting} className={inputClassName} />
                {fieldError('title')}
              </div>
              <div>
                <label htmlFor="teacher-bio" className="mb-2 block text-sm font-medium text-[#095F6D]">Bio <span className="font-normal text-slate-400">(istəyə bağlı)</span></label>
                <textarea id="teacher-bio" value={bio} onChange={(event) => setBio(event.target.value)} disabled={isSubmitting} rows="5" className={`${inputClassName} h-auto resize-y py-3`} />
                {fieldError('bio')}
              </div>
              <div>
                <label htmlFor="teacher-display-order" className="mb-2 block text-sm font-medium text-[#095F6D]">Sıra nömrəsi</label>
                <input id="teacher-display-order" type="number" min="1" step="1" value={displayOrder} onChange={(event) => setDisplayOrder(event.target.value)} disabled={isSubmitting} className={inputClassName} />
                {fieldError('displayOrder')}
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

export default TeacherFormModal
