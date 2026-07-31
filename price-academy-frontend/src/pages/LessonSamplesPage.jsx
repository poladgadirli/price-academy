import { useCallback, useEffect, useState } from 'react'
import { LoaderCircle } from 'lucide-react'
import Footer from '../components/Footer'
import Pagination from '../components/Pagination'
import SampleCard from '../components/samples/SampleCard'
import SampleGrid from '../components/samples/SampleGrid'
import SampleVideoModal from '../components/samples/SampleVideoModal'
import { getLessonSamplesPage } from '../services/lessonSampleService'
import { getPrograms } from '../services/programService'

const PAGE_SIZE = 16

const LessonSamplesPage = () => {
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

    const loadSamples = async () => {
      setIsLoading(true)
      setError('')

      try {
        const response = await getLessonSamplesPage({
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

    loadSamples()
    return () => controller.abort()
  }, [requestedPage, selectedProgramId])

  const handleProgramChange = (event) => {
    setSelectedProgramId(event.target.value)
    setRequestedPage(0)
  }

  return (
    <>
      <main className="video-gallery-page min-h-[calc(100vh-76px)] bg-[#EEF4FE]">
        <div className="mx-auto w-full max-w-[1480px] px-5 py-12 md:px-12 md:py-16 lg:px-16 lg:py-20">
          <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between md:mb-12">
            <div>
              <h1 className="text-[28px] font-semibold text-[#095F6D] md:text-[36px]">Dərs nümunələri</h1>
              <p className="mt-2 text-sm leading-6 text-[#5E929D]">Xidmətlərimiz üzrə real dərs nümunələrinə baxın.</p>
            </div>

            <div className="w-full sm:max-w-[320px]">
              <label htmlFor="public-sample-program-filter" className="mb-2 block text-sm font-medium text-[#095F6D]">Xidmət üzrə filter</label>
              <select
                id="public-sample-program-filter"
                value={selectedProgramId}
                onChange={handleProgramChange}
                disabled={areProgramsLoading}
                className="h-12 w-full rounded-xl border border-[#095F6D]/15 bg-white px-4 text-sm text-slate-700 outline-none transition focus:border-[#095F6D] focus:ring-4 focus:ring-[#095F6D]/10 disabled:cursor-wait disabled:opacity-60"
              >
                <option value="">Bütün xidmətlər</option>
                {programs.map((program) => <option key={program.id} value={program.id}>{program.name}</option>)}
              </select>
              {programError && <p role="alert" className="mt-2 text-xs text-red-600">{programError}</p>}
            </div>
          </div>

          {isLoading ? (
            <div className="flex min-h-[320px] items-center justify-center gap-3 rounded-[16px] border border-[#095F6D]/10 bg-white/55 text-[14px] text-[#5E929D]">
              <LoaderCircle size={26} className="animate-spin text-[#095F6D]" />
              Dərs nümunələri yüklənir...
            </div>
          ) : error ? (
            <div role="alert" className="rounded-[16px] border border-red-200 bg-red-50 px-5 py-6 text-center text-[14px] text-red-700">{error}</div>
          ) : pageData.content.length === 0 ? (
            <div className="flex min-h-[260px] items-center justify-center rounded-[16px] border border-dashed border-[#095F6D]/20 bg-white/45 px-5 text-center text-[14px] text-[#5E929D]">
              {selectedProgramId ? 'Bu xidmət üzrə dərs nümunəsi tapılmadı.' : 'Dərs nümunəsi tapılmadı.'}
            </div>
          ) : (
            <>
              <SampleGrid className="video-gallery-page__grid gap-x-6 gap-y-10 md:grid-cols-3">
                {pageData.content.map((sample) => (
                  <SampleCard
                    key={sample.id}
                    sample={sample}
                    onPlay={(video, videoId) => setActiveVideo({ video, videoId })}
                    className="video-gallery-page__card"
                    thumbnailClassName="video-gallery-page__thumbnail"
                  />
                ))}
              </SampleGrid>

              <Pagination
                currentPage={pageData.number + 1}
                totalPages={pageData.totalPages}
                onPageChange={(page) => {
                  setRequestedPage(page - 1)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              />
            </>
          )}
        </div>

        <SampleVideoModal activeVideo={activeVideo} onClose={closeModal} />
      </main>
      <Footer />
    </>
  )
}

export default LessonSamplesPage
