import { useCallback, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import VideoCard from './VideoCard';
import VideoGrid from './VideoGrid';
import VideoModal from './VideoModal';

const lessonExplanationVideos = [
  { id: 1, title: 'IELTS Writing Task 1 izahı', youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  { id: 2, title: 'SAT riyaziyyat sualının izahı', youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  { id: 3, title: 'Reading Passage izahı', youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  { id: 4, title: 'Listening Practice izahı', youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
];

const DersIzahVideolari = () => {
  const [activeVideo, setActiveVideo] = useState(null);
  const closeModal = useCallback(() => setActiveVideo(null), []);

  const openModal = (video, videoId) => {
    setActiveVideo({ video, videoId });
  };

  return (
    <section id="lesson-explanations" className="w-full scroll-mt-[92px] bg-[#EEF4FE] font-['Poppins',_sans-serif]">
      <div className="mx-auto max-w-[1440px] px-[20px] py-[60px] md:px-[80px] md:py-[96px]">
        <div className="mb-[40px] flex items-center justify-between gap-4 md:mb-[56px]">
          <h2 className="text-[24px] font-semibold text-[#095F6D] md:text-[32px]">Dərs izah videoları</h2>
          <Link
            to="/lesson-explanations"
            className="flex flex-shrink-0 items-center gap-1 text-[14px] font-medium text-[#095F6D] transition-opacity hover:opacity-80 sm:text-[16px]"
          >
            Daha çox
            <ArrowRight size={18} />
          </Link>
        </div>

        <VideoGrid>
          {lessonExplanationVideos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onPlay={openModal}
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

export default DersIzahVideolari;
