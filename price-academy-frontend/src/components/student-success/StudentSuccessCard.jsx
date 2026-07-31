import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import StudentImage from './StudentImage'

const StudentSuccessCard = ({ result }) => (
  <article className="group flex h-full w-full flex-col overflow-hidden rounded-[22px] border border-[#DCE8EA] bg-white shadow-[0_12px_30px_-18px_rgba(9,95,109,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-[#B9D2D7] hover:shadow-[0_18px_40px_-18px_rgba(9,95,109,0.45)]">
    <div className="relative aspect-[4/3] overflow-hidden bg-[#EAF2F3]">
      <StudentImage
        src={result.studentImageUrl}
        alt={result.studentName}
        className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#062F36]/25 to-transparent" />
    </div>

    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#5E929D]">
        {result.studentName}
      </p>
      <h2 className="mt-2 line-clamp-2 text-[19px] font-semibold leading-7 text-[#095F6D]">
        {result.title}
      </h2>

      <Link
        to={`/results/${result.id}`}
        className="mt-6 inline-flex w-max items-center gap-2 rounded-[9px] bg-[#0E5D6C] px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#074753] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3E7D89]/25"
      >
        Ətraflı bax
        <ArrowUpRight size={17} aria-hidden="true" />
      </Link>
    </div>
  </article>
)

export default StudentSuccessCard
