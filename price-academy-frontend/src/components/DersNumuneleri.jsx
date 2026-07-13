import { useCallback, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import VideoCard from './VideoCard';
import VideoModal from './VideoModal';

const lessonSamples = [
  {
    id: 1,
    title: 'IELTS Writing Task',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    subtitle: 'Video nümunə',
  },
  {
    id: 2,
    title: 'SAT Math Problem',
    youtubeUrl: 'https://youtu.be/dQw4w9WgXcQ',
    subtitle: 'Video nümunə',
  },
  {
    id: 3,
    title: 'Reading Passage',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    subtitle: 'Video nümunə',
  },
  {
    id: 4,
    title: 'Listening Practice',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    subtitle: 'Video nümunə',
  },
];

const DersNumuneleri = () => {
  const [activeVideo, setActiveVideo] = useState(null);
  const closeModal = useCallback(() => setActiveVideo(null), []);

  const openModal = (video, videoId) => {
    setActiveVideo({ video, videoId });
  };

  return (
    <section id="lesson-samples" className="w-full scroll-mt-[92px] bg-[#EEF4FE] font-['Poppins',_sans-serif]">
      <div className="mx-auto max-w-[1440px] px-[20px] py-[60px] md:px-[80px] md:py-[96px]">
        <div className="mb-[40px] flex items-center justify-between gap-4 md:mb-[56px]">
          <h2 className="text-[24px] font-semibold text-[#095F6D] md:text-[32px]">Dərs nümunələri</h2>
          <Link
            to="/lesson-samples"
            className="flex flex-shrink-0 items-center gap-1 text-[14px] font-medium text-[#095F6D] transition-opacity hover:opacity-80 sm:text-[16px]"
          >
            Daha çox
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 justify-items-center gap-[24px] sm:grid-cols-2 lg:grid-cols-4">
          {lessonSamples.map((lesson) => (
            <VideoCard
              key={lesson.id}
              video={lesson}
              onPlay={openModal}
              imageClassName="h-[260px]"
              showDetails
            />
          ))}
        </div>
      </div>

      <VideoModal
        video={activeVideo?.video}
        videoId={activeVideo?.videoId}
        onClose={closeModal}
        maxWidthClassName="max-w-[700px]"
      />
    </section>
  );
};

export default DersNumuneleri;
