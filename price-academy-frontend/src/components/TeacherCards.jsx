import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import TeacherCard from './TeacherCard';

const teachers = [
  {
    id: 1,
    fullName: 'Mürad Əliyev',
    title: 'İngilis dili müəllimi',
    bio: '7 ildən artıq təcrübəyə malik İngilis dili müəllimidir. Tələbələrin danışıq, qrammatika və imtahan hazırlığında inkişafına dəstək olur.',
    imageUrl: '/assets/img/cardimg.jpg',
  },
  {
    id: 2,
    fullName: 'Aysel Məmmədova',
    title: 'IELTS müəllimi',
    bio: 'IELTS hazırlığı üzrə 6 illik təcrübəyə malikdir. Fərdi yanaşma ilə tələbələrin dil bacarıqlarını və imtahan strategiyalarını inkişaf etdirir.',
    imageUrl: '/assets/img/person.jpg',
  },
  {
    id: 3,
    fullName: 'Nihad Həsənov',
    title: 'SAT müəllimi',
    bio: 'SAT üzrə riyazi düşüncə və problem həllinə fokuslanan müəllimdir. Sistemli proqramla tələbələrin hədəf nəticələrinə çatmasına kömək edir.',
    imageUrl: '/assets/img/cardimg.jpg',
  },
  {
    id: 4,
    fullName: 'Leyla Quliyeva',
    title: 'İngilis dili müəllimi',
    bio: 'Ümumi İngilis dili və akademik yazı üzrə ixtisaslaşıb. Dərslərində praktiki danışıq və davamlı inkişaf metodlarından istifadə edir.',
    imageUrl: '/assets/img/person.jpg',
  },
  {
    id: 5,
    fullName: 'Tural İsmayılov',
    title: 'Duolingo müəllimi',
    bio: 'Duolingo English Test formatı və sürətli hazırlıq proqramları üzrə çalışır. Tələbələrə vaxt idarəetməsi və düzgün cavab strategiyası qazandırır.',
    imageUrl: '/assets/img/person.jpg',
  },
  {
    id: 6,
    fullName: 'Nərgiz Hüseynova',
    title: 'IELTS müəllimi',
    bio: 'IELTS Speaking və Writing istiqamətində təcrübəli müəllimdir. Dəqiq geribildirim və fərdi inkişaf planı ilə tələbələrə dəstək verir.',
    imageUrl: '/assets/img/cardimg.jpg',
  },
  {
    id: 7,
    fullName: 'Orxan Rzayev',
    title: 'SAT müəllimi',
    bio: 'SAT verbal bölməsi üzrə ixtisaslaşıb. Mətn analizi, söz ehtiyatı və imtahan texnikalarını aydın və praktik şəkildə tədris edir.',
    imageUrl: '/assets/img/person.jpg',
  },
  {
    id: 8,
    fullName: 'Zəhra Kərimova',
    title: 'İngilis dili müəllimi',
    bio: 'Danışıq və qrammatika üzrə interaktiv dərslər keçir. Tələbələrin özünəinamla ünsiyyət qurması üçün praktik mühit yaradır.',
    imageUrl: '/assets/img/person.jpg',
  },
  {
    id: 9,
    fullName: 'Elvin Cəfərov',
    title: 'Duolingo müəllimi',
    bio: 'Duolingo imtahanının bütün tapşırıq növləri üzrə hazırlıq keçir. Nəticəyönümlü məşqlər və sınaqlarla irəliləyişi izləyir.',
    imageUrl: '/assets/img/cardimg.jpg',
  },
  {
    id: 10,
    fullName: 'Günel Səfərova',
    title: 'IELTS müəllimi',
    bio: 'Akademik İngilis dili və IELTS üzrə 8 illik təcrübəyə malikdir. Strukturlaşdırılmış dərslərlə tələbələri yüksək nəticəyə hazırlayır.',
    imageUrl: '/assets/img/person.jpg',
  },
];

const getItemsPerPage = () => {
  if (window.innerWidth >= 1024) return 4;
  if (window.innerWidth >= 640) return 2;
  return 1;
};

