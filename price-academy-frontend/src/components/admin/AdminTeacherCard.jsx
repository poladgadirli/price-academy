import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import TeacherCard from '../TeacherCard'

const AdminTeacherCard = ({ teacher, onEdit, onDelete }) => {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <article className="w-full max-w-[326px] rounded-[24px] bg-white p-3 shadow-sm ring-1 ring-slate-200/80">
      <TeacherCard
        teacher={teacher}
        isExpanded={isExpanded}
        onToggle={() => setIsExpanded((current) => !current)}
      />

      <div className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-500">
        Sıra nömrəsi: <span className="font-semibold text-[#095F6D]">{teacher.displayOrder}</span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <button type="button" onClick={() => onEdit(teacher)} className="flex items-center justify-center gap-2 rounded-xl bg-emerald-50 px-2 py-2.5 text-sm font-medium text-emerald-700 transition hover:bg-emerald-600 hover:text-white">
          <Pencil size={17} /> Redaktə et
        </button>
        <button type="button" onClick={() => onDelete(teacher)} className="flex items-center justify-center gap-2 rounded-xl bg-red-50 px-2 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-600 hover:text-white">
          <Trash2 size={17} /> Sil
        </button>
      </div>
    </article>
  )
}

export default AdminTeacherCard
