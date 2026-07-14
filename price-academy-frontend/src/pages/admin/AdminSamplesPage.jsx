import { useCallback, useState } from 'react'
import { ArrowLeft, Pencil, Plus, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import DeleteSampleConfirmationModal from '../../components/admin/DeleteSampleConfirmationModal'
import SampleFormModal from '../../components/admin/SampleFormModal'
import VideoCard from '../../components/VideoCard'
import VideoGrid from '../../components/VideoGrid'
import VideoModal from '../../components/VideoModal'
import lessonSamples from '../../data/lessonSamples'

const AdminSamplesPage = () => {
  const navigate = useNavigate()
  const [activeVideo, setActiveVideo] = useState(null)
  const [formModal, setFormModal] = useState(null)
  const [sampleToDelete, setSampleToDelete] = useState(null)
  const closeVideo = useCallback(() => setActiveVideo(null), [])
  const closeForm = useCallback(() => setFormModal(null), [])
  const closeDelete = useCallback(() => setSampleToDelete(null), [])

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

      <VideoGrid>
        {lessonSamples.map((sample) => (
          <article key={sample.id} className="w-full max-w-[302px] rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200/80">
            <VideoCard
              video={sample}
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
