import { useEffect, useState } from 'react'
import { LoaderCircle } from 'lucide-react'
import Footer from '../components/Footer'
import Pagination from '../components/Pagination'
import TeacherCard from '../components/TeacherCard'
import { getTeachersPage } from '../services/teacherService'

const PAGE_SIZE = 12

const TeachersPage = () => {
  const [requestedPage, setRequestedPage] = useState(0)
  const [pageData, setPageData] = useState({
    content: [],
    totalPages: 0,
    totalElements: 0,
    number: 0,
    size: PAGE_SIZE,
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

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

        setPageData({
          content: response?.content ?? [],
          totalPages: response?.totalPages ?? 0,
          totalElements: response?.totalElements ?? 0,
          number: response?.number ?? requestedPage,
          size: response?.size ?? PAGE_SIZE,
        })
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message)
          setPageData((current) => ({ ...current, content: [], totalPages: 0, totalElements: 0 }))
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    loadTeachers()
    return () => controller.abort()
  }, [requestedPage])

  return (
    <>
      <main className="min-h-[calc(100vh-76px)] bg-[#EEF4FE]">
        <div className="mx-auto w-full max-w-[1480px] px-5 py-12 md:px-12 md:py-16 lg:px-16 lg:py-20">
          <div className="mb-10 md:mb-12">
            <h1 className="text-[28px] font-semibold text-[#095F6D] md:text-[36px]">Müəllimlər</h1>
            <p className="mt-2 text-sm leading-6 text-[#5E929D]">
              Peşəkar və təcrübəli müəllim heyətimizlə tanış olun.
            </p>
          </div>

          {isLoading ? (
            <div className="flex min-h-[320px] items-center justify-center gap-3 rounded-[20px] border border-[#095F6D]/10 bg-white/55 text-[14px] text-[#5E929D]">
              <LoaderCircle size={26} className="animate-spin text-[#095F6D]" />
              Müəllimlər yüklənir...
            </div>
          ) : error ? (
            <div role="alert" className="rounded-[20px] border border-red-200 bg-red-50 px-5 py-6 text-center text-[14px] text-red-700">
              {error}
            </div>
          ) : pageData.content.length === 0 ? (
            <div className="flex min-h-[260px] items-center justify-center rounded-[20px] border border-dashed border-[#095F6D]/20 bg-white/45 px-5 text-center text-[14px] text-[#5E929D]">
              Müəllim tapılmadı.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 items-stretch justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {pageData.content.map((teacher) => (
                  <TeacherCard
                    key={`${teacher.id}-${teacher.imageUrl ?? ''}`}
                    teacher={teacher}
                    showBio={false}
                  />
                ))}
              </div>

              {pageData.totalPages > 1 && (
                <Pagination
                  currentPage={pageData.number + 1}
                  totalPages={pageData.totalPages}
                  onPageChange={(page) => {
                    setRequestedPage(page - 1)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                />
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}

export default TeachersPage
