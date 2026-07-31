import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, LoaderCircle } from 'lucide-react'
import TeacherCard from './TeacherCard'
import { getTeachersPage } from '../services/teacherService'

const PAGE_SIZE = 4

const initialPageData = {
  content: [],
  number: 0,
  totalPages: 0,
  totalElements: 0,
  first: true,
  last: true,
}

const TeacherCards = () => {
  const [requestedPage, setRequestedPage] = useState(0)
  const [pageData, setPageData] = useState(initialPageData)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [slideDirection, setSlideDirection] = useState('next')
  const loadedPageRef = useRef(0)

  useEffect(() => {
    const controller = new AbortController()

    const loadTeachers = async () => {
      setIsLoading(true)
      setError('')

      try {
        const response = await getTeachersPage({
          page: requestedPage,
          size: PAGE_SIZE,
          signal: controller.signal,
        })
        const loadedPage = response?.number ?? requestedPage

        loadedPageRef.current = loadedPage
        setPageData({
          content: response?.content ?? [],
          number: loadedPage,
          totalPages: response?.totalPages ?? 0,
          totalElements: response?.totalElements ?? 0,
          first: response?.first ?? loadedPage === 0,
          last: response?.last ?? loadedPage >= (response?.totalPages ?? 1) - 1,
        })
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message)
          setRequestedPage(loadedPageRef.current)
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    loadTeachers()
    return () => controller.abort()
  }, [requestedPage])

  const changePage = (nextPage, direction) => {
    if (isLoading || nextPage < 0 || nextPage >= pageData.totalPages) return
    setSlideDirection(direction)
    setRequestedPage(nextPage)
  }

  const hasTeachers = pageData.content.length > 0
  const showNavigation = pageData.totalPages > 1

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

        <div className="relative min-h-[390px] w-full overflow-hidden py-3 sm:min-h-[760px] lg:min-h-[390px]">
          {hasTeachers && (
            <div
              key={pageData.number}
              className={`grid w-full grid-cols-1 items-stretch justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-4 ${
                slideDirection === 'next' ? 'teacher-slide-next' : 'teacher-slide-previous'
              }`}
            >
              {pageData.content.map((teacher) => (
                <TeacherCard
                  key={`${teacher.id}-${teacher.imageUrl ?? ''}`}
                  teacher={teacher}
                  showBio={false}
                />
              ))}
            </div>
          )}

          {isLoading && (
            <div className={`${hasTeachers ? 'absolute inset-0 bg-[#F8FBFB]/65 backdrop-blur-[1px]' : 'absolute inset-0'} flex items-center justify-center gap-3 text-[14px] text-[#5E929D]`}>
              <LoaderCircle size={25} className="animate-spin text-[#095F6D]" />
              Müəllimlər yüklənir...
            </div>
          )}

          {!isLoading && error && !hasTeachers && (
            <div role="alert" className="flex min-h-[300px] items-center justify-center rounded-[20px] border border-red-200 bg-red-50 px-5 text-center text-[14px] text-red-700">
              {error}
            </div>
          )}

          {!isLoading && !error && !hasTeachers && (
            <div className="flex min-h-[300px] items-center justify-center rounded-[20px] border border-dashed border-[#095F6D]/20 bg-white/55 px-5 text-center text-[14px] text-[#5E929D]">
              Müəllim tapılmadı.
            </div>
          )}
        </div>

        {error && hasTeachers && <p role="alert" className="mt-4 text-center text-sm text-red-600">{error}</p>}

        {showNavigation && (
          <div className="mt-8 flex items-center justify-center gap-4" aria-label="Müəllim kartları səhifələməsi">
            <button
              type="button"
              onClick={() => changePage(pageData.number - 1, 'previous')}
              disabled={isLoading || pageData.first}
              aria-label="Əvvəlki müəllimlər"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B9D2D7] bg-white text-[#095F6D] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#095F6D] hover:bg-[#095F6D] hover:text-white disabled:cursor-not-allowed disabled:border-[#DCE5E7] disabled:bg-[#F4F7F7] disabled:text-[#B8C8CB] disabled:shadow-none disabled:hover:translate-y-0"
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>

            <span className="min-w-[56px] text-center text-[14px] font-semibold text-[#3E7D89]" aria-live="polite">
              {pageData.number + 1} / {pageData.totalPages}
            </span>

            <button
              type="button"
              onClick={() => changePage(pageData.number + 1, 'next')}
              disabled={isLoading || pageData.last}
              aria-label="Növbəti müəllimlər"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B9D2D7] bg-white text-[#095F6D] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#095F6D] hover:bg-[#095F6D] hover:text-white disabled:cursor-not-allowed disabled:border-[#DCE5E7] disabled:bg-[#F4F7F7] disabled:text-[#B8C8CB] disabled:shadow-none disabled:hover:translate-y-0"
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default TeacherCards
