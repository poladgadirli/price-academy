import { useEffect } from 'react';
import { X } from 'lucide-react';
import { getYouTubeEmbedUrl } from '../utils/youtube';

const VideoModal = ({ video, videoId, onClose, maxWidthClassName = 'max-w-[900px]' }) => {
  useEffect(() => {
    if (!videoId) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [videoId, onClose]);

  if (!videoId) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-[20px] backdrop-blur-md"
      onClick={(event) => event.target === event.currentTarget && onClose()}
      role="presentation"
    >
      <div
        className={`relative w-full rounded-[24px] bg-white p-[16px] shadow-2xl ${maxWidthClassName}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="video-modal-title"
      >
        <div className="mb-[12px] flex items-center justify-between gap-4 px-[4px]">
          <h3 id="video-modal-title" className="line-clamp-1 text-[18px] font-semibold text-[#095F6D] md:text-[20px]">
            {video?.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="flex h-[36px] w-[36px] flex-shrink-0 items-center justify-center rounded-full text-[#095F6D] transition-colors hover:bg-[#EEF4FE]"
            aria-label="Videonu bağla"
          >
            <X size={24} />
          </button>
        </div>

        <div className="aspect-video w-full overflow-hidden rounded-[12px] bg-black">
          <iframe
            className="h-full w-full"
            src={getYouTubeEmbedUrl(videoId)}
            title={video?.title || 'YouTube video'}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
};

export default VideoModal;
