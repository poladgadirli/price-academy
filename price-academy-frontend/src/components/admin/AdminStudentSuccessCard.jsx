import { Pencil, Trash2 } from 'lucide-react'
import StudentImage from '../student-success/StudentImage'

const AdminStudentSuccessCard = ({ result, onEdit, onDelete, isEditLoading }) => (
  <article className="flex h-full w-full max-w-[326px] flex-col rounded-[24px] bg-white p-3 shadow-sm ring-1 ring-slate-200/80">
    <div className="overflow-hidden rounded-[18px] border border-[#DCE8EA] bg-[#EAF2F3]">
      <div className="aspect-[4/3] overflow-hidden">
        <StudentImage
          src={result.studentImageUrl}
          alt={result.studentName}
          className="h-full w-full"
          placeholderClassName="p-7"
        />
      </div>
      <div className="min-h-[116px] bg-white px-4 py-4">
        <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-slate-400">{result.studentName}</p>
        <h2 className="mt-2 line-clamp-2 text-[17px] font-semibold leading-6 text-[#095F6D]">{result.title}</h2>
      </div>
    </div>

    <div className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-500">
      Sıra nömrəsi: <span className="font-semibold text-[#095F6D]">{result.displayOrder}</span>
    </div>

    <div className="mt-auto grid grid-cols-2 gap-2 pt-3">
      <button
        type="button"
        onClick={() => onEdit(result)}
        disabled={isEditLoading}
        className="flex items-center justify-center gap-2 rounded-xl bg-emerald-50 px-2 py-2.5 text-sm font-medium text-emerald-700 transition hover:bg-emerald-600 hover:text-white disabled:cursor-wait disabled:opacity-60"
      >
        <Pencil size={17} /> {isEditLoading ? 'Yüklənir...' : 'Redaktə et'}
      </button>
      <button type="button" onClick={() => onDelete(result)} disabled={isEditLoading} className="flex items-center justify-center gap-2 rounded-xl bg-red-50 px-2 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-600 hover:text-white disabled:opacity-60">
        <Trash2 size={17} /> Sil
      </button>
    </div>
  </article>
)

export default AdminStudentSuccessCard
