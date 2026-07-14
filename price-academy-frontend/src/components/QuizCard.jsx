import { useState } from 'react';
import { Lightbulb } from 'lucide-react';
import QuizOptions from './QuizOptions';
import VideoCard from './VideoCard';

const QuizCard = ({ quiz, onPlay }) => {
  const [selectedOptionId, setSelectedOptionId] = useState(null);
  const hasAnswered = selectedOptionId !== null;
  const isCorrect = selectedOptionId === quiz.correctOption;
  const options = [
    { id: 'A', text: quiz.optionA },
    { id: 'B', text: quiz.optionB },
    { id: 'C', text: quiz.optionC },
  ];
  const correctOption = options.find((option) => option.id === quiz.correctOption);
  const explanation = typeof quiz.explanation === 'string' ? quiz.explanation.trim() : '';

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
        {hasAnswered && explanation && (
          <div className="mb-[20px] rounded-[14px] border border-[#C9DFE3] bg-[#F1F8F9] px-[16px] py-[15px] text-[#315B63] sm:px-[18px]">
            <div className="mb-[7px] flex items-center gap-2 text-[14px] font-semibold text-[#095F6D]">
              <Lightbulb size={18} aria-hidden="true" />
              <span>İzah</span>
            </div>
            <p className="whitespace-pre-wrap break-words text-[14px] leading-6">
              {explanation}
            </p>
          </div>
        )}

        <h3 className="mb-[20px] text-[18px] font-semibold leading-[26px] text-[#095F6D] md:text-[20px]">
          {quiz.title}
        </h3>

        <div className="border-t border-[#E2ECEE] pt-[20px]">
          <p className="mb-[16px] text-[16px] font-medium leading-[25px] text-[#244B53] md:text-[17px]">
            {quiz.description}
          </p>

          <QuizOptions
            options={options}
            correctOptionId={quiz.correctOption}
            selectedOptionId={selectedOptionId}
            onSelect={setSelectedOptionId}
          />

          {hasAnswered ? (
            <div className="mt-[18px] flex min-h-[56px] flex-col justify-center gap-1" aria-live="polite">
              <p className={`text-[15px] font-semibold ${isCorrect ? 'text-[#18794E]' : 'text-[#C43D3D]'}`}>
                {isCorrect ? 'Doğru cavab' : 'Yanlış cavab'}
              </p>
              {correctOption && (
                <p className="text-[13px] leading-5 text-[#5E777D]">
                  Düzgün cavab: <span className="font-semibold text-[#17633F]">{correctOption.id} — {correctOption.text}</span>
                </p>
              )}
            </div>
          ) : (
            <div className="mt-[18px] min-h-[56px]" aria-hidden="true" />
          )}
        </div>
      </div>
    </article>
  );
};

export default QuizCard;
