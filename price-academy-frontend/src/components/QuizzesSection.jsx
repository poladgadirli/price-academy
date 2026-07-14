import { useCallback, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import quizzes from '../data/quizzes';
import QuizCard from './QuizCard';
import VideoModal from './VideoModal';

const QuizzesSection = () => {
  const [activeVideo, setActiveVideo] = useState(null);
  const closeModal = useCallback(() => setActiveVideo(null), []);

  const openModal = (video, videoId) => {
    setActiveVideo({ video, videoId });
  };

  return (
    <section id="quizzes" className="w-full scroll-mt-[92px] bg-white font-['Poppins',_sans-serif]">
      <div className="mx-auto max-w-[1440px] px-[20px] py-[60px] md:px-[80px] md:py-[96px]">
        <div className="mb-[40px] flex items-center justify-between gap-4 md:mb-[56px]">
          <h2 className="text-[24px] font-semibold text-[#095F6D] md:text-[32px]">Quizlər</h2>
          <Link
            to="/quizzes"
            className="flex flex-shrink-0 items-center gap-1 text-[14px] font-medium text-[#095F6D] transition-opacity hover:opacity-80 sm:text-[16px]"
          >
            Daha çox
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-2 lg:gap-[32px]">
          {quizzes.slice(0, 2).map((quiz) => (
            <QuizCard key={quiz.id} quiz={quiz} onPlay={openModal} />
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

export default QuizzesSection;
