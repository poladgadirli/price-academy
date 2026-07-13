import React from "react";

const CourseSchedule = () => {
  const scheduleData = [
    { id: 1, kurs: "IELTS", muellim: "Murad Əliyev", gun: "B.e.", saat: "10:00-12:00" },
    { id: 2, kurs: "SAT math", muellim: "Nihad Məmmədli", gun: "Ç.a.", saat: "12:00-14:00" },
    { id: 3, kurs: "English ", muellim: "Aysel Quliyeva", gun: "C.a", saat: "10:00-13:00" },
    { id: 4, kurs: "Rus dili", muellim: "Vüsal Hüseynov", gun: "Ç.a.", saat: "11:00-15:00" },
  ];

  return (
    <section className="bg-[#EEF4FE] w-full max-w-[1440px] mx-auto py-16 px-8 md:px-16 font-['Poppins',_sans-serif]">
      
      {/* Üst hiss*/}
      <h2 className="text-[36px] font-medium text-[#255460] mb-8">
        Dərs cədvəli
      </h2>

      <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-20">
        
        {/* Sol Tərəf - Filtrlər və Cədvəl */}
        <div className="flex-1 w-full lg:max-w-[700px]">
          
           
          <div className="flex gap-4 mb-8">
            <div className="bg-white/60 cursor-pointer rounded-[8px] py-[8px] px-[16px] w-[156px] flex items-center justify-between text-[#255460] text-[16px] border border-gray-200 shadow-sm">
              <span>Kurs seç</span>
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1.5L6 6.5L11 1.5" stroke="#255460" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="bg-white/60 cursor-pointer rounded-[8px] py-[8px] px-[16px] w-[156px] flex items-center justify-between text-[#255460] text-[16px] border border-gray-200 shadow-sm">
              <span>Gün seç</span>
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1.5L6 6.5L11 1.5" stroke="#255460" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          {/* Cədvəl Başlıqları */}
          <div className="grid grid-cols-4 gap-4 mb-4 text-[#255460] text-[18px] leading-[24px] font-normal border-b border-gray-200/50 pb-4">
            <div className="w-[156px]">Kurs</div>
            <div>Müəllim</div>
            <div>Gün</div>
            <div>Saat</div>
          </div>

          {/* Cədvəl Sətirləri  */}
          <div className="flex flex-col space-y-5 mt-4">
            {scheduleData.map((item) => (
              <div key={item.id} className="grid grid-cols-4 gap-4 text-[#3E7D89] text-[18px] leading-[24px] font-normal items-center">
                <div className="w-[156px] truncate">{item.kurs}</div>
                <div className="truncate">{item.muellim}</div>
                <div>{item.gun}</div>
                <div>{item.saat}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Sağ Tərəf */}
        <div className="w-full lg:w-[628px] flex flex-col justify-center">
          
          {/* Başlıq */}
          <h3 className="text-[36px] leading-[44px] font-medium text-[#095F6D] mb-6">
            Sizə uyğun tərtib olunan dərs cədvəli
          </h3>
          
          {/* Mətn */}
          <p className="text-[#255460] text-[18px] leading-[28px] font-normal mb-8">
            Hər tələbənin öyrənmə tempi fərqlidir. Buna görə də dərs cədvəllərimizi ehtiyaclarınıza uyğun şəkildə planlaşdırır və davamlı inkişafınızı dəstəkləyirik.
          </p>
          
          {/* Düymə */}
          <div>
            <button className="bg-[#095F6D] hover:bg-[#074b56] transition-colors text-white rounded-[8px] py-[12px] px-[24px] text-[16px] font-medium flex items-center gap-3">
              Daha ətraflı
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 13L13 1M13 1H4M13 1V10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CourseSchedule;