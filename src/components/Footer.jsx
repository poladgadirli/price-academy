import React from "react";

const Footer = () => {
  return (
    <footer className="w-full max-w-[1440px] mx-auto bg-[#F8F9FA] py-16 px-8 xl:px-16 font-['Poppins',_sans-serif]">
      {/* Əsas Flex Container - Böyük ekranlarda hər şeyi yan-yana düzür */}
      <div className="flex flex-col xl:flex-row justify-between items-start gap-12 xl:gap-8">
        
       
        {/* 1. Loqo və Mətn */}
        <div className="w-full xl:w-[317px] flex flex-col gap-4">
          
          {/* Sənin public qovluğundakı logo.svg faylı */}
          <img 
            src="/logo.svg" 
            alt="Price Academy Logo" 
            className="w-[40px] h-auto object-contain" 
          />
          
          <p className="text-[#3E7D89] text-[14px] leading-[22px]">
            İngilis dili, Alman dili, Rus dili və beynəlxalq imtahan hazırlığı ilə gələcəyinizə birlikdə investisiya edək.
          </p>
        </div>

        {/* 2. Kəşf et */}
        <div className="flex flex-col gap-4 shrink-0">
          <h4 className="font-medium text-[16px] text-[#255460]">Kəşf et</h4>
          <ul className="flex flex-col gap-3">
            {["Ana səhifə", "Müəllimlər", "Heyət", "Quizlər"].map((item, idx) => (
              <li key={idx} className="text-[#3E7D89] text-[14px] leading-[22px] cursor-pointer hover:text-[#095F6D] transition-colors">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* 3. Xidmətlər */}
        <div className="flex flex-col gap-4 shrink-0">
          <h4 className="font-medium text-[16px] text-[#255460]">Xidmətlər</h4>
          <ul className="flex flex-col gap-3">
            {["IELTS", "SAT", "Duolingo", "Online dərslər"].map((item, idx) => (
              <li key={idx} className="text-[#3E7D89] text-[14px] leading-[22px] cursor-pointer hover:text-[#095F6D] transition-colors">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* 4. Əlaqə */}
        <div className="flex flex-col gap-4 shrink-0">
          <h4 className="font-medium text-[16px] text-[#255460]">Əlaqə</h4>
          <ul className="flex flex-col gap-1">
            <li className="text-[#3E7D89] text-[14px] leading-[22px]">Instagram</li>
            <li className="text-[#3E7D89] text-[14px] leading-[22px] cursor-pointer hover:text-[#095F6D] mb-2">@price.academy</li>
            
            <li className="text-[#3E7D89] text-[14px] leading-[22px]">Telefon</li>
            <li className="text-[#3E7D89] text-[14px] leading-[22px] cursor-pointer hover:text-[#095F6D] mb-2">+994 50 123 45 67</li>
            
            <li className="text-[#3E7D89] text-[14px] leading-[22px]">Info</li>
            <li className="text-[#3E7D89] text-[14px] leading-[22px] cursor-pointer hover:text-[#095F6D]">info@priceacademy.az</li>
          </ul>
        </div>

        {/* 5. Qeydiyyat */}
        <div className="w-full xl:w-[327px] flex flex-col gap-4">
          <h4 className="font-medium text-[16px] text-[#255460]">Qeydiyyat</h4>
          <p className="text-[#3E7D89] text-[14px] leading-[22px]">
            Yeni kampaniyalar, endirimlər və qəhvə xəbərlərindən ilk siz xəbərdar olun.
          </p>
          <div className="flex flex-col gap-3 mt-1">
            <input 
              type="email" 
              placeholder="E-poçt ünvanınızı daxil edin" 
              className="w-full h-[48px] px-4 rounded-[8px] border border-gray-300 focus:outline-none focus:border-[#095F6D] text-[14px] text-[#255460] bg-transparent"
            />
            <button className="w-full h-[48px] bg-[#095F6D] hover:bg-[#074b56] transition-colors text-white rounded-[8px] flex items-center justify-center gap-2 font-medium text-[16px]">
              Qeydiyyat
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 13L13 1M13 1H4M13 1V10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
 