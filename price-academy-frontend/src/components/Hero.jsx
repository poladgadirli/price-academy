import React from "react";
import backgroundImage from '../image/background.png';

const Hero = () => {
  return (
   
    
    <section 
      className="w-full min-h-[700px] flex justify-center bg-no-repeat bg-cover bg-center"
      style={{ backgroundImage: `url(${backgroundImage})` }} 
    >
      
      
      <div className="w-full max-w-[1440px] px-6 lg:px-[80px] pt-12 lg:pt-[76px] pb-16 lg:pb-[100px] flex flex-col lg:flex-row items-center justify-between">
        
        {/* Sol Tərəf: Yazılar və Düymələr */}
        <div className="w-full lg:w-[773px] flex flex-col flex-shrink-0 text-center lg:text-left items-center lg:items-start">
          
          <h1 className="font-['Poppins'] text-[36px] md:text-[48px] lg:text-[64px] font-bold text-[#095F6D] leading-[44px] md:leading-[56px] lg:leading-[72px] tracking-[-0.01em]">
            Bilik, bacarıq və yüksək<br className="hidden md:block" />nəticə!
          </h1>
          
          <p className="font-['Poppins'] text-[18px] md:text-[22px] lg:text-[26px] font-medium text-[#3E7D89] leading-[28px] md:leading-[32px] lg:leading-[36px] tracking-[-0.002em] mt-4 lg:mt-[16px] max-w-[90%] lg:max-w-full">
            Bizimlə birlikdə SAT/ IELTS/ Duolingo imtahanından yüksək nəticə əldə et.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-[16px] mt-8 lg:mt-[40px] w-full sm:w-auto">
            
            <button className="w-full sm:w-auto flex items-center justify-center gap-[8px] px-[16px] py-[12px] bg-[#095F6D] rounded-[8px] text-white font-['Poppins'] text-[16px] font-medium hover:bg-opacity-90 transition-all cursor-pointer">
              Pulsuz sınaq dərsi
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <button className="w-full sm:w-auto flex items-center justify-center gap-[8px] px-[16px] py-[12px] bg-transparent border-[1.5px] border-[#095F6D] rounded-[8px] text-[#095F6D] font-['Poppins'] text-[16px] font-medium hover:bg-[#095F6D] hover:text-white transition-all cursor-pointer">
              Kursla tanış ol
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            
          </div>
        </div>

        {/* Sağ Tərəf: Böyük Şəkil */}
        <div className="flex justify-center lg:justify-end flex-shrink-0 mt-12 lg:mt-0 lg:ml-[40px] xl:ml-[126px] w-full lg:w-auto">
          <img 
            src="/hero-img.svg" 
            alt="Price Academy 3D Hero" 
          
            className="w-full max-w-[300px] md:max-w-[400px] lg:max-w-[450px] object-contain drop-shadow-lg mix-blend-multiply"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;