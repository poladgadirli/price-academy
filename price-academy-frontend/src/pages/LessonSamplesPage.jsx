import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import Footer from '../components/Footer';
import VideoCard from '../components/VideoCard';
import VideoModal from '../components/VideoModal';
import lessonSamples from '../data/lessonSamples';

const ITEMS_PER_PAGE = 16;

const getValidPage = (value, totalPages) => {
  if (!/^\d+$/.test(value)) return 1;

  const page = Number(value);
  return page >= 1 && page <= totalPages ? page : 1;
};

const LessonSamplesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeVideo, setActiveVideo] = useState(null);
  const totalPages = Math.ceil(lessonSamples.length / ITEMS_PER_PAGE);
  const pageParam = searchParams.get('page') || '1';
  const currentPage = getValidPage(pageParam, totalPages);

  useEffect(() => {
    if (pageParam !== String(currentPage)) {
      setSearchParams({ page: String(currentPage) }, { replace: true });
    }
  }, [currentPage, pageParam, setSearchParams]);

  const currentItems = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return lessonSamples.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [currentPage]);

  const closeModal = useCallback(() => setActiveVideo(null), []);

  const changePage = (nextPage) => {
    setSearchParams({ page: String(nextPage) });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <main className="lesson-samples-page min-h-[calc(100vh-76px)] bg-[#EEF4FE]">
        <div className="mx-auto w-full max-w-[1480px] px-5 py-12 md:px-12 md:py-16 lg:px-16 lg:py-20">
          <h1 className="mb-10 text-[28px] font-semibold text-[#095F6D] md:mb-12 md:text-[36px]">
            Dərs nümunələri
          </h1>

          <div className="lesson-samples-page__grid grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {currentItems.map((lesson) => (
              <VideoCard
                key={lesson.id}
                video={lesson}
                onPlay={(video, videoId) => setActiveVideo({ video, videoId })}
                showSubtitle
                className="lesson-samples-page__card"
                thumbnailClassName="lesson-samples-page__thumbnail"
              />
            ))}
          </div>

          <nav className="mt-14 flex items-center justify-center gap-5 md:mt-16" aria-label="Səhifələmə">
            <button
              type="button"
              onClick={() => changePage(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#095F6D]/25 bg-white text-[#095F6D] transition-colors hover:bg-[#095F6D] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-[#095F6D]"
              aria-label="Əvvəlki səhifə"
            >
              <ChevronLeft size={22} />
            </button>

            <span className="min-w-16 text-center text-[16px] font-medium text-[#095F6D]" aria-live="polite">
              {currentPage} / {totalPages}
            </span>

            <button
              type="button"
              onClick={() => changePage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#095F6D]/25 bg-white text-[#095F6D] transition-colors hover:bg-[#095F6D] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-[#095F6D]"
              aria-label="Növbəti səhifə"
            >
              <ChevronRight size={22} />
            </button>
          </nav>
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

export default LessonSamplesPage;
