import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import cardImg from '../image/cardimg.jpg';

const teachers = [
  { id: 1, name: 'Murad Əliyev', subject: 'İngilis dili', avatar: cardImg },
  { id: 2, name: 'Aysel Məmmədova', subject: 'IELTS müəllimi', avatar: cardImg },
  { id: 3, name: 'Nihad Həsənov', subject: 'SAT müəllimi', avatar: cardImg },
  { id: 4, name: 'Leyla Quliyeva', subject: 'İngilis dili', avatar: cardImg },
  { id: 5, name: 'Tural İsmayılov', subject: 'Duolingo müəllimi', avatar: cardImg },
  { id: 6, name: 'Nərgiz Hüseynova', subject: 'IELTS müəllimi', avatar: cardImg },
  { id: 7, name: 'Orxan Rzayev', subject: 'SAT müəllimi', avatar: cardImg },
  { id: 8, name: 'Zəhra Kərimova', subject: 'İngilis dili', avatar: cardImg },
  { id: 9, name: 'Elvin Cəfərov', subject: 'Duolingo müəllimi', avatar: cardImg },
  { id: 10, name: 'Günel Səfərova', subject: 'IELTS müəllimi', avatar: cardImg },
];

const getItemsPerPage = () => {
  if (window.innerWidth >= 1024) return 4;
  if (window.innerWidth >= 640) return 2;
  return 1;
};

const TeacherCards = () => {
  const [itemsPerPage, setItemsPerPage] = useState(getItemsPerPage);
  const [currentPage, setCurrentPage] = useState(0);
  const [slideDirection, setSlideDirection] = useState('next');
  const totalPages = Math.ceil(teachers.length / itemsPerPage);

  useEffect(() => {
    const handleResize = () => {
      const nextItemsPerPage = getItemsPerPage();
      const nextTotalPages = Math.ceil(teachers.length / nextItemsPerPage);

      setItemsPerPage(nextItemsPerPage);
      setCurrentPage((page) => Math.min(page, nextTotalPages - 1));
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const visibleTeachers = useMemo(() => {
    const startIndex = currentPage * itemsPerPage;
    return teachers.slice(startIndex, startIndex + itemsPerPage);
  }, [currentPage, itemsPerPage]);

  const goToPreviousPage = () => {
    setSlideDirection('previous');
    setCurrentPage((page) => Math.max(page - 1, 0));
  };

  const goToNextPage = () => {
    setSlideDirection('next');
    setCurrentPage((page) => Math.min(page + 1, totalPages - 1));
  };

  return (
    <section id="teachers" className="w-full scroll-mt-[92px] bg-white px-6 py-10 font-['Poppins'] md:px-12 xl:px-0">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center">
        <div className="mb-[48px] flex w-full flex-col items-center">
          <h2 className="w-full text-center text-[24px] font-medium leading-[32px] text-[#095F6D] sm:text-[30px] sm:leading-[40px] md:text-[36px] md:leading-[44px]">
            Təcrübəli müəllimlərimizlə uğura doğru addımlayın
          </h2>

          <p className="mt-3 w-full max-w-[714px] text-center text-[18px] font-medium leading-[26px] tracking-[-0.002em] text-[#3E7D89] sm:text-[22px] sm:leading-[32px] md:mt-2 md:text-[26px] md:leading-[36px]">
            Bizimlə birlikdə SAT/ IELTS/ Duolingo imtahanından yüksək nəticə əldə et.
          </p>
        </div>

        <div className="w-full overflow-hidden">
          <div
            key={`${itemsPerPage}-${currentPage}`}
            className={`grid w-full grid-cols-1 justify-items-center gap-[24px] sm:grid-cols-2 lg:grid-cols-4 ${
              slideDirection === 'next' ? 'teacher-slide-next' : 'teacher-slide-previous'
            }`}
          >
            {visibleTeachers.map((teacher) => (
              <div
                key={teacher.id}
                className="flex min-h-[200px] w-full max-w-[302px] flex-col justify-between gap-[32px] rounded-[16px] border border-[#FFFFFF] bg-gradient-to-b from-[#E8F2FC] via-[#FBFCFF] via-[90%] to-[#EBF5FD] p-[24px] shadow-[0_1px_4px_0_rgba(0,0,0,0.25)] backdrop-blur-[24px] transition-all duration-300 hover:shadow-md"
              >
                <div className="flex flex-row items-center gap-[16px]">
                  <img
                    src={teacher.avatar}
                    alt={teacher.name}
                    className="h-[64px] w-[64px] flex-shrink-0 rounded-full bg-gray-200 object-cover"
                  />
                  <div className="flex min-w-0 flex-col">
                    <h3 className="truncate text-[16px] font-semibold text-[#095F6D]">
                      {teacher.name}
                    </h3>
                    <p className="mt-[2px] text-[13px] text-[#8E9EAB]">
                      {teacher.subject}
                    </p>

                    <div className="mt-[8px] flex flex-row gap-[8px]">
                      <span className="rounded-[100px] bg-[#D9EFEF] px-[10px] py-[4px] text-[10px] font-medium text-[#3E7D89]">
                        IELTS
                      </span>
                      <span className="rounded-[100px] bg-[#D9EFEF] px-[10px] py-[4px] text-[10px] font-medium text-[#3E7D89]">
                        Duolingo
                      </span>
                    </div>
                  </div>
                </div>

                <button className="flex w-full flex-row items-center justify-center gap-[8px] rounded-[8px] bg-[#095F6D] py-[10px] text-[14px] font-medium text-white transition-colors hover:bg-[#074B56]">
                  Əlavə məlumat
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4" aria-label="Müəllim kartları səhifələməsi">
          <button
            type="button"
            onClick={goToPreviousPage}
            disabled={currentPage === 0}
            aria-label="Əvvəlki müəllimlər"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#095F6D] text-[#095F6D] transition-colors hover:bg-[#095F6D] hover:text-white disabled:cursor-not-allowed disabled:border-[#B8C8CB] disabled:text-[#B8C8CB] disabled:hover:bg-transparent"
          >
            <ChevronLeft size={22} />
          </button>

          <span className="min-w-[52px] text-center text-[14px] font-medium text-[#3E7D89]" aria-live="polite">
            {currentPage + 1} / {totalPages}
          </span>

          <button
            type="button"
            onClick={goToNextPage}
            disabled={currentPage === totalPages - 1}
            aria-label="Növbəti müəllimlər"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#095F6D] text-[#095F6D] transition-colors hover:bg-[#095F6D] hover:text-white disabled:cursor-not-allowed disabled:border-[#B8C8CB] disabled:text-[#B8C8CB] disabled:hover:bg-transparent"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TeacherCards;
