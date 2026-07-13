import cardImg from '../image/cardimg.jpg';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const TeacherCards = () => {
  
  const teachers = [
    { id: 1, name: 'Murad Əliyev', subject: 'İngilis dili', avatar: cardImg },
    { id: 2, name: 'Murad Əliyev', subject: 'İngilis dili', avatar: cardImg },
    { id: 3, name: 'Murad Əliyev', subject: 'İngilis dili', avatar: cardImg },
    { id: 4, name: 'Murad Əliyev', subject: 'İngilis dili', avatar: cardImg },
  ];

  return (
  
    <section id="teachers" className="bg-transparent scroll-mt-[92px] w-full font-['Poppins'] bg-white py-10 px-6 md:px-12 xl:px-0 flex flex-col items-center">
      {/* Üst Yazılar */}
      <div className="flex flex-col items-center mb-[48px] w-full">
        {/* Heading 1 */}
        <div className="flex w-full max-w-[1280px] flex-col items-center gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <h2 className="w-full text-center text-[#095F6D] text-[24px] sm:text-[30px] md:text-[36px] font-medium leading-[32px] sm:leading-[40px] md:leading-[44px]">
            Təcrübəli müəllimlərimizlə uğura doğru addımlayın
          </h2>
          <Link
            to="/teachers"
            className="flex flex-shrink-0 items-center gap-1 self-end text-[14px] font-medium text-[#095F6D] transition-opacity hover:opacity-80 sm:mt-2 sm:self-auto sm:text-[16px]"
          >
            Daha çox
            <ArrowRight size={18} />
          </Link>
        </div>
        
        {/* Heading 2 */}
        <p className="w-full max-w-[714px] text-center text-[#3E7D89] text-[18px] sm:text-[22px] md:text-[26px] font-medium leading-[26px] sm:leading-[32px] md:leading-[36px] tracking-[-0.002em] mt-3 md:mt-2">
          Bizimlə birlikdə SAT/ IELTS/ Duolingo imtahanından yüksək nəticə əldə et.
        </p>
      </div>

      {/* Kartların Konteyneri  */}
      <div className="w-full max-w-[1280px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px] justify-items-center">
        {teachers.map((teacher) => (
          <div
            key={teacher.id}
            className="w-full max-w-[302px] min-h-[200px] rounded-[16px] border border-[#FFFFFF] p-[24px] flex flex-col justify-between gap-[32px] bg-gradient-to-b from-[#E8F2FC] via-[#FBFCFF] via-[90%] to-[#EBF5FD] backdrop-blur-[24px] shadow-[0_1px_4px_0_rgba(0,0,0,0.25)] transition-all duration-300 hover:shadow-md"
          >
            {/* Kartın Üst Hissəsi*/}
            <div className="flex flex-row gap-[16px] items-center">
              <img
                src={teacher.avatar}
                alt={teacher.name}
                className="w-[64px] h-[64px] rounded-full object-cover bg-gray-200 flex-shrink-0"
              />
              <div className="flex flex-col">
                <h3 className="text-[#095F6D] text-[16px] font-semibold whitespace-nowrap">
                  {teacher.name}
                </h3>
                <p className="text-[#8E9EAB] text-[13px] mt-[2px]">
                  {teacher.subject}
                </p>
                
                {/* Badgelər */}
                <div className="flex flex-row gap-[8px] mt-[8px]">
                  <span className="bg-[#D9EFEF] text-[#3E7D89] px-[10px] py-[4px] rounded-[100px] text-[10px] font-medium">
                    IELTS
                  </span>
                  <span className="bg-[#D9EFEF] text-[#3E7D89] px-[10px] py-[4px] rounded-[100px] text-[10px] font-medium">
                    Duolingo
                  </span>
                </div>
              </div>
            </div>

            {/* Kartın Alt Hissəsi (Düymə) */}
            <button className="w-full bg-[#095F6D] text-white py-[10px] rounded-[8px] flex flex-row items-center justify-center gap-[8px] text-[14px] font-medium transition-colors hover:bg-[#074B56]">
              Əlavə məlumat
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TeacherCards;
