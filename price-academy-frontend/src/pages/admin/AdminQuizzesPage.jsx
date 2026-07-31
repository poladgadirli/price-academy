import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft, LoaderCircle, Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import AdminPagination from '../../components/admin/AdminPagination'
import AdminQuizCard from '../../components/admin/AdminQuizCard'
import DeleteSampleConfirmationModal from '../../components/admin/DeleteSampleConfirmationModal'
import QuizFormModal from '../../components/admin/QuizFormModal'
import VideoModal from '../../components/VideoModal'
import useAuth from '../../context/useAuth'
import { getPrograms } from '../../services/programService'
import { createQuiz, deleteQuiz, getQuizzesPage, updateQuiz } from '../../services/quizService'

const PAGE_SIZE = 16

const AdminQuizzesPage = () => {
  const navigate = useNavigate()
  const { token } = useAuth()
  const [programs, setPrograms] = useState([])
  const [programError, setProgramError] = useState('')
  const [areProgramsLoading, setAreProgramsLoading] = useState(true)
  const [selectedProgramId, setSelectedProgramId] = useState('')
  const [requestedPage, setRequestedPage] = useState(0)
  const [pageData, setPageData] = useState({ content: [], totalPages: 0, totalElements: 0, number: 0, size: PAGE_SIZE })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)
  const [formModal, setFormModal] = useState(null)
  const [quizToDelete, setQuizToDelete] = useState(null)
  const [activeVideo, setActiveVideo] = useState(null)

  const closeForm = useCallback(() => setFormModal(null), [])
  const closeDelete = useCallback(() => setQuizToDelete(null), [])
  const closeVideo = useCallback(() => setActiveVideo(null), [])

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

    const loadQuizzes = async () => {
      setIsLoading(true)
      setError('')
      try {
        const response = await getQuizzesPage({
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

    loadQuizzes()
    return () => controller.abort()
  }, [refreshKey, requestedPage, selectedProgramId, token])

  const handleCreate = async (payload) => {
    await createQuiz(payload, token)
    setSelectedProgramId(String(payload.programId))
    setRequestedPage(0)
    setSuccessMessage('Quiz uğurla əlavə edildi.')
    setRefreshKey((current) => current + 1)
  }

  const handleUpdate = async (payload) => {
    await updateQuiz(formModal.quiz.id, payload, token)
    setSuccessMessage('Quiz uğurla redaktə edildi.')
    setRefreshKey((current) => current + 1)
  }

  const handleDelete = async () => {
    await deleteQuiz(quizToDelete.id, token)
    setSuccessMessage('Quiz uğurla silindi.')

    if (pageData.content.length === 1 && requestedPage > 0) {
      setRequestedPage((current) => current - 1)
    } else {
      setRefreshKey((current) => current + 1)
    }
  }

  const firstVisibleQuiz = pageData.number * pageData.size + 1
  const lastVisibleQuiz = Math.min(firstVisibleQuiz + pageData.content.length - 1, pageData.totalElements)

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <button type="button" onClick={() => navigate('/admin')} className="mb-7 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#095F6D] transition hover:border-[#863BFF]/30 hover:text-[#863BFF]">
        <ArrowLeft size={18} />
        Admin panelə qayıt
      </button>

      <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#095F6D] sm:text-3xl">Quizlər</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">Qısa dərs videoları ilə bağlı quizlərə baxın və onları idarə edin.</p>
        </div>
        <button type="button" onClick={() => { setSuccessMessage(''); setFormModal({ mode: 'create', quiz: null }) }} className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#863BFF] px-5 text-sm font-medium text-white shadow-lg shadow-[#863BFF]/20 transition hover:bg-[#7428E8]">
          <Plus size={19} /> Əlavə et
        </button>
      </div>

      {successMessage && <div role="status" className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm font-medium text-emerald-700">{successMessage}</div>}

      <div className="mb-8 w-full sm:max-w-sm">
        <label htmlFor="quiz-program-filter" className="mb-2 block text-sm font-medium text-[#095F6D]">Xidmət üzrə filter</label>
        <select
          id="quiz-program-filter"
          value={selectedProgramId}
          onChange={(event) => { setSuccessMessage(''); setSelectedProgramId(event.target.value); setRequestedPage(0) }}
          disabled={areProgramsLoading}
          className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none transition focus:border-[#863BFF] focus:ring-4 focus:ring-[#863BFF]/10 disabled:cursor-wait disabled:opacity-60"
        >
          <option value="">Bütün xidmətlər</option>
          {programs.map((program) => <option key={program.id} value={program.id}>{program.name}</option>)}
        </select>
        {programError && <p role="alert" className="mt-2 text-sm text-red-600">{programError}</p>}
      </div>

      {error && <div role="alert" className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">{error}</div>}

      {isLoading ? (
        <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white text-slate-500">
          <LoaderCircle size={28} className="animate-spin text-[#863BFF]" />
          <p className="text-sm">Quizlər yüklənir...</p>
        </div>
      ) : pageData.content.length === 0 ? (
        <div className="flex min-h-64 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-5 text-center text-sm text-slate-500">
          {selectedProgramId ? 'Bu xidmət üzrə quiz tapılmadı.' : 'Quiz tapılmadı.'}
        </div>
      ) : (
        <>
          <p className="mb-5 text-sm text-slate-500">{firstVisibleQuiz}–{lastVisibleQuiz} / {pageData.totalElements} quiz</p>
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            {pageData.content.map((quiz) => (
              <AdminQuizCard
                key={quiz.id}
                quiz={quiz}
                onPlay={(video, videoId) => setActiveVideo({ video, videoId })}
                onEdit={(selectedQuiz) => { setSuccessMessage(''); setFormModal({ mode: 'edit', quiz: selectedQuiz }) }}
                onDelete={(selectedQuiz) => { setSuccessMessage(''); setQuizToDelete(selectedQuiz) }}
              />
            ))}
          </div>
          <AdminPagination currentPage={pageData.number} totalPages={pageData.totalPages} onPageChange={setRequestedPage} />
        </>
      )}

      <VideoModal video={activeVideo?.video} videoId={activeVideo?.videoId} onClose={closeVideo} />

      {formModal && (
        <QuizFormModal
          mode={formModal.mode}
          quiz={formModal.quiz}
          programs={programs}
          onClose={closeForm}
          onSubmit={formModal.mode === 'create' ? handleCreate : handleUpdate}
        />
      )}

      {quizToDelete && (
        <DeleteSampleConfirmationModal
          sample={quizToDelete}
          onClose={closeDelete}
          question="Bu quizi silmək istədiyinizə əminsiniz?"
          onConfirm={handleDelete}
          fallbackMessage="Quizi silmək mümkün olmadı."
        />
      )}
    </main>
  )
}

export default AdminQuizzesPage
