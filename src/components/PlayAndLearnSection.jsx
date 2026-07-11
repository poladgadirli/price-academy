import React from 'react';

import play1 from '../image/play1.jpg';
import play2 from '../image/play2.jpg';
import play3 from '../image/play3.jpg';
import play4 from '../image/play4.jpg'


const PlayAndLearnSection = () => {
    return (
        
        <section className="w-full font-['Poppins'] bg-[#F8FAFC] py-[40px] lg:py-[80px] flex justify-center relative overflow-hidden">

           
            <div className="hidden lg:block absolute left-0 top-[10%] w-[250px] h-[400px] pointer-events-none z-0">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="dots-left" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
                            <circle fill="#E2E8F0" cx="2" cy="2" r="2"></circle>
                        </pattern>
                    </defs>
                    <rect x="0" y="0" width="100%" height="100%" fill="url(#dots-left)"></rect>
                </svg>
            </div>

            {/* Əsas Konteyner*/}
            <div className="w-full max-w-[1280px] flex flex-col lg:flex-row items-center justify-between gap-[40px] px-[20px] lg:px-0 z-10">

                {/* SOL TƏRƏF */}
                <div className="flex flex-col w-full lg:w-[586px] gap-[32px] lg:gap-[64px] shrink-0 text-center lg:text-left items-center lg:items-start">
                    
                    {/* Başlıq və Paraqraf */}
                    <div className="flex flex-col gap-[16px] w-full items-center lg:items-start">
                        <h2 className="text-[#095F6D] text-[28px] lg:text-[36px] font-medium leading-[36px] lg:leading-[44px] w-full lg:w-[587px]">
                            Birlikdə öyrənir, birlikdə əylənirik
                        </h2>
                        <p className="text-[#3E7D89] text-[16px] lg:text-[20px] font-medium leading-[26px] lg:leading-[36px] tracking-[-0.002em] w-full lg:w-[587px] h-auto lg:h-[108px]">
                            Dərsdən kənar vaxtlarda tələbələrimizlə müxtəlif tədbirlər, komanda oyunları və əyləncəli fəaliyyətlər təşkil edərək unudulmaz xatirələr yaradırıq.
                        </p>
                    </div>

                    {/* Button */}
                    <button className="flex flex-row items-center justify-center gap-[8px] bg-[#0E5D6C] w-max rounded-[8px] pt-[12px] pr-[16px] pb-[12px] pl-[16px] h-[48px] text-white text-[16px] font-medium transition-colors hover:bg-[#074753]">
                        Daha ətraflı
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>


                {/* SAĞ TƏRƏF*/}
                <div className="flex flex-row gap-[16px] lg:gap-[24px] w-full lg:w-[650px] h-auto lg:h-[510px]">
                    
                    {/* Sol Sütun */}
                    <div className="flex flex-col gap-[16px] lg:gap-[24px] w-1/2 h-full">
                        {/* Hündür şəkil */}
                        <div className="w-full h-[200px] sm:h-[250px] lg:h-[300px] rounded-[16px] overflow-hidden">
                            <img src={play1} alt="Kino" className="w-full h-full object-cover" />
                        </div>
                        {/* Qısa şəkil (UNO) */}
                        <div className="w-full h-[120px] sm:h-[150px] lg:h-[186px] rounded-[16px] overflow-hidden">
                            <img src={play2} alt="UNO oyunu" className="w-full h-full object-cover" />
                        </div>
                    </div>

                    {/* Sağ Sütun */}
                    <div className="flex flex-col gap-[16px] lg:gap-[24px] w-1/2 h-full">
                        {/* Qısa şəkil  */}
                        <div className="w-full h-[120px] sm:h-[150px] lg:h-[186px] rounded-[16px] overflow-hidden">
                            <img src={play3} alt="Piknik" className="w-full h-full object-cover" />
                        </div>
                        {/* Hündür şəkil */}
                        <div className="w-full h-[200px] sm:h-[250px] lg:h-[300px] rounded-[16px] overflow-hidden">
                            <img src={play4} alt="Kart oyunu" className="w-full h-full object-cover" />
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default PlayAndLearnSection;