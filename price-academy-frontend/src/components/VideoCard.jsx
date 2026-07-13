import { Play } from 'lucide-react';
import { getYouTubeThumbnailUrl, getYouTubeVideoId } from '../utils/youtube';

const VideoPlaceholder = () => (
  <div className="flex h-full w-full items-center justify-center bg-[#DDE8EC]" aria-hidden="true">
    <div className="flex h-[64px] w-[84px] items-center justify-center rounded-[12px] bg-[#C7D9DE]">
      <Play className="text-[#7CA3AA]" size={28} fill="currentColor" />
    </div>
  </div>
);

const VideoCard = ({
  video,
  onPlay,
  imageClassName,
  playButtonClassName = 'h-[48px] w-[48px]',
  showDetails = false,
  showTitle = false,
}) => {
  const videoId = getYouTubeVideoId(video.youtubeUrl);
  const isPlayable = Boolean(videoId);

  return (
    <button
      type="button"
      onClick={() => isPlayable && onPlay(video, videoId)}
      disabled={!isPlayable}
      className={`group flex w-full flex-col text-left ${
        showDetails ? 'max-w-[302px] gap-[24px]' : showTitle ? 'gap-[16px]' : ''
      } ${isPlayable ? 'cursor-pointer' : 'cursor-not-allowed'}`}
      aria-label={isPlayable ? `${video.title} videosunu aç` : `${video.title} videosu mövcud deyil`}
    >
      <div className={`relative w-full overflow-hidden rounded-[16px] bg-[#EBF4F4] ${imageClassName}`}>
        {isPlayable ? (
          <img
            src={getYouTubeThumbnailUrl(videoId)}
            alt={video.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <VideoPlaceholder />
        )}

        <div
          className={`absolute inset-0 flex items-center justify-center transition-colors ${
            isPlayable ? 'bg-black/10 group-hover:bg-black/20' : 'bg-black/5'
          }`}
        >
          <span
            className={`flex items-center justify-center rounded-full bg-white/80 shadow-md backdrop-blur-sm transition-transform ${
              isPlayable ? 'group-hover:scale-110' : 'opacity-50'
            } ${playButtonClassName}`}
            aria-hidden="true"
          >
            <Play className="ml-[3px] text-[#095F6D]" size={22} fill="currentColor" />
          </span>
        </div>
      </div>

      {showDetails && (
        <div className="flex w-full flex-col gap-[4px]">
          <h3 className="line-clamp-1 text-[16px] font-semibold leading-[24px] text-[#095F6D] md:text-[18px]">
            {video.title}
          </h3>
          <p className="text-[12px] font-normal leading-[22px] text-[#5E929D] md:text-[14px]">
            {video.subtitle || 'Video nümunə'}
          </p>
        </div>
      )}

      {showTitle && !showDetails && (
        <h3 className="line-clamp-2 min-h-[48px] w-full text-left text-[16px] font-semibold leading-[24px] text-[#095F6D] md:text-[18px]">
          {video.title}
        </h3>
      )}
    </button>
  );
};

export default VideoCard;
