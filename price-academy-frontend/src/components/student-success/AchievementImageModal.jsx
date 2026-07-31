import { useEffect } from 'react'
import { X } from 'lucide-react'

const AchievementImageModal = ({ imageUrl, title, onClose }) => {
  useEffect(() => {
    if (!imageUrl) return undefined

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
  }, [imageUrl, onClose])

  if (!imageUrl) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-5 backdrop-blur-md"
      onClick={(event) => event.target === event.currentTarget && onClose()}
      role="presentation"
    >
      <div className="relative max-h-[92vh] w-full max-w-[1100px] rounded-[20px] bg-white p-3 shadow-2xl" role="dialog" aria-modal="true" aria-label="Nailiyyət şəklinin böyük görünüşü">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#095F6D] shadow-md transition-colors hover:bg-[#095F6D] hover:text-white"
          aria-label="Şəkli bağla"
        >
          <X size={22} />
        </button>
        <img src={imageUrl} alt={title} className="max-h-[calc(92vh-24px)] w-full rounded-[12px] object-contain" />
      </div>
    </div>
  )
}

export default AchievementImageModal
