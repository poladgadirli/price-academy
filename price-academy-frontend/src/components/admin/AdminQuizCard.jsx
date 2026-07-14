import { CheckCircle2, Pencil, Trash2 } from 'lucide-react'
import VideoCard from '../VideoCard'

const optionLabels = {
  A: 'A',
  B: 'B',
  C: 'C',
}

const AdminQuizCard = ({ quiz, onPlay, onEdit, onDelete }) => {
  const options = [
    { key: 'A', text: quiz.optionA },
    { key: 'B', text: quiz.optionB },
    { key: 'C', text: quiz.optionC },
  ]

  return (
    <article className="overflow-hidden rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/80 sm:p-5">
      <div className="grid gap-5 sm:grid-cols-[210px_1fr]">
        <VideoCard
          video={quiz}
          onPlay={onPlay}
          showTitle={false}
          className="max-w-none gap-0"
          thumbnailClassName="h-auto aspect-video"
        />

        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wide text-[#863BFF]">{quiz.programName}</p>
          <h2 className="mt-1 text-lg font-semibold text-[#095F6D]">{quiz.title}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">{quiz.description}</p>

          <div className="mt-4 space-y-2">
            {options.map((option) => {
              const isCorrect = quiz.correctOption === option.key

              return (
                <div
                  key={option.key}
                  className={`flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-sm ${
                    isCorrect
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-slate-200 bg-slate-50 text-slate-600'
                  }`}
                >
                  <span className="font-semibold">{optionLabels[option.key]}.</span>
                  <span className="min-w-0 flex-1 break-words">{option.text}</span>
                  {isCorrect && <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-600" aria-label="Düzgün cavab" />}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
        <span className="rounded-lg bg-slate-100 px-2.5 py-1">Sıra: {quiz.displayOrder}</span>
        <span className={`rounded-lg px-2.5 py-1 ${quiz.showOnMainPage ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100'}`}>
          {quiz.showOnMainPage ? 'Əsas səhifədə göstərilir' : 'Əsas səhifədə göstərilmir'}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button type="button" onClick={() => onEdit(quiz)} className="flex items-center justify-center gap-2 rounded-xl bg-emerald-50 px-3 py-2.5 text-sm font-medium text-emerald-700 transition hover:bg-emerald-600 hover:text-white">
          <Pencil size={17} /> Redaktə et
        </button>
        <button type="button" onClick={() => onDelete(quiz)} className="flex items-center justify-center gap-2 rounded-xl bg-red-50 px-3 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-600 hover:text-white">
          <Trash2 size={17} /> Sil
        </button>
      </div>
    </article>
  )
}

export default AdminQuizCard