const TeacherCards = () => {
  const [itemsPerPage, setItemsPerPage] = useState(getItemsPerPage);
  const [currentPage, setCurrentPage] = useState(0);
  const [expandedTeacherId, setExpandedTeacherId] = useState(null);
  const [slideDirection, setSlideDirection] = useState('next');
  const totalPages = Math.ceil(teachers.length / itemsPerPage);

  useEffect(() => {
    const handleResize = () => {
      const nextItemsPerPage = getItemsPerPage();
      const nextTotalPages = Math.ceil(teachers.length / nextItemsPerPage);

      setItemsPerPage(nextItemsPerPage);
      setCurrentPage((page) => Math.min(page, nextTotalPages - 1));
      setExpandedTeacherId(null);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const visibleTeachers = useMemo(() => {
    const startIndex = currentPage * itemsPerPage;
    return teachers.slice(startIndex, startIndex + itemsPerPage);
  }, [currentPage, itemsPerPage]);

  const changePage = (nextPage, direction) => {
    setSlideDirection(direction);
    setCurrentPage(nextPage);
    setExpandedTeacherId(null);
  };

  const toggleTeacher = (teacherId) => {
    setExpandedTeacherId((selectedId) => selectedId === teacherId ? null : teacherId);
  };

  return (
    <section id="teachers" className="w-full scroll-mt-[92px] bg-[#F8FBFB] px-6 py-16 font-['Poppins'] md:px-12 md:py-20 xl:px-0">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center">
        <div className="mb-10 flex w-full max-w-[820px] flex-col items-center md:mb-14">
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#3E7D89] sm:text-[13px]">
            Peşəkar müəllim heyəti
          </p>
          <h2 className="w-full text-center text-[28px] font-semibold leading-[38px] text-[#095F6D] sm:text-[34px] sm:leading-[44px] md:text-[40px] md:leading-[50px]">
            Təcrübəli müəllimlərimizlə uğura doğru addımlayın
          </h2>
          <p className="mt-4 max-w-[680px] text-center text-[15px] leading-7 text-[#607A80] sm:text-[17px]">
            Hədəflərinizə uyğun yanaşma və güclü akademik təcrübə ilə hər addımda yanınızdayıq.
          </p>
        </div>

        <div className="w-full overflow-hidden py-3">
          <div
            key={`${itemsPerPage}-${currentPage}`}
            className={`grid w-full grid-cols-1 items-stretch justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-4 ${
              slideDirection === 'next' ? 'teacher-slide-next' : 'teacher-slide-previous'
            }`}
          >
            {visibleTeachers.map((teacher) => (
              <TeacherCard
                key={teacher.id}
                teacher={teacher}
                isExpanded={expandedTeacherId === teacher.id}
                onToggle={() => toggleTeacher(teacher.id)}
              />
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4" aria-label="Müəllim kartları səhifələməsi">
          <button
            type="button"
            onClick={() => changePage(currentPage - 1, 'previous')}
            disabled={currentPage === 0}
            aria-label="Əvvəlki müəllimlər"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B9D2D7] bg-white text-[#095F6D] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#095F6D] hover:bg-[#095F6D] hover:text-white disabled:cursor-not-allowed disabled:border-[#DCE5E7] disabled:bg-[#F4F7F7] disabled:text-[#B8C8CB] disabled:shadow-none disabled:hover:translate-y-0"
          >
            <ChevronLeft size={22} />
          </button>

          <span className="min-w-[56px] text-center text-[14px] font-semibold text-[#3E7D89]" aria-live="polite">
            {currentPage + 1} / {totalPages}
          </span>

          <button
            type="button"
            onClick={() => changePage(currentPage + 1, 'next')}
            disabled={currentPage === totalPages - 1}
            aria-label="Növbəti müəllimlər"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B9D2D7] bg-white text-[#095F6D] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#095F6D] hover:bg-[#095F6D] hover:text-white disabled:cursor-not-allowed disabled:border-[#DCE5E7] disabled:bg-[#F4F7F7] disabled:text-[#B8C8CB] disabled:shadow-none disabled:hover:translate-y-0"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TeacherCards;
