import { useCallback, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import VideoCard from './VideoCard';
import VideoModal from './VideoModal';

const lessonExplanationVideos = [
  { id: 1, title: 'IELTS Writing Task 1 izahı', youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  { id: 2, title: 'SAT riyaziyyat sualının izahı', youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  { id: 3, title: 'Reading izahı', youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  { id: 4, title: 'Listening izahı', youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
];

const DersIzahVideolari = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeVideo, setActiveVideo] = useState(null);
  const closeModal = useCallback(() => setActiveVideo(null), []);
  const totalSlides = Math.ceil(lessonExplanationVideos.length / 2);
  const visibleVideos = lessonExplanationVideos.slice(currentSlide * 2, currentSlide * 2 + 2);

  const openModal = (video, videoId) => {
    setActiveVideo({ video, videoId });
  };

  return (
    <section id="lesson-explanations" className="w-full scroll-mt-[92px] bg-[#EEF4FE] px-[20px] py-[60px] font-['Poppins',_sans-serif] md:px-[80px] md:py-[96px]">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-[48px] flex items-center justify-between gap-4">
          <h2 className="text-[24px] font-semibold text-[#095F6D] md:text-[32px]">Dərs izah videoları</h2>
          <Link
            to="/lesson-explanations"
            className="flex flex-shrink-0 items-center gap-1 text-[14px] font-medium text-[#095F6D] transition-opacity hover:opacity-80 sm:text-[16px]"
          >
            Daha çox
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-[24px]">
          {visibleVideos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onPlay={openModal}
              imageClassName="h-[360px]"
              playButtonClassName="h-[56px] w-[56px]"
              showTitle
            />
          ))}
        </div>

        <div className="mt-[32px] flex items-center justify-center gap-[8px]">
          {Array.from({ length: totalSlides }, (_, index) => (
            <button
              type="button"
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-[10px] rounded-full transition-all duration-300 ${
                currentSlide === index ? 'w-[24px] bg-[#095F6D]' : 'w-[10px] bg-[#CBD5E1]'
              }`}
              aria-label={`Slayd ${index + 1}`}
            />
          ))}
        </div>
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
