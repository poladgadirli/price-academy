import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { WHATSAPP_NUMBER, whatsappUrl } from "../constants/whatsapp";
import useScrollToSection from "../hooks/useScrollToSection";

const REGISTRATION_MESSAGE =
  "Salam, dərslərə qeydiyyatdan keçmək istəyirəm.";

const registrationWhatsappUrl =
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    REGISTRATION_MESSAGE,
  )}`;

const exploreLinks = [
  { label: "Ana səhifə", type: "home" },
  { label: "Müəllimlər", sectionId: "teachers" },
  { label: "Quizlər", sectionId: "quizzes" },
];

const serviceLinks = [
  "Xarici dillər",
  "IELTS",
  "Duolingo",
  "SAT",
  "Abituriyent hazırlığı",
];

const footerLinkClass =
  "inline-flex min-h-8 items-center text-[#3E7D89] text-[14px] leading-[22px] transition-colors hover:text-[#095F6D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#095F6D]";

const Footer = () => {
  const scrollToSection = useScrollToSection();

  const handleSectionClick = (event, sectionId) => {
    event.preventDefault();
    scrollToSection(sectionId);
  };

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
            {exploreLinks.map((item) => (
              <li key={item.label}>
                {item.type === "home" ? (
                  <Link to="/" state={{ scrollToTop: true }} className={footerLinkClass}>
                    {item.label}
                  </Link>
                ) : (
                  <Link
                    to={{ pathname: "/", hash: `#${item.sectionId}` }}
                    className={footerLinkClass}
                    onClick={(event) => handleSectionClick(event, item.sectionId)}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* 3. Xidmətlər */}
        <div className="flex flex-col gap-4 shrink-0">
          <h4 className="font-medium text-[16px] text-[#255460]">Xidmətlər</h4>
          <ul className="flex flex-col gap-3">
            {serviceLinks.map((item) => (
              <li key={item}>
                <Link
                  to={{ pathname: "/", hash: "#services" }}
                  className={footerLinkClass}
                  onClick={(event) => handleSectionClick(event, "services")}
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 4. Əlaqə */}
        <div className="flex flex-col gap-4 shrink-0">
          <h4 className="font-medium text-[16px] text-[#255460]">Əlaqə</h4>
          <div className="footer-contact-list flex flex-col gap-[22px]">
            <a
              href="https://www.instagram.com/price.academy/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-contact-item group flex w-fit flex-col items-start gap-[6px] text-inherit no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#095F6D]"
            >
              <span className="footer-contact-label text-[14px] font-semibold leading-[22px] text-[#095F6D] transition-colors group-hover:text-[#095F6D]">
                Instagram
              </span>
              <span className="footer-contact-value text-[14px] leading-[1.5] text-[#3E7D89] transition-colors group-hover:text-[#095F6D]">
                @price.academy
              </span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-contact-item group flex w-fit flex-col items-start gap-[6px] text-inherit no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#095F6D]"
            >
              <span className="footer-contact-label text-[14px] font-semibold leading-[22px] text-[#095F6D] transition-colors group-hover:text-[#095F6D]">
                WhatsApp
              </span>
              <span className="footer-contact-value text-[14px] leading-[1.5] text-[#3E7D89] transition-colors group-hover:text-[#095F6D]">
                051 959 77 21
              </span>
            </a>

            <a
              href="mailto:info@priceacademy.az"
              className="footer-contact-item group flex w-fit flex-col items-start gap-[6px] text-inherit no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#095F6D]"
            >
              <span className="footer-contact-label text-[14px] font-semibold leading-[22px] text-[#095F6D] transition-colors group-hover:text-[#095F6D]">
                E-poçt
              </span>
              <span className="footer-contact-value text-[14px] leading-[1.5] text-[#3E7D89] transition-colors group-hover:text-[#095F6D]">
                info@priceacademy.az
              </span>
            </a>
          </div>
        </div>

        {/* 5. Qeydiyyat */}
        <div className="footer-registration w-full xl:w-[327px] flex flex-col gap-4">
          <h3 className="font-medium text-[16px] text-[#255460]">Vaxt itirməyin</h3>
          <p className="text-[#3E7D89] text-[14px] leading-[22px]">
            Dərslərimizə qoşulmaq və sizə uyğun proqramı seçmək üçün bizimlə əlaqə saxlayın.
          </p>
          <a
            href={registrationWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-registration-button mt-1 flex h-[48px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#095F6D] px-4 text-[16px] font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-[#074b56] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#095F6D]"
          >
            <span>Qeydiyyatdan keç</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
