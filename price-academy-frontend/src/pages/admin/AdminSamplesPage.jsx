import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft, LoaderCircle, Pencil, Plus, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import useAuth from '../../context/useAuth'
import AdminPagination from '../../components/admin/AdminPagination'
import DeleteSampleConfirmationModal from '../../components/admin/DeleteSampleConfirmationModal'
import SampleFormModal from '../../components/admin/SampleFormModal'
import VideoCard from '../../components/VideoCard'
import VideoGrid from '../../components/VideoGrid'
import VideoModal from '../../components/VideoModal'
import { getLessonSamplesPage } from '../../services/lessonSampleService'
import { getPrograms } from '../../services/programService'

const PAGE_SIZE = 16

const AdminSamplesPage = () => {
  const navigate = useNavigate()
  const { token } = useAuth()
  const [activeVideo, setActiveVideo] = useState(null)
  const [formModal, setFormModal] = useState(null)
  const [sampleToDelete, setSampleToDelete] = useState(null)
  const [requestedPage, setRequestedPage] = useState(0)
  const [selectedProgramId, setSelectedProgramId] = useState('')
  const [programs, setPrograms] = useState([])
  const [areProgramsLoading, setAreProgramsLoading] = useState(true)
  const [programError, setProgramError] = useState('')
  const [pageData, setPageData] = useState({
    content: [],
    totalPages: 0,
    totalElements: 0,
    number: 0,
    size: PAGE_SIZE,
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const closeVideo = useCallback(() => setActiveVideo(null), [])
  const closeForm = useCallback(() => setFormModal(null), [])
  const closeDelete = useCallback(() => setSampleToDelete(null), [])

  useEffect(() => {
    const controller = new AbortController()

    const loadPrograms = async () => {
      setAreProgramsLoading(true)
      setProgramError('')

      try {
        setPrograms(await getPrograms({ token, signal: controller.signal }))
      } catch (requestError) {
        if (requestError.name !== 'AbortError') setProgramError(requestError.message)
      } finally {
        if (!controller.signal.aborted) setAreProgramsLoading(false)
      }
    }

    loadPrograms()
    return () => controller.abort()
  }, [token])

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
          token,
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
  }, [requestedPage, selectedProgramId, token])

  const handleProgramChange = (event) => {
    setSelectedProgramId(event.target.value)
    setRequestedPage(0)
  }

  const firstVisibleItem = pageData.number * pageData.size + 1
  const lastVisibleItem = Math.min(firstVisibleItem + pageData.content.length - 1, pageData.totalElements)

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <button
        type="button"
        onClick={() => navigate('/admin')}
        className="mb-7 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#095F6D] transition hover:border-[#863BFF]/30 hover:text-[#863BFF]"
      >
        <ArrowLeft size={18} />
        Admin panelə qayıt
      </button>

      <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#095F6D] sm:text-3xl">Dərs nümunələri</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">Saytda göstərilən dərs nümunələrinə baxın və idarəetmə əməliyyatlarını seçin.</p>
        </div>
        <button
          type="button"
          onClick={() => setFormModal({ mode: 'create', sample: null })}
          className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#863BFF] px-5 text-sm font-medium text-white shadow-lg shadow-[#863BFF]/20 transition hover:bg-[#7428E8]"
        >
          <Plus size={19} />
          Əlavə et
        </button>
      </div>

      <div className="mb-8 w-full sm:max-w-sm">
        <label htmlFor="sample-program-filter" className="mb-2 block text-sm font-medium text-[#095F6D]">
          Xidmət üzrə filter
        </label>
        <select
          id="sample-program-filter"
          value={selectedProgramId}
          onChange={handleProgramChange}
          disabled={areProgramsLoading}
          className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none transition focus:border-[#863BFF] focus:ring-4 focus:ring-[#863BFF]/10 disabled:cursor-wait disabled:opacity-60"
        >
          <option value="">Bütün xidmətlər</option>
          {programs.map((program) => (
            <option key={program.id} value={program.id}>{program.name}</option>
          ))}
        </select>
        {programError && <p role="alert" className="mt-2 text-sm text-red-600">{programError}</p>}
      </div>

      {error && (
        <div role="alert" className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white text-slate-500">
          <LoaderCircle size={28} className="animate-spin text-[#863BFF]" />
          <p className="text-sm">Dərs nümunələri yüklənir...</p>
        </div>
      ) : pageData.content.length === 0 ? (
        <div className="flex min-h-64 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-5 text-center text-sm text-slate-500">
          {selectedProgramId ? 'Bu xidmət üzrə dərs nümunəsi tapılmadı' : 'Dərs nümunəsi tapılmadı.'}
        </div>
      ) : (
        <>
          <p className="mb-5 text-sm text-slate-500">
            {firstVisibleItem}–{lastVisibleItem} / {pageData.totalElements} dərs nümunəsi
          </p>

          <VideoGrid>
            {pageData.content.map((sample) => (
              <article key={sample.id} className="w-full max-w-[302px] rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200/80">
                <VideoCard
                  video={{ ...sample, subtitle: sample.programName }}
                  onPlay={(video, videoId) => setActiveVideo({ video, videoId })}
                  showSubtitle
                  className="max-w-none gap-[18px]"
                  thumbnailClassName="h-auto aspect-[4/3]"
                />

                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => setFormModal({ mode: 'edit', sample })}
                    title="Redaktə et"
                    className="flex items-center justify-center gap-2 rounded-xl bg-emerald-50 px-3 py-2.5 text-sm font-medium text-emerald-700 transition hover:bg-emerald-600 hover:text-white"
                  >
                    <Pencil size={17} />
                    Redaktə et
                  </button>
                  <button
                    type="button"
                    onClick={() => setSampleToDelete(sample)}
                    title="Sil"
                    className="flex items-center justify-center gap-2 rounded-xl bg-red-50 px-3 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-600 hover:text-white"
                  >
                    <Trash2 size={17} />
                    Sil
                  </button>
                </div>
              </article>
            ))}
          </VideoGrid>

          <AdminPagination
            currentPage={pageData.number}
            totalPages={pageData.totalPages}
            onPageChange={setRequestedPage}
          />
        </>
      )}

      <VideoModal video={activeVideo?.video} videoId={activeVideo?.videoId} onClose={closeVideo} />

      {formModal && (
        <SampleFormModal mode={formModal.mode} sample={formModal.sample} onClose={closeForm} />
      )}

      {sampleToDelete && (
        <DeleteSampleConfirmationModal sample={sampleToDelete} onClose={closeDelete} />
      )}
    </main>
  )
}

export default AdminSamplesPage
