import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, LoaderCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import EntertainmentCard from './entertainment/EntertainmentCard'
import VideoGrid from './VideoGrid'
import VideoModal from './VideoModal'
import { getMainPageEntertainments } from '../services/entertainmentService'

const PAGE_SIZE = 4

const PlayAndLearnSection = () => {
  const [activeVideo, setActiveVideo] = useState(null)
  const [requestedPage, setRequestedPage] = useState(0)
  const [pageData, setPageData] = useState({
    content: [],
    number: 0,
    totalPages: 0,
    first: true,
    last: true,
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const loadedPageRef = useRef(0)
  const closeModal = useCallback(() => setActiveVideo(null), [])

  useEffect(() => {
    const controller = new AbortController()

    const loadEntertainments = async () => {
      setIsLoading(true)
      setError('')

      try {
        const response = await getMainPageEntertainments({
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

    loadEntertainments()
    return () => controller.abort()
  }, [requestedPage])

  const openModal = (video, videoId) => setActiveVideo({ video, videoId })

  return (
    <section id="entertainment" className="w-full scroll-mt-[92px] bg-[#EEF4FE] font-['Poppins',_sans-serif]">
      <div className="mx-auto max-w-[1440px] px-[20px] py-[60px] md:px-[80px] md:py-[96px]">
        <div className="mb-[40px] flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between md:mb-[56px]">
          <h2 className="text-[24px] font-semibold text-[#095F6D] md:text-[32px]">Əyləncə</h2>

          <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-start sm:gap-5">
            {pageData.totalPages > 1 && (
              <div className="flex items-center gap-2" aria-label="Əyləncə videoları səhifələməsi">
                <button
                  type="button"
                  onClick={() => setRequestedPage(pageData.number - 1)}
                  disabled={pageData.first || isLoading}
                  aria-label="Əvvəlki əyləncə videoları"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#095F6D]/20 bg-white text-[#095F6D] transition hover:border-[#095F6D] hover:bg-[#095F6D] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-[#095F6D]"
                >
                  <ChevronLeft size={21} aria-hidden="true" />
                </button>

                <span className="min-w-[48px] text-center text-[13px] font-semibold text-[#3E7D89]" aria-live="polite">
                  {pageData.number + 1} / {pageData.totalPages}
                </span>

                <button
                  type="button"
                  onClick={() => setRequestedPage(pageData.number + 1)}
                  disabled={pageData.last || isLoading}
                  aria-label="Növbəti əyləncə videoları"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#095F6D]/20 bg-white text-[#095F6D] transition hover:border-[#095F6D] hover:bg-[#095F6D] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-[#095F6D]"
                >
                  <ChevronRight size={21} aria-hidden="true" />
                </button>
              </div>
            )}

            <Link
              to="/entertainment"
              className="flex flex-shrink-0 items-center gap-1 text-[14px] font-medium text-[#095F6D] transition-opacity hover:opacity-80 sm:text-[16px]"
            >
              Daha çox
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {isLoading && pageData.content.length === 0 ? (
          <div className="flex min-h-[260px] items-center justify-center gap-3 rounded-[16px] border border-[#095F6D]/10 bg-white/55 text-[14px] text-[#5E929D]">
            <LoaderCircle size={24} className="animate-spin text-[#095F6D]" />
            Əyləncə videoları yüklənir...
          </div>
        ) : error && pageData.content.length === 0 ? (
          <div role="alert" className="rounded-[16px] border border-red-200 bg-red-50 px-5 py-6 text-center text-[14px] text-red-700">
            {error}
          </div>
        ) : pageData.content.length === 0 ? (
          <div className="rounded-[16px] border border-dashed border-[#095F6D]/20 bg-white/45 px-5 py-12 text-center text-[14px] text-[#5E929D]">
            Əyləncə videosu tapılmadı.
          </div>
        ) : (
          <div className="relative min-h-[260px]">
            {error && <div role="alert" className="mb-4 rounded-[14px] border border-red-200 bg-red-50 px-4 py-3 text-center text-[13px] text-red-700">{error}</div>}
            <div className={`transition-opacity duration-200 ${isLoading ? 'opacity-45' : 'opacity-100'}`}>
              <VideoGrid>
                {pageData.content.map((entertainment) => (
                  <EntertainmentCard
                    key={entertainment.id}
                    entertainment={entertainment}
                    onPlay={openModal}
                  />
                ))}
              </VideoGrid>
            </div>
            {isLoading && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-[13px] font-medium text-[#095F6D] shadow-md">
                  <LoaderCircle size={18} className="animate-spin" /> Yüklənir...
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      <VideoModal
        video={activeVideo?.video}
        videoId={activeVideo?.videoId}
        onClose={closeModal}
      />
    </section>
  )
}

export default PlayAndLearnSection
