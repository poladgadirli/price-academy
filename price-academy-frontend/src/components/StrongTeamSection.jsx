import React from 'react';
import { Link } from 'react-router-dom';

import group1 from '../image/group1.jpg';
import group2 from '../image/group2.jpg';
import group3 from '../image/group3.jpg';

const StrongTeamSection = () => {
    return (
        <section className="w-full font-['Poppins'] bg-white py-[40px] lg:py-[80px] flex justify-center relative overflow-hidden border-t border-[#E5E7EB]">


            <div className="hidden lg:block absolute right-0 top-[10%] w-[250px] h-[400px] pointer-events-none z-0">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
                            <circle fill="#E2E8F0" cx="2" cy="2" r="2"></circle>
                        </pattern>
                    </defs>
                    <rect x="0" y="0" width="100%" height="100%" fill="url(#dots)"></rect>
                </svg>
            </div>

            {/* Əsas Konteyner  */}
            <div className="w-full max-w-[1280px] flex flex-col lg:flex-row items-center justify-between gap-[40px] px-[20px] lg:px-0 z-10">

                {/* SOL TƏRƏF */}
                <div className="flex flex-col sm:flex-row gap-[16px] lg:gap-[24px] h-auto lg:h-[510px] w-full lg:max-w-[650px]">
                    
                    {/* Sol Sütun */}
                    <div className="flex flex-col gap-[16px] lg:gap-[24px] w-full sm:w-1/2 h-full">
                        
                       
                        <div className="bg-[#F8FAFC] p-[16px] pr-[24px] rounded-[12px] flex items-center gap-[12px] shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-[#F1F5F9] w-full">
                            <div className="w-[44px] h-[44px] shrink-0 rounded-[8px] flex items-center justify-center bg-[#F0F5F6] border border-[#DCE8EA]">
                                {/* İkon */}
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 4L4 8L12 12L20 8L12 4Z" stroke="#095F6D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    <path d="M18 9V14C18 14 16 16 12 16C8 16 6 14 6 14V9" stroke="#095F6D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    <path d="M4 14V16M4 16V18.5C4 18.5 5 20 8 20M4 16C4 16 3 17 3 18C3 19 4 20 4 20" stroke="#095F6D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                            <p className="text-[#095F6D] text-[14px] lg:text-[15px] font-medium leading-[20px] lg:leading-[22px]">
                                Birlikdə öyrədir, birlikdə inkişaf edirik.
                            </p>
                        </div>

                        {/* 1. Sol tərəfdəki böyük şəkil  */}
                        <div className="flex-1 w-full h-[250px] sm:h-auto rounded-[16px] overflow-hidden">
                            <img src={group1} alt="Team 1" className="w-full h-full object-cover" />
                        </div>
                    </div>

                    {/* 2. Sağ tərəfdəki iki kiçik şəkil */}
                    <div className="flex flex-col gap-[16px] lg:gap-[24px] w-full sm:w-1/2 h-full">
                        <div className="w-full h-[200px] lg:h-[243px] rounded-[16px] overflow-hidden">
                            <img src={group2} alt="Team 2" className="w-full h-full object-cover" />
                        </div>
                        <div className="w-full h-[200px] lg:h-[243px] rounded-[16px] overflow-hidden">
                            <img src={group3} alt="Team 3" className="w-full h-full object-cover" />
                        </div>
                    </div>

                </div>


                {/* SAĞ TƏRƏF (YAZILAR VƏ DÜYMƏ) */}
                <div className="flex flex-col w-full lg:w-[588px] shrink-0 text-center lg:text-left items-center lg:items-start">

                    {/* Başlıq */}
                    <h2 className="text-[#095F6D] text-[28px] lg:text-[36px] font-medium leading-[36px] lg:leading-[44px] w-full lg:w-[588px] mb-[16px]">
                        Güclü komanda, güclü nəticələr.
                    </h2>

                    {/* Alt Mətn */}
                    <p className="text-[#3E7D89] text-[16px] lg:text-[20px] font-medium leading-[26px] lg:leading-[36px] tracking-[-0.002em] w-full lg:w-[587px] h-auto lg:h-[72px] mb-[32px] lg:mb-[40px]">
                        Müəllimlərimiz, mentorlarımız, dəstək heyətimiz sizin uğur yolunuzda etibarlı tərəfdaşınızdır.
                    </p>

                    {/* Siyahı (Checklist) */}
                    <ul className="flex flex-col gap-[16px] mb-[40px] lg:mb-[48px] text-left w-full lg:w-auto">
                        {[
                            'Peşəkar və təcrübəli komanda',
                            'Müasir yanaşma və effektiv metodlar',
                            'Daimi dəstək və fərdi yanaşma',
                            'Şəffaf və etibarlı xidmət'
                        ].map((item, index) => (
                            <li key={index} className="flex flex-row items-center lg:items-start gap-[12px]">
                                {/* Siyahı İkonu  */}
                                <svg className="shrink-0" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect x="3" y="3" width="18" height="18" rx="4" stroke="#095F6D" strokeWidth="1.5" />
                                    <path d="M8 12L11 15L16 9" stroke="#095F6D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                {/* Siyahı Mətni */}
                                <span className="text-[#3E7D89] text-[16px] lg:text-[18px] font-normal leading-[22px] lg:leading-[24px] w-full lg:w-[273px]">
                                    {item}
                                </span>
                            </li>
                        ))}
                    </ul>

                    {/* Button */}
                    <Link to="/results" className="flex flex-row items-center justify-center gap-[8px] bg-[#0E5D6C] w-max rounded-[8px] pt-[12px] pr-[16px] pb-[12px] pl-[16px] h-[48px] text-white text-[16px] font-medium transition-colors hover:bg-[#074753]">
                        Daha ətraflı
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </Link>

                </div>
            </div>
        </section>
    );
};

export default StrongTeamSection;
