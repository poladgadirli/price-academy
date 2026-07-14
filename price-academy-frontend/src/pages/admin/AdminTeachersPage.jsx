import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft, LoaderCircle, Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import AdminPagination from '../../components/admin/AdminPagination'
import AdminTeacherCard from '../../components/admin/AdminTeacherCard'
import DeleteSampleConfirmationModal from '../../components/admin/DeleteSampleConfirmationModal'
import TeacherFormModal from '../../components/admin/TeacherFormModal'
import useAuth from '../../context/useAuth'
import { createTeacher, deleteTeacher, getTeachersPage, updateTeacher } from '../../services/teacherService'

const PAGE_SIZE = 8

const AdminTeachersPage = () => {
  const navigate = useNavigate()
  const { token } = useAuth()
  const [requestedPage, setRequestedPage] = useState(0)
  const [pageData, setPageData] = useState({ content: [], totalPages: 0, totalElements: 0, number: 0, size: PAGE_SIZE })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)
  const [formModal, setFormModal] = useState(null)
  const [teacherToDelete, setTeacherToDelete] = useState(null)

  const closeForm = useCallback(() => setFormModal(null), [])
  const closeDelete = useCallback(() => setTeacherToDelete(null), [])

  useEffect(() => {
    const controller = new AbortController()

    const loadTeachers = async () => {
      setIsLoading(true)
      setError('')

      try {
        const response = await getTeachersPage({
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

    loadTeachers()
    return () => controller.abort()
  }, [refreshKey, requestedPage, token])

  const handleCreate = async (payload, image) => {
    await createTeacher(payload, image, token)
    setRequestedPage(0)
    setSuccessMessage('Müəllim uğurla əlavə edildi.')
    setRefreshKey((current) => current + 1)
  }

  const handleUpdate = async (payload, image) => {
    await updateTeacher(formModal.teacher.id, payload, image, token)
    setSuccessMessage('Müəllim məlumatları uğurla yeniləndi.')
    setRefreshKey((current) => current + 1)
  }

  const handleDelete = async () => {
    await deleteTeacher(teacherToDelete.id, token)
    setSuccessMessage('Müəllim uğurla silindi.')

    if (pageData.content.length === 1 && requestedPage > 0) {
      setRequestedPage((current) => current - 1)
    } else {
      setRefreshKey((current) => current + 1)
    }
  }

  const firstVisibleTeacher = pageData.number * pageData.size + 1
  const lastVisibleTeacher = Math.min(firstVisibleTeacher + pageData.content.length - 1, pageData.totalElements)

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <button type="button" onClick={() => navigate('/admin')} className="mb-7 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#095F6D] transition hover:border-[#863BFF]/30 hover:text-[#863BFF]">
        <ArrowLeft size={18} /> Admin panelə qayıt
      </button>

      <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#095F6D] sm:text-3xl">Müəllimlər</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">Müəllim heyətinə baxın və müəllim məlumatlarını idarə edin.</p>
        </div>
        <button type="button" onClick={() => { setSuccessMessage(''); setFormModal({ mode: 'create', teacher: null }) }} className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#863BFF] px-5 text-sm font-medium text-white shadow-lg shadow-[#863BFF]/20 transition hover:bg-[#7428E8]">
          <Plus size={19} /> Əlavə et
        </button>
      </div>

      {successMessage && <div role="status" className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm font-medium text-emerald-700">{successMessage}</div>}
      {error && <div role="alert" className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">{error}</div>}

      {isLoading ? (
        <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white text-slate-500">
          <LoaderCircle size={28} className="animate-spin text-[#863BFF]" />
          <p className="text-sm">Müəllimlər yüklənir...</p>
        </div>
      ) : pageData.content.length === 0 ? (
        <div className="flex min-h-64 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-5 text-center text-sm text-slate-500">Müəllim tapılmadı.</div>
      ) : (
        <>
          <p className="mb-5 text-sm text-slate-500">{firstVisibleTeacher}–{lastVisibleTeacher} / {pageData.totalElements} müəllim</p>
          <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {pageData.content.map((teacher) => (
              <AdminTeacherCard
                key={`${teacher.id}-${teacher.imageUrl}`}
                teacher={teacher}
                onEdit={(selectedTeacher) => { setSuccessMessage(''); setFormModal({ mode: 'edit', teacher: selectedTeacher }) }}
                onDelete={(selectedTeacher) => { setSuccessMessage(''); setTeacherToDelete(selectedTeacher) }}
              />
            ))}
          </div>
          <AdminPagination currentPage={pageData.number} totalPages={pageData.totalPages} onPageChange={setRequestedPage} />
        </>
      )}

      {formModal && (
        <TeacherFormModal
          mode={formModal.mode}
          teacher={formModal.teacher}
          onClose={closeForm}
          onSubmit={formModal.mode === 'create' ? handleCreate : handleUpdate}
        />
      )}

      {teacherToDelete && (
        <DeleteSampleConfirmationModal
          sample={{ ...teacherToDelete, title: teacherToDelete.fullName }}
          onClose={closeDelete}
          question="Bu müəllimi silmək istədiyinizə əminsiniz?"
          onConfirm={handleDelete}
          fallbackMessage="Müəllimi silmək mümkün olmadı."
        />
      )}
    </main>
  )
}

export default AdminTeachersPage
