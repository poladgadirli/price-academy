import { useEffect, useState } from 'react'
import { LoaderCircle } from 'lucide-react'
import Footer from '../components/Footer'
import Pagination from '../components/Pagination'
import StudentSuccessCard from '../components/student-success/StudentSuccessCard'
import { getStudentSuccessPage } from '../services/studentSuccessService'

const PAGE_SIZE = 4

const ResultsPage = () => {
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

    const loadResults = async () => {
      setIsLoading(true)
      setError('')

      try {
        const response = await getStudentSuccessPage({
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

    loadResults()
    return () => controller.abort()
  }, [requestedPage])

  return (
    <>
      <main className="min-h-[calc(100vh-76px)] bg-[#EEF4FE]">
        <div className="mx-auto w-full max-w-[1480px] px-5 py-12 md:px-12 md:py-16 lg:px-16 lg:py-20">
          <div className="mb-10 max-w-2xl md:mb-12">
            <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#3E7D89]">Uğur hekayələri</p>
            <h1 className="mt-2 text-[28px] font-semibold text-[#095F6D] md:text-[36px]">Tələbələrimizin nəticələri</h1>
            <p className="mt-3 text-sm leading-6 text-[#5E929D] md:text-[15px]">
              Tələbələrimizin əzmi, müəllimlərimizin dəstəyi və birlikdə qazandığımız uğurlarla tanış olun.
            </p>
          </div>

          {isLoading ? (
            <div className="flex min-h-[320px] items-center justify-center gap-3 rounded-[20px] border border-[#095F6D]/10 bg-white/55 text-[14px] text-[#5E929D]">
              <LoaderCircle size={26} className="animate-spin text-[#095F6D]" />
              Nəticələr yüklənir...
            </div>
          ) : error ? (
            <div role="alert" className="rounded-[20px] border border-red-200 bg-red-50 px-5 py-6 text-center text-[14px] text-red-700">
              {error}
            </div>
          ) : pageData.content.length === 0 ? (
            <div className="flex min-h-[260px] items-center justify-center rounded-[20px] border border-dashed border-[#095F6D]/20 bg-white/45 px-5 text-center text-[14px] text-[#5E929D]">
              Hələ nəticə əlavə edilməyib.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {pageData.content.map((result) => (
                  <StudentSuccessCard key={result.id} result={result} />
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

export default ResultsPage
