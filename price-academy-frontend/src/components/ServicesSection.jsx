import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServicesSection = () => {
  return (

    <section
      id="services"
      className="w-full relative scroll-mt-[92px] py-20 px-6 lg:px-16 flex flex-col lg:flex-row items-center lg:items-start justify-center font-poppins bg-no-repeat bg-cover bg-center overflow-hidden" >
      <div className="w-full max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center lg:items-start justify-between relative z-10">

        {/* SOL TƏRƏF  */}
        <div className="flex flex-col justify-between w-full lg:w-[628px] lg:h-[282px] mt-10 lg:mt-16">

          {/* Başlıq
           */}
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-[#095F6D] font-medium text-[30px] sm:text-[36px] leading-[44px]">
              Xidmətlərimiz
            </h2>
            <Link
              to="/services"
              className="flex flex-shrink-0 items-center gap-1 text-[14px] font-medium text-[#095F6D] transition-opacity hover:opacity-80 sm:text-[16px]"
            >
              Daha çox
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Açıqlama mətni */}
          <p className="text-[#3E7D89] font-medium text-[20px] leading-[36px] tracking-[-0.002em] w-full">
            Sizə uyğun tərtib olunan dərs cədvəli
            <br className="hidden md:block" />
            Hər tələbənin öyrənmə tempi fərqlidir. Buna görə də dərs
            cədvəllərimizi ehtiyaclarınıza uyğun şəkildə planlaşdırır və
            davamlı inkişafınızı dəstəkləyirik.
          </p>

          {/* Düymə*/}
          <button className="flex items-center justify-center gap-[8px] w-[169px] h-[48px] bg-[#0E5D6C] text-[#FFFFFF] font-medium text-[16px] rounded-[8px] pt-[12px] pr-[16px] pb-[12px] pl-[16px] hover:opacity-90 transition-opacity">
            Daha ətraflı
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </button>
        </div>

        {/* SAĞ TƏRƏF - Pilləli Kartlar */}
        <div className="w-full lg:w-1/2 relative min-h-[420px] flex flex-col justify-center mt-12 lg:mt-0">

          <div className="flex flex-col gap-[16px] w-full relative z-10 lg:pl-12">

            {/* Kart 1 */}
            <div className="flex items-center gap-[8px] w-[302px] h-[84px] p-[16px] rounded-[8px] border-[0.5px] border-[#B2E6F3] bg-gradient-to-br from-[#FFFFFF] via-[#F4F9FD] to-[#E9F3FC] shadow-sm ml-0 md:ml-[0%]">
              {/* İkon Qutusu*/}
              <div className="min-w-[44px] w-[44px] h-[44px] rounded-[8px] bg-[#EEFAFC] flex items-center justify-center p-[10px] text-[#095F6D]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 7C4.46957 7 3.96086 7.21071 3.58579 7.58579C3.21071 7.96086 3 8.46957 3 9V20M3 20C3 19.4696 3.21071 18.9609 3.58579 18.5858C3.96086 18.2107 4.46957 18 5 18H5.803M3 20C3 20.5304 3.21071 21.0391 3.58579 21.4142C3.96086 21.7893 4.46957 22 5 22H14.5C14.6326 22 14.7598 21.9473 14.8536 21.8536C14.9473 21.7598 15 21.6326 15 21.5V21M9 15V4C9 3.46957 9.21071 2.96086 9.58579 2.58579C9.96086 2.21071 10.4696 2 11 2H20.5C20.6326 2 20.7598 2.05268 20.8536 2.14645C20.9473 2.24021 21 2.36739 21 2.5V13M9 15C9 15.5304 9.21071 16.0391 9.58579 16.4142C9.96086 16.7893 10.4696 17 11 17H20.5C20.6326 17 20.7598 16.9473 20.8536 16.8536C20.9473 16.7598 21 16.6326 21 16.5V13M9 15C9 14.4696 9.21071 13.9609 9.58579 13.5858C9.96086 13.2107 10.4696 13 11 13H21" stroke="#55CAE8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>
              {/* Mətnlər */}
              <div className="flex flex-col w-[222px]">
                <h3 className="font-medium text-[16px] leading-[22px] text-[#095F6D] h-[22px]">Xarici dillər</h3>
                <p className="font-normal text-[14px] leading-[22px] text-[#5E929D] h-[22px] truncate">İngilis, Rus, Alman dilləri</p>
              </div>
            </div>

            {/* Kart 2 */}
            <div className="flex items-center gap-[8px] w-[302px] h-[84px] p-[16px] rounded-[8px] border-[0.5px] border-[#B2E6F3] bg-gradient-to-br from-[#FFFFFF] via-[#F4F9FD] to-[#E9F3FC] shadow-sm ml-[15%] md:ml-[15%]">
              <div className="min-w-[44px] w-[44px] h-[44px] rounded-[8px] bg-[#EEFAFC] flex items-center justify-center p-[10px] text-[#095F6D]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 2V10L13 7L16 10V2M4 19.5V4.5C4 3.83696 4.26339 3.20107 4.73223 2.73223C5.20107 2.26339 5.83696 2 6.5 2H19C19.2652 2 19.5196 2.10536 19.7071 2.29289C19.8946 2.48043 20 2.73478 20 3V17M4 19.5C4 20.163 4.26339 20.7989 4.73223 21.2678C5.20107 21.7366 5.83696 22 6.5 22H19C19.2652 22 19.5196 21.8946 19.7071 21.7071C19.8946 21.5196 20 21.2652 20 21V17M4 19.5C4 18.837 4.26339 18.2011 4.73223 17.7322C5.20107 17.2634 5.83696 17 6.5 17H20" stroke="#55CAE8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>


              </div>
              <div className="flex flex-col w-[222px]">
                <h3 className="font-medium text-[16px] leading-[22px] text-[#095F6D] h-[22px]">IELTS</h3>
                <p className="font-normal text-[14px] leading-[22px] text-[#5E929D] h-[22px] truncate">Akademik və general hazırlıq</p>
              </div>
            </div>

            {/* Kart 3 */}
            <div className="flex items-center gap-[8px] w-[302px] h-[84px] p-[16px] rounded-[8px] border-[0.5px] border-[#B2E6F3] bg-gradient-to-br from-[#FFFFFF] via-[#F4F9FD] to-[#E9F3FC] shadow-sm ml-[30%] md:ml-[30%]">
              <div className="min-w-[44px] w-[44px] h-[44px] rounded-[8px] bg-[#EEFAFC] flex items-center justify-center p-[10px] text-[#095F6D]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13.4 2.00003H6C5.46957 2.00003 4.96086 2.21074 4.58579 2.58581C4.21071 2.96089 4 3.46959 4 4.00003V20C4 20.5305 4.21071 21.0392 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0392 20 20.5305 20 20V12.6M2 6.00003H6M2 10H6M2 14H6M2 18H6M21.378 5.62603C21.7764 5.22767 22.0001 4.68739 22.0001 4.12403C22.0001 3.56067 21.7764 3.02038 21.378 2.62203C20.9796 2.22367 20.4394 1.99988 19.876 1.99988C19.3126 1.99988 18.7724 2.22367 18.374 2.62203L13.364 7.63403C13.1262 7.87165 12.9522 8.16536 12.858 8.48803L12.021 11.358C11.9959 11.4441 11.9944 11.5353 12.0166 11.6221C12.0389 11.7089 12.0841 11.7882 12.1474 11.8516C12.2108 11.915 12.2901 11.9601 12.3769 11.9824C12.4637 12.0046 12.555 12.0031 12.641 11.978L15.511 11.141C15.8337 11.0468 16.1274 10.8728 16.365 10.635L21.378 5.62603Z" stroke="#55CAE8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>

              </div>
              <div className="flex flex-col w-[222px]">
                <h3 className="font-medium text-[16px] leading-[22px] text-[#095F6D] h-[22px]">SAT</h3>
                <p className="font-normal text-[14px] leading-[22px] text-[#5E929D] h-[22px] truncate">Riyaziyyat hazırlığı</p>
              </div>
            </div>

            {/* Kart 4 */}
            <div className="flex items-center gap-[8px] w-[302px] h-[84px] p-[16px] rounded-[8px] border-[0.5px] border-[#B2E6F3] bg-gradient-to-br from-[#FFFFFF] via-[#F4F9FD] to-[#E9F3FC] shadow-sm ml-[45%] md:ml-[45%]">
              <div className="min-w-[44px] w-[44px] h-[44px] rounded-[8px] bg-[#EEFAFC] flex items-center justify-center p-[10px] text-[#095F6D]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 7V21M12 7C12 5.93913 11.5786 4.92172 10.8284 4.17157C10.0783 3.42143 9.06087 3 8 3H3C2.73478 3 2.48043 3.10536 2.29289 3.29289C2.10536 3.48043 2 3.73478 2 4V17C2 17.2652 2.10536 17.5196 2.29289 17.7071C2.48043 17.8946 2.73478 18 3 18H9C9.79565 18 10.5587 18.3161 11.1213 18.8787C11.6839 19.4413 12 20.2044 12 21M12 7C12 5.93913 12.4214 4.92172 13.1716 4.17157C13.9217 3.42143 14.9391 3 16 3H21C21.2652 3 21.5196 3.10536 21.7071 3.29289C21.8946 3.48043 22 3.73478 22 4V17C22 17.2652 21.8946 17.5196 21.7071 17.7071C21.5196 17.8946 21.2652 18 21 18H15C14.2044 18 13.4413 18.3161 12.8787 18.8787C12.3161 19.4413 12 20.2044 12 21" stroke="#55CAE8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>

              </div>
              <div className="flex flex-col w-[222px]">
                <h3 className="font-medium text-[16px] leading-[22px] text-[#095F6D] h-[22px]">Duolingo</h3>
                <p className="font-normal text-[14px] leading-[22px] text-[#5E929D] h-[22px] truncate">İmtahan hazırlığı</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

  );
};

export default ServicesSection;
