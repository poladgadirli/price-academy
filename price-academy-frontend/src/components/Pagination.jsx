import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => (
  <nav className="mt-14 flex items-center justify-center gap-5 md:mt-16" aria-label="Səhifələmə">
    <button
      type="button"
      onClick={() => onPageChange(currentPage - 1)}
      disabled={currentPage === 1}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-[#095F6D]/25 bg-white text-[#095F6D] transition-colors hover:bg-[#095F6D] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-[#095F6D]"
      aria-label="Əvvəlki səhifə"
    >
      <ChevronLeft size={22} aria-hidden="true" />
    </button>

    <span className="min-w-16 text-center text-[16px] font-medium text-[#095F6D]" aria-live="polite">
      {currentPage} / {totalPages}
    </span>

    <button
      type="button"
      onClick={() => onPageChange(currentPage + 1)}
      disabled={currentPage === totalPages}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-[#095F6D]/25 bg-white text-[#095F6D] transition-colors hover:bg-[#095F6D] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-[#095F6D]"
      aria-label="Növbəti səhifə"
    >
      <ChevronRight size={22} aria-hidden="true" />
    </button>
  </nav>
);

export default Pagination;
