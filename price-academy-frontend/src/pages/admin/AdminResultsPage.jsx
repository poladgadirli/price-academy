import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft, LoaderCircle, Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import AdminPagination from '../../components/admin/AdminPagination'
import AdminStudentSuccessCard from '../../components/admin/AdminStudentSuccessCard'
import DeleteSampleConfirmationModal from '../../components/admin/DeleteSampleConfirmationModal'
import StudentSuccessFormModal from '../../components/admin/StudentSuccessFormModal'
import useAuth from '../../context/useAuth'
import {
  createStudentSuccess,
  deleteStudentSuccess,
  getStudentSuccessById,
  getStudentSuccessPage,
  updateStudentSuccess,
} from '../../services/studentSuccessService'

const PAGE_SIZE = 10

const AdminResultsPage = () => {
  const navigate = useNavigate()
  const { token } = useAuth()
  const [requestedPage, setRequestedPage] = useState(0)
  const [pageData, setPageData] = useState({ content: [], totalPages: 0, totalElements: 0, number: 0, size: PAGE_SIZE })
  const [isLoading, setIsLoading] = useState(true)
  const [editLoadingId, setEditLoadingId] = useState(null)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)
  const [formModal, setFormModal] = useState(null)
  const [resultToDelete, setResultToDelete] = useState(null)

  const closeForm = useCallback(() => setFormModal(null), [])
  const closeDelete = useCallback(() => setResultToDelete(null), [])

  useEffect(() => {
    const controller = new AbortController()

    const loadResults = async () => {
      setIsLoading(true)
      setError('')

      try {
        const response = await getStudentSuccessPage({
          page: requestedPage,
          size: PAGE_SIZE,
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

    loadResults()
    return () => controller.abort()
  }, [refreshKey, requestedPage, token])

  const handleCreate = async (payload, studentImage, achievementImage) => {
    await createStudentSuccess(payload, studentImage, achievementImage, token)
    setRequestedPage(0)
    setSuccessMessage('Nəticə uğurla əlavə edildi.')
    setRefreshKey((current) => current + 1)
  }

  const handleEditOpen = async (selectedResult) => {
    setSuccessMessage('')
    setError('')
    setEditLoadingId(selectedResult.id)

    try {
      const detail = await getStudentSuccessById(selectedResult.id, { token })
      setFormModal({ mode: 'edit', result: detail })
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Nəticə məlumatlarını yükləmək mümkün olmadı.')
    } finally {
      setEditLoadingId(null)
    }
  }

  const handleUpdate = async (payload, studentImage, achievementImage) => {
    await updateStudentSuccess(formModal.result.id, payload, studentImage, achievementImage, token)
    setSuccessMessage('Nəticə məlumatları uğurla yeniləndi.')
    setRefreshKey((current) => current + 1)
  }

  const handleDelete = async () => {
    await deleteStudentSuccess(resultToDelete.id, token)
    setSuccessMessage('Nəticə uğurla silindi.')

    if (pageData.content.length === 1 && requestedPage > 0) {
      setRequestedPage((current) => current - 1)
    } else {
      setRefreshKey((current) => current + 1)
    }
  }

  const firstVisibleResult = pageData.number * pageData.size + 1
  const lastVisibleResult = Math.min(firstVisibleResult + pageData.content.length - 1, pageData.totalElements)

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <button type="button" onClick={() => navigate('/admin')} className="mb-7 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#095F6D] transition hover:border-[#863BFF]/30 hover:text-[#863BFF]">
        <ArrowLeft size={18} /> Admin panelə qayıt
      </button>

      <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#095F6D] sm:text-3xl">Nəticələr</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">Şagird nəticələrinə baxın və nəticə məlumatlarını idarə edin.</p>
        </div>
        <button type="button" onClick={() => { setSuccessMessage(''); setFormModal({ mode: 'create', result: null }) }} className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#863BFF] px-5 text-sm font-medium text-white shadow-lg shadow-[#863BFF]/20 transition hover:bg-[#7428E8]">
          <Plus size={19} /> Yeni nəticə əlavə et
        </button>
      </div>

      {successMessage && <div role="status" className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm font-medium text-emerald-700">{successMessage}</div>}
      {error && <div role="alert" className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">{error}</div>}

      {isLoading ? (
        <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white text-slate-500">
          <LoaderCircle size={28} className="animate-spin text-[#863BFF]" />
          <p className="text-sm">Nəticələr yüklənir...</p>
        </div>
      ) : pageData.content.length === 0 ? (
        <div className="flex min-h-64 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-5 text-center text-sm text-slate-500">Hələ nəticə əlavə edilməyib.</div>
      ) : (
        <>
          <p className="mb-5 text-sm text-slate-500">{firstVisibleResult}–{lastVisibleResult} / {pageData.totalElements} nəticə</p>
          <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {pageData.content.map((result) => (
              <AdminStudentSuccessCard
                key={result.id}
                result={result}
                isEditLoading={editLoadingId === result.id}
                onEdit={handleEditOpen}
                onDelete={(selectedResult) => { setSuccessMessage(''); setResultToDelete(selectedResult) }}
              />
            ))}
          </div>
          <AdminPagination currentPage={pageData.number} totalPages={pageData.totalPages} onPageChange={setRequestedPage} />
        </>
      )}

      {formModal && (
        <StudentSuccessFormModal
          mode={formModal.mode}
          result={formModal.result}
          onClose={closeForm}
          onSubmit={formModal.mode === 'create' ? handleCreate : handleUpdate}
        />
      )}

      {resultToDelete && (
        <DeleteSampleConfirmationModal
          sample={{ ...resultToDelete, title: resultToDelete.studentName }}
          onClose={closeDelete}
          question="Bu şagirdin nəticəsini silmək istədiyinizə əminsiniz?"
          onConfirm={handleDelete}
          fallbackMessage="Nəticəni silmək mümkün olmadı."
        />
      )}
    </main>
  )
}

export default AdminResultsPage
