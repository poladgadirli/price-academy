import { Check, X } from 'lucide-react';

const QuizOptions = ({ options, correctOptionId, selectedOptionId, onSelect }) => {
  const hasAnswered = selectedOptionId !== null;

  const getOptionStyles = (optionId) => {
    if (!hasAnswered) {
      return 'border-[#D7E7EA] bg-white text-[#244B53] hover:border-[#5E929D] hover:bg-[#F4F9FA]';
    }
    if (optionId === correctOptionId) {
      return 'border-[#49A779] bg-[#ECF8F1] text-[#17633F]';
    }
    if (optionId === selectedOptionId) {
      return 'border-[#DB6B6B] bg-[#FFF1F1] text-[#9F2F2F]';
    }
    return 'border-[#E2E9EA] bg-[#F7F9F9] text-[#84979B]';
  };

  return (
    <div className="flex flex-col gap-[10px]" aria-label="Cavab variantları">
      {options.map((option) => {
        const isCorrectOption = hasAnswered && option.id === correctOptionId;
        const isWrongSelection =
          hasAnswered && option.id === selectedOptionId && option.id !== correctOptionId;

        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onSelect(option.id)}
            disabled={hasAnswered}
            aria-pressed={selectedOptionId === option.id}
            className={`flex min-h-[50px] w-full items-center gap-[12px] rounded-[10px] border px-[14px] py-[11px] text-left text-[14px] leading-[22px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5E929D] focus-visible:ring-offset-2 sm:text-[15px] ${getOptionStyles(option.id)}`}
          >
            <span
              className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full border border-current text-[12px] font-semibold uppercase"
              aria-hidden="true"
            >
              {isCorrectOption ? <Check size={16} /> : isWrongSelection ? <X size={16} /> : option.id}
            </span>
            <span>{option.text}</span>
          </button>
        );
      })}
    </div>
  );
};

export default QuizOptions;
