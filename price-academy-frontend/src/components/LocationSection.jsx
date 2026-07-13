import { ArrowUpRight } from "lucide-react";
import { WHATSAPP_ICON_SRC, whatsappUrl } from "../constants/whatsapp";

const MAP_QUERY = "Caspian Business Center, Baku";
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  MAP_QUERY,
)}`;

const LocationSection = () => {
  return (
    <section className=" bg-white">
    <section className="w-full max-w-[1440px] mx-auto py-16 px-8 md:px-16 font-['Poppins',_sans-serif]">
      
      {/* Əsas Container */}
      <div className="max-w-[1280px] h-auto lg:h-[295px] mx-auto flex flex-col lg:flex-row gap-6 justify-between items-center">
        
       {/* Sol Tərəf - Xəritə (Iframe) */}
<div className="relative w-full lg:w-[628px] h-[295px] rounded-[8px] overflow-hidden shrink-0 border border-gray-200">
  
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.2323!2d49.8517!3d40.3776!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCaspian+Business+Center!5e0!3m2!1sen!2saz!4v1625731234567!5m2!1sen!2saz"
    width="100%"
    height="100%"
    style={{ border: 0 }}
    allowFullScreen=""
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    title="Price Academy Location"
  ></iframe>

  {/* Xəritədə bax düyməsi*/}
  <a
    href={mapUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="map-button absolute bottom-6 left-6 bg-[#0E5D6C] hover:bg-[#0a4652] transition-colors text-white rounded-[8px] py-[10px] px-[16px] text-[16px] font-medium flex items-center gap-2 shadow-md z-10"
  >
    <span>Xəritədə bax</span>
    <ArrowUpRight size={18} />
  </a>
</div>

        {/* Sağ Tərəf - Mətnlər və WhatsApp Düyməsi */}
        <div className="w-full lg:w-[628px] flex flex-col justify-center h-full">
          
          {/* Başlıq*/}
          <h2 className="text-[36px] leading-[44px] font-medium text-[#095F6D] mb-4">
            Uğura aparan yol buradan başlayır
          </h2>
          
          {/* Mətn */}
          <p className="text-[#255460] text-[18px] leading-[28px] font-normal mb-8">
            Price Academy Caspian Business Center-də yerləşir. Müasir tədris mühiti və peşəkar komandamızla sizi yaxından tanış olmağa dəvət edirik.
          </p>
          
          {/* WhatsApp Düyməsi  */}
          <div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-whatsapp-button bg-[#0E5D6C] hover:bg-[#0a4652] transition-colors text-white rounded-[8px] h-[48px] py-[12px] px-[16px] text-[16px] font-medium inline-flex items-center gap-[8px]"
            >
              <img
                src={WHATSAPP_ICON_SRC}
                alt=""
                aria-hidden="true"
                className="contact-whatsapp-button__icon h-[21px] w-[21px] shrink-0 object-contain"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
              <span>WhatsApp-da bizə yazın</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 13L13 1M13 1H4M13 1V10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
          
        </div>

      </div>
    </section>
    </section>
  );
};

export default LocationSection;
