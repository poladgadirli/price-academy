import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const DersNumuneleri = () => {
  const sampleLessons = [
    {
      id: 1,
      title: "IELTS writing task",
      type: "video",
      typeLabel: "Video nümunə",
      thumbnail: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80",
      mediaUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
      id: 2,
      title: "SAT math - problem",
      type: "video",
      typeLabel: "Video nümunə",
      thumbnail: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80",
      mediaUrl: "https://www.w3schools.com/html/movie.mp4"
    },
    {
      id: 3,
      title: "Reading passage",
      type: "pdf",
      typeLabel: "PDF nümunə",
      thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80",
      mediaUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
    },
    {
      id: 4,
      title: "Listening practice",
      type: "audio",
      typeLabel: "Audio nümunə",
      thumbnail: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80",
      mediaUrl: "https://www.w3schools.com/html/horse.mp3"
    }
  ];

  const [activeMedia, setActiveMedia] = useState(null);

  const handleCardClick = (lesson) => {
    if (lesson.type === 'pdf') {
      window.open(lesson.mediaUrl, '_blank');
    } else {
      setActiveMedia(lesson);
    }
  };

  return (
    <section id="lesson-samples" className="w-full scroll-mt-[92px] bg-[#EEF4FE] font-['Poppins',_sans-serif]">
     
      <div className="max-w-[1440px] mx-auto py-[60px] md:py-[96px] px-[20px] md:px-[80px]">
        
        <div className="mb-[40px] flex items-center justify-between gap-4 md:mb-[56px]">
          <h2 className="text-[24px] font-semibold text-[#095F6D] md:text-[32px]">
            Dərs nümunələri
          </h2>
          <Link
            to="/lesson-samples"
            className="flex flex-shrink-0 items-center gap-1 text-[14px] font-medium text-[#095F6D] transition-opacity hover:opacity-80 sm:text-[16px]"
          >
            Daha çox
            <ArrowRight size={18} />
          </Link>
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px] justify-items-center">
          {sampleLessons.map((lesson) => (
            <div
              key={lesson.id}
              onClick={() => handleCardClick(lesson)}
              className="w-full max-w-[302px] flex flex-col gap-[24px] cursor-pointer group"
            >
              <div className="w-full h-[260px] relative rounded-[16px] overflow-hidden bg-[#EBF4F4]">
                <img 
                  src={lesson.thumbnail} 
                  alt={lesson.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-colors">
                  <div className="w-[48px] h-[48px] rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-md transition-transform group-hover:scale-110">
                    <svg className="w-[20px] h-[20px] text-[#095F6D] fill-current ml-[3px]" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>
              </div>

              <div className="w-full flex flex-col gap-[4px]">
                <h3 className="text-[16px] md:text-[18px] font-semibold text-[#095F6D] leading-[24px] line-clamp-1">
                  {lesson.title}
                </h3>
                <p className="text-[12px] md:text-[14px] font-normal text-[#5E929D] leading-[22px]">
                  {lesson.typeLabel}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeMedia && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-[15px]">
          <div className="bg-white rounded-[24px] p-[20px] md:p-[24px] max-w-[700px] w-full relative shadow-2xl">
            <button 
              onClick={() => setActiveMedia(null)}
              className="absolute -top-[40px] right-0 text-white text-[14px] md:text-[16px] font-medium hover:underline"
            >
              Bağla ✕
            </button>
            <h3 className="text-[18px] md:text-[20px] font-semibold text-[#095F6D] mb-[16px]">
              {activeMedia.title}
            </h3>
            <div className="w-full bg-black rounded-[12px] overflow-hidden flex items-center justify-center min-h-[200px] md:min-h-[300px]">
              {activeMedia.type === 'video' && (
                <video src={activeMedia.mediaUrl} controls autoPlay className="w-full h-full" />
              )}
              {activeMedia.type === 'audio' && (
                <div className="p-[20px] md:p-[40px] w-full flex flex-col items-center gap-[20px]">
                  <span className="text-[32px] md:text-[48px]">🎵</span>
                  <audio src={activeMedia.mediaUrl} controls autoPlay className="w-full" />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default DersNumuneleri;
