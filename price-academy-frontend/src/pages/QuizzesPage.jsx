import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Footer from '../components/Footer';
import Pagination from '../components/Pagination';
import QuizCard from '../components/QuizCard';
import VideoModal from '../components/VideoModal';
import quizzes from '../data/quizzes';
import { getValidPage } from '../utils/pagination';

const ITEMS_PER_PAGE = 8;

const QuizzesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeVideo, setActiveVideo] = useState(null);
  const totalPages = Math.ceil(quizzes.length / ITEMS_PER_PAGE);
  const pageParam = searchParams.get('page') || '1';
  const currentPage = getValidPage(pageParam, totalPages);

  useEffect(() => {
    if (pageParam !== String(currentPage)) {
      setSearchParams({ page: String(currentPage) }, { replace: true });
    }
  }, [currentPage, pageParam, setSearchParams]);

  const currentQuizzes = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return quizzes.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [currentPage]);

  const closeModal = useCallback(() => setActiveVideo(null), []);

  const changePage = (nextPage) => {
    setSearchParams({ page: String(nextPage) });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <main className="min-h-[calc(100vh-76px)] bg-[#EEF4FE]">
        <div className="mx-auto w-full max-w-[1440px] px-[20px] py-[48px] md:px-[80px] md:py-[72px]">
          <h1 className="mb-[40px] text-[28px] font-semibold text-[#095F6D] md:mb-[52px] md:text-[36px]">
            Quizlər
          </h1>

          <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-2 lg:gap-[32px]">
            {currentQuizzes.map((quiz) => (
              <QuizCard
                key={quiz.id}
                quiz={quiz}
                onPlay={(video, videoId) => setActiveVideo({ video, videoId })}
              />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={changePage}
          />
        </div>

        <VideoModal
          video={activeVideo?.video}
          videoId={activeVideo?.videoId}
          onClose={closeModal}
        />
      </main>
      <Footer />
    </>
  );
};

export default QuizzesPage;
