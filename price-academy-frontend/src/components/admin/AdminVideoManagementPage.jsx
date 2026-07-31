import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft, LoaderCircle, Pencil, Plus, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import useAuth from '../../context/useAuth'
import { getPrograms } from '../../services/programService'
import AdminPagination from './AdminPagination'
import DeleteSampleConfirmationModal from './DeleteSampleConfirmationModal'
import SampleFormModal from './SampleFormModal'
import VideoCard from '../VideoCard'
import VideoGrid from '../VideoGrid'
import VideoModal from '../VideoModal'

const PAGE_SIZE = 16

const AdminVideoManagementPage = ({
  title,
  description,
  filterId,
  fetchPage,
  loadingMessage,
  emptyMessage,
  filteredEmptyMessage,
  countLabel,
  createModalTitle,
  editModalTitle,
  deleteQuestion,
  showMetadata = false,
  createItem,
  createSuccessMessage,
  enableFullEdit = false,
  updateItem,
  updateSuccessMessage,
  updateFallbackMessage,
  urlField = 'youtubeUrl',
  deleteItem,
  deleteSuccessMessage,
  deleteFallbackMessage,
}) => {
  const navigate = useNavigate()
  const { token } = useAuth()
  const [activeVideo, setActiveVideo] = useState(null)
  const [formModal, setFormModal] = useState(null)
  const [itemToDelete, setItemToDelete] = useState(null)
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
  const [successMessage, setSuccessMessage] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)
  const closeVideo = useCallback(() => setActiveVideo(null), [])
  const closeForm = useCallback(() => setFormModal(null), [])
  const closeDelete = useCallback(() => setItemToDelete(null), [])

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

    const loadItems = async () => {
      setIsLoading(true)
      setError('')

      try {
        const response = await fetchPage({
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

    loadItems()
    return () => controller.abort()
  }, [fetchPage, refreshKey, requestedPage, selectedProgramId, token])

  const handleProgramChange = (event) => {
    setSuccessMessage('')
    setSelectedProgramId(event.target.value)
    setRequestedPage(0)
  }

  const handleCreate = async (data) => {
    await createItem(data, token)
    setSelectedProgramId(String(data.programId))
    setRequestedPage(0)
    setSuccessMessage(createSuccessMessage)
    setRefreshKey((current) => current + 1)
  }

  const handleUpdate = async (data) => {
    await updateItem(formModal.item.id, data, token)
    setSuccessMessage(updateSuccessMessage)
    setRefreshKey((current) => current + 1)
  }

  const handleDelete = async () => {
    await deleteItem(itemToDelete.id, token)
    setSuccessMessage(deleteSuccessMessage)

    if (pageData.content.length === 1 && requestedPage > 0) {
      setRequestedPage((current) => current - 1)
    } else {
      setRefreshKey((current) => current + 1)
    }
  }

  const firstVisibleItem = pageData.number * pageData.size + 1
  const lastVisibleItem = Math.min(firstVisibleItem + pageData.content.length - 1, pageData.totalElements)

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <button type="button" onClick={() => navigate('/admin')} className="mb-7 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#095F6D] transition hover:border-[#863BFF]/30 hover:text-[#863BFF]">
        <ArrowLeft size={18} />
        Admin panelə qayıt
      </button>

      <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#095F6D] sm:text-3xl">{title}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{description}</p>
        </div>
        <button type="button" onClick={() => { setSuccessMessage(''); setFormModal({ mode: 'create', item: null }) }} className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#863BFF] px-5 text-sm font-medium text-white shadow-lg shadow-[#863BFF]/20 transition hover:bg-[#7428E8]">
          <Plus size={19} />
          Əlavə et
        </button>
      </div>

      {successMessage && (
        <div role="status" className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm font-medium text-emerald-700">
          {successMessage}
        </div>
      )}

      <div className="mb-8 w-full sm:max-w-sm">
        <label htmlFor={filterId} className="mb-2 block text-sm font-medium text-[#095F6D]">Xidmət üzrə filter</label>
        <select id={filterId} value={selectedProgramId} onChange={handleProgramChange} disabled={areProgramsLoading} className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none transition focus:border-[#863BFF] focus:ring-4 focus:ring-[#863BFF]/10 disabled:cursor-wait disabled:opacity-60">
          <option value="">Bütün xidmətlər</option>
          {programs.map((program) => <option key={program.id} value={program.id}>{program.name}</option>)}
        </select>
        {programError && <p role="alert" className="mt-2 text-sm text-red-600">{programError}</p>}
      </div>

      {error && <div role="alert" className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">{error}</div>}

      {isLoading ? (
        <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white text-slate-500">
          <LoaderCircle size={28} className="animate-spin text-[#863BFF]" />
          <p className="text-sm">{loadingMessage}</p>
        </div>
      ) : pageData.content.length === 0 ? (
        <div className="flex min-h-64 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-5 text-center text-sm text-slate-500">
          {selectedProgramId ? filteredEmptyMessage : emptyMessage}
        </div>
      ) : (
        <>
          <p className="mb-5 text-sm text-slate-500">{firstVisibleItem}–{lastVisibleItem} / {pageData.totalElements} {countLabel}</p>
          <VideoGrid>
            {pageData.content.map((item) => (
              <article key={item.id} className="w-full max-w-[302px] rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200/80">
                <VideoCard video={{ ...item, youtubeUrl: item[urlField], subtitle: item.programName }} onPlay={(video, videoId) => setActiveVideo({ video, videoId })} showSubtitle className="max-w-none gap-[18px]" thumbnailClassName="h-auto aspect-[4/3]" />
                {showMetadata && (
                  <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-500">
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1">Sıra: {item.displayOrder}</span>
                    <span className={`rounded-lg px-2.5 py-1 ${item.showOnMainPage ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100'}`}>
                      {item.showOnMainPage ? 'Əsas səhifədə göstərilir' : 'Əsas səhifədə göstərilmir'}
                    </span>
                  </div>
                )}
                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
                  <button type="button" onClick={() => { setSuccessMessage(''); setFormModal({ mode: 'edit', item }) }} title="Redaktə et" className="flex items-center justify-center gap-2 rounded-xl bg-emerald-50 px-3 py-2.5 text-sm font-medium text-emerald-700 transition hover:bg-emerald-600 hover:text-white">
                    <Pencil size={17} /> Redaktə et
                  </button>
                  <button type="button" onClick={() => { setSuccessMessage(''); setItemToDelete(item) }} title="Sil" className="flex items-center justify-center gap-2 rounded-xl bg-red-50 px-3 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-600 hover:text-white">
                    <Trash2 size={17} /> Sil
                  </button>
                </div>
              </article>
            ))}
          </VideoGrid>
          <AdminPagination currentPage={pageData.number} totalPages={pageData.totalPages} onPageChange={setRequestedPage} />
        </>
      )}

      <VideoModal video={activeVideo?.video} videoId={activeVideo?.videoId} onClose={closeVideo} />
      {formModal && (
        <SampleFormModal
          mode={formModal.mode}
          sample={formModal.item}
          onClose={closeForm}
          createTitle={createModalTitle}
          editTitle={editModalTitle}
          programs={programs}
          onSubmit={formModal.mode === 'create' && createItem
            ? handleCreate
            : formModal.mode === 'edit' && updateItem
              ? handleUpdate
              : undefined}
          enableFullEdit={enableFullEdit}
          submitFallbackMessage={formModal.mode === 'edit' ? updateFallbackMessage : undefined}
          urlField={urlField}
        />
      )}
      {itemToDelete && (
        <DeleteSampleConfirmationModal
          sample={itemToDelete}
          onClose={closeDelete}
          question={deleteQuestion}
          onConfirm={deleteItem ? handleDelete : undefined}
          fallbackMessage={deleteFallbackMessage}
        />
      )}
    </main>
  )
}

export default AdminVideoManagementPage
