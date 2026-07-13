import { useCallback, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import entertainmentVideos from '../data/entertainmentVideos';
import VideoCard from './VideoCard';
import VideoGrid from './VideoGrid';
import VideoModal from './VideoModal';

const PlayAndLearnSection = () => {
  const [activeVideo, setActiveVideo] = useState(null);
  const closeModal = useCallback(() => setActiveVideo(null), []);

  const openModal = (video, videoId) => {
    setActiveVideo({ video, videoId });
  };

  return (
    <section id="entertainment" className="w-full scroll-mt-[92px] bg-[#EEF4FE] font-['Poppins',_sans-serif]">
      <div className="mx-auto max-w-[1440px] px-[20px] py-[60px] md:px-[80px] md:py-[96px]">
        <div className="mb-[40px] flex items-center justify-between gap-4 md:mb-[56px]">
          <h2 className="text-[24px] font-semibold text-[#095F6D] md:text-[32px]">Əyləncə</h2>
          <Link
            to="/entertainment"
            className="flex flex-shrink-0 items-center gap-1 text-[14px] font-medium text-[#095F6D] transition-opacity hover:opacity-80 sm:text-[16px]"
          >
            Daha çox
            <ArrowRight size={18} />
          </Link>
        </div>

        <VideoGrid>
          {entertainmentVideos.slice(0, 4).map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onPlay={openModal}
              showSubtitle
            />
          ))}
        </VideoGrid>
      </div>

      <VideoModal
        video={activeVideo?.video}
        videoId={activeVideo?.videoId}
        onClose={closeModal}
      />
    </section>
  );
};

export default PlayAndLearnSection;
