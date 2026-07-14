import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import QuizOptions from './QuizOptions';
import VideoCard from './VideoCard';

const QuizCard = ({ quiz, onPlay }) => {
  const [selectedOptionId, setSelectedOptionId] = useState(null);
  const hasAnswered = selectedOptionId !== null;
  const isCorrect = selectedOptionId === quiz.correctOptionId;

  return (
    <article className="overflow-hidden rounded-[20px] border border-[#D7E7EA] bg-white shadow-[0_8px_30px_rgba(9,95,109,0.08)]">
      <VideoCard
        video={quiz}
        onPlay={onPlay}
        showTitle={false}
        className="!max-w-none !gap-0"
        thumbnailClassName="aspect-video !h-auto !rounded-none"
      />

      <div className="flex flex-col p-[20px] sm:p-[24px] md:p-[28px]">
        <h3 className="mb-[20px] text-[18px] font-semibold leading-[26px] text-[#095F6D] md:text-[20px]">
          {quiz.title}
        </h3>

        <div className="border-t border-[#E2ECEE] pt-[20px]">
          <p className="mb-[16px] text-[16px] font-medium leading-[25px] text-[#244B53] md:text-[17px]">
            {quiz.question}
          </p>

          <QuizOptions
            options={quiz.options}
            correctOptionId={quiz.correctOptionId}
            selectedOptionId={selectedOptionId}
            onSelect={setSelectedOptionId}
          />

          <div
            className={`mt-[18px] flex min-h-[40px] items-center justify-between gap-4 ${hasAnswered ? 'visible' : 'invisible'}`}
            aria-live="polite"
          >
            <p className={`text-[15px] font-semibold ${isCorrect ? 'text-[#18794E]' : 'text-[#C43D3D]'}`}>
              {isCorrect ? 'Doğru cavab' : 'Yanlış cavab'}
            </p>
            <button
              type="button"
              onClick={() => setSelectedOptionId(null)}
              className="flex items-center gap-2 rounded-[8px] border border-[#B8D1D6] px-[12px] py-[8px] text-[13px] font-medium text-[#095F6D] transition-colors hover:border-[#5E929D] hover:bg-[#F1F8F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5E929D] focus-visible:ring-offset-2"
            >
              <RotateCcw size={15} aria-hidden="true" />
              Cavabı sıfırla
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default QuizCard;
