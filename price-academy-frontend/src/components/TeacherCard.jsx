import { useState } from 'react';

const placeholderImageUrl = '/assets/img/person.jpg';

const TeacherCard = ({ teacher, isExpanded = false, onToggle, showBio = true }) => {
  const bioId = `teacher-${teacher.id}-bio`;
  const [isPlaceholder, setIsPlaceholder] = useState(
    !teacher.imageUrl || teacher.imageUrl === placeholderImageUrl,
  );

  const handleImageError = (event) => {
    if (isPlaceholder) return;

    event.currentTarget.onerror = null;
    event.currentTarget.src = placeholderImageUrl;
    setIsPlaceholder(true);
  };

  const isInteractive = showBio && typeof onToggle === 'function';
  const CardElement = isInteractive ? 'button' : 'article';

  return (
    <CardElement
      {...(isInteractive
        ? {
            type: 'button',
            onClick: onToggle,
            'aria-expanded': isExpanded,
            'aria-controls': bioId,
          }
        : {})}
      className={`group relative flex h-full w-full max-w-[302px] flex-col overflow-hidden rounded-[22px] border bg-white text-left outline-none transition-all duration-300 ease-out hover:-translate-y-1 focus-visible:ring-4 focus-visible:ring-[#3E7D89]/25 ${
        isInteractive && isExpanded
          ? 'z-10 scale-[1.025] border-[#3E7D89] shadow-[0_22px_50px_-20px_rgba(9,95,109,0.5)]'
          : 'border-[#DCE8EA] shadow-[0_12px_30px_-18px_rgba(9,95,109,0.35)] hover:border-[#B9D2D7] hover:shadow-[0_18px_40px_-18px_rgba(9,95,109,0.4)]'
      }`}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EAF2F3]">
        <img
          src={teacher.imageUrl || placeholderImageUrl}
          alt={teacher.fullName}
          onError={handleImageError}
          className={`h-full w-full transition-transform duration-500 ease-out ${
            isPlaceholder
              ? 'object-contain p-6'
              : `object-cover ${isInteractive && isExpanded ? 'scale-[1.04]' : 'group-hover:scale-[1.03]'}`
          }`}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#062F36]/20 to-transparent" />
      </div>

      <div
        className={`flex w-full flex-1 flex-col px-5 pb-6 pt-5 sm:px-6 ${
          showBio ? 'min-h-[148px]' : 'min-h-[118px]'
        }`}
      >
        <h3 className="text-[19px] font-semibold leading-7 text-[#095F6D]">
          {teacher.fullName}
        </h3>

        {showBio ? (
          <div className="relative mt-2 flex-1">
            <p
              className={`text-[14px] leading-6 transition-all duration-300 ${
                isExpanded
                  ? 'pointer-events-none absolute opacity-0 -translate-y-1'
                  : 'translate-y-0 text-[#687E83] opacity-100'
              }`}
            >
              {teacher.title}
            </p>
            <p
              id={bioId}
              className={`text-[13px] leading-[21px] text-[#4E686E] transition-all duration-300 ${
                isExpanded
                  ? 'translate-y-0 opacity-100'
                  : 'pointer-events-none absolute translate-y-2 opacity-0'
              }`}
            >
              {teacher.bio}
            </p>
          </div>
        ) : (
          <p className="mt-2 text-[14px] leading-6 text-[#687E83]">{teacher.title}</p>
        )}
      </div>
    </CardElement>
  );
};

export default TeacherCard;
