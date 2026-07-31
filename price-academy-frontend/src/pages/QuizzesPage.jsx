import { useCallback, useEffect, useState } from 'react'
import { LoaderCircle } from 'lucide-react'
import Footer from '../components/Footer'
import Pagination from '../components/Pagination'
import QuizCard from '../components/QuizCard'
import VideoModal from '../components/VideoModal'
import { getPrograms } from '../services/programService'
import { getQuizzesPage } from '../services/quizService'

const PAGE_SIZE = 8

const QuizzesPage = () => {
  const [activeVideo, setActiveVideo] = useState(null)
  const [programs, setPrograms] = useState([])
  const [areProgramsLoading, setAreProgramsLoading] = useState(true)
  const [programError, setProgramError] = useState('')
  const [selectedProgramId, setSelectedProgramId] = useState('')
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
  const closeModal = useCallback(() => setActiveVideo(null), [])

  useEffect(() => {
    const controller = new AbortController()

    const loadPrograms = async () => {
      setAreProgramsLoading(true)
      setProgramError('')

      try {
        setPrograms(await getPrograms({ signal: controller.signal }))
      } catch (requestError) {
        if (requestError.name !== 'AbortError') setProgramError(requestError.message)
      } finally {
        if (!controller.signal.aborted) setAreProgramsLoading(false)
      }
    }

    loadPrograms()
    return () => controller.abort()
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    const loadQuizzes = async () => {
      setIsLoading(true)
      setError('')

      try {
        const response = await getQuizzesPage({
          page: requestedPage,
          size: PAGE_SIZE,
          programId: selectedProgramId,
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

    loadQuizzes()
    return () => controller.abort()
  }, [requestedPage, selectedProgramId])

  return (
    <>
      <main className="min-h-[calc(100vh-76px)] bg-[#EEF4FE]">
        <div className="mx-auto w-full max-w-[1440px] px-[20px] py-[48px] md:px-[80px] md:py-[72px]">
          <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between md:mb-12">
            <div>
              <h1 className="text-[28px] font-semibold text-[#095F6D] md:text-[36px]">Quizlər</h1>
              <p className="mt-2 text-sm leading-6 text-[#5E929D]">Videoya baxın və biliyinizi yoxlayın.</p>
            </div>

            <div className="w-full sm:max-w-[320px]">
              <label htmlFor="public-quiz-program-filter" className="mb-2 block text-sm font-medium text-[#095F6D]">
                Xidmət üzrə filter
              </label>
              <select
                id="public-quiz-program-filter"
                value={selectedProgramId}
                onChange={(event) => {
                  setSelectedProgramId(event.target.value)
                  setRequestedPage(0)
                }}
                disabled={areProgramsLoading}
                className="h-12 w-full rounded-xl border border-[#095F6D]/15 bg-white px-4 text-sm text-slate-700 outline-none transition focus:border-[#095F6D] focus:ring-4 focus:ring-[#095F6D]/10 disabled:cursor-wait disabled:opacity-60"
              >
                <option value="">Bütün xidmətlər</option>
                {programs.map((program) => (
                  <option key={program.id} value={program.id}>{program.name}</option>
                ))}
              </select>
              {programError && <p role="alert" className="mt-2 text-xs text-red-600">{programError}</p>}
            </div>
          </div>

          {isLoading ? (
            <div className="flex min-h-[360px] items-center justify-center gap-3 rounded-[16px] border border-[#095F6D]/10 bg-white/55 text-[14px] text-[#5E929D]">
              <LoaderCircle size={26} className="animate-spin text-[#095F6D]" />
              Quizlər yüklənir...
            </div>
          ) : error ? (
            <div role="alert" className="rounded-[16px] border border-red-200 bg-red-50 px-5 py-6 text-center text-[14px] text-red-700">{error}</div>
          ) : pageData.content.length === 0 ? (
            <div className="flex min-h-[260px] items-center justify-center rounded-[16px] border border-dashed border-[#095F6D]/20 bg-white/45 px-5 text-center text-[14px] text-[#5E929D]">
              {selectedProgramId ? 'Bu xidmət üzrə quiz tapılmadı.' : 'Quiz tapılmadı.'}
            </div>
          ) : (
            <>
              <div
                key={`${selectedProgramId}-${pageData.number}`}
                className="grid grid-cols-1 gap-[24px] lg:grid-cols-2 lg:gap-[32px]"
              >
                {pageData.content.map((quiz) => (
                  <QuizCard
                    key={`${selectedProgramId}-${pageData.number}-${quiz.id}`}
                    quiz={quiz}
                    onPlay={(video, videoId) => setActiveVideo({ video, videoId })}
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

        <VideoModal
          video={activeVideo?.video}
          videoId={activeVideo?.videoId}
          onClose={closeModal}
        />
      </main>
      <Footer />
    </>
  )
}

export default QuizzesPage
