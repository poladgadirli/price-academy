import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
const DersIzahVideolari = () => {
  
  const allVideos = [
    {
      id: 1,
      thumbnail: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
      id: 2,
      thumbnail: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
      videoUrl: "https://www.w3schools.com/html/movie.mp4"
    },
    {
      id: 3,
      thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
      id: 4,
      thumbnail: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
      videoUrl: "https://www.w3schools.com/html/movie.mp4"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeVideo, setActiveVideo] = useState(null);

  // Videoları ekranda 2-2 göstərmək üçün slaydlara bölürük
  const totalSlides = Math.ceil(allVideos.length / 2);
  const visibleVideos = allVideos.slice(currentSlide * 2, currentSlide * 2 + 2);

  return (
    
    <section id="lesson-explanations" className="w-full scroll-mt-[92px] bg-[#EEF4FE] font-['Poppins',_sans-serif] py-[60px] px-[20px] md:py-[96px] md:px-[80px]">
      <div className="max-w-[1440px] mx-auto">
        
        {/*  Başlığı */}
        <div className="mb-[48px] flex items-center justify-between gap-4">
          <h2 className="text-[24px] font-semibold text-[#095F6D] md:text-[32px]">
            Dərs izah videoları
          </h2>
          <Link
            to="/lesson-explanations"
            className="flex flex-shrink-0 items-center gap-1 text-[14px] font-medium text-[#095F6D] transition-opacity hover:opacity-80 sm:text-[16px]"
          >
            Daha çox
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-[24px]">
          {visibleVideos.map((video) => (
            <div
              key={video.id}
              onClick={() => setActiveVideo(video.videoUrl)}
              className="relative h-[360px] rounded-[16px] overflow-hidden bg-[#EBF4F4] cursor-pointer group"
            >
         
              <img 
                src={video.thumbnail} 
                alt="Dərs izahı" 
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-102"
              />
              
              {/* Düyməsi  */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/5 group-hover:bg-black/15 transition-colors">
                <div className="w-[56px] h-[56px] rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-md transition-transform group-hover:scale-110">
                  <svg className="w-[24px] h-[24px] text-[#095F6D] fill-current ml-[4px]" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/*Naviqasiya Nöqtələri*/}
        <div className="flex justify-center items-center gap-[8px] mt-[32px]">
          {[...Array(totalSlides)].map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-[10px] rounded-full transition-all duration-300 ${
                currentSlide === index ? 'w-[24px] bg-[#095F6D]' : 'w-[10px] bg-[#CBD5E1]'
              }`}
              aria-label={`Slayd ${index + 1}`}
            />
          ))}
        </div>

      </div>

     
      {activeVideo && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-[20px]">
          <div className="bg-white rounded-[24px] p-[16px] max-w-[900px] w-full relative shadow-2xl">
            <button 
              onClick={() => setActiveVideo(null)}
              className="absolute -top-[40px] right-0 text-white text-[18px] font-medium hover:underline"
            >
              Bağla ✕
            </button>
            <div className="w-full aspect-video bg-black rounded-[12px] overflow-hidden">
              <video src={activeVideo} controls autoPlay className="w-full h-full" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default DersIzahVideolari;
