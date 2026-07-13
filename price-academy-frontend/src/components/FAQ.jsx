import React, { useState } from 'react';

const FAQ = () => {
 
  const faqs = [
    {
      id: 1,
      question: "Dərslər onlayn yoxsa əyani şəkildə keçirilir?",
      answer: "Dərslərimiz həm onlayn, həm də əyani formatda tədris olunur. Tələbə özünə ən uyğun olan formatı seçə bilər. Onlayn dərslər xüsusi interaktiv platforma üzərindən keçirilir."
    },
    {
      id: 2,
      question: "İmtahanlara hazırlıq prosesi neçə ay davam edir?",
      answer: "Hazırlıq müddəti seçdiyiniz proqramdan (IELTS, SAT və s.) və ilkin bilik səviyyənizdən asılı olaraq 3-6 ay arasında dəyişir. İlk dərsdə diaqnostik test edilərək dəqiq müddət təyin olunur."
    },
    {
      id: 3,
      question: "Dərsi buraxdığım halda təkrar baxa bilərəmmi?",
      answer: "Bəli, bütün onlayn dərslərimiz qeydə alınır və tələbənin şəxsi kabinetinə yüklənir. Siz istənilən vaxt dərsə təkrar baxa bilərsiniz."
    },
    {
      id: 4,
      question: "Ödənişləri hissə-hissə etmək mümkündürmü?",
      answer: "Əlbəttə, tələbələrimizin rahatlığı üçün ödənişləri aylıq hissələrə bölərək ödəmək imkanı yaradılmışdır."
    }
  ];

  // Aktiv (açıq olan) sualın ID-sini saxlayan state
  const [openId, setOpenId] = useState(1); 

  const toggleFAQ = (id) => {
  
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="w-full bg-[#F9FBFC] font-['Poppins',_sans-serif] py-[96px] px-[80px]">
      <div className="max-w-[1040px] mx-auto">
        
        {/* Başlıq */}
        <h2 className="text-[32px] font-semibold text-[#095F6D] text-center mb-[56px]">
          Tez-tez verilən suallar
        </h2>

        {/* Sual-Cavab Siyahısı */}
        <div className="flex flex-col gap-[16px]">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div 
                key={faq.id}
                onClick={() => toggleFAQ(faq.id)}
                className={`bg-white rounded-[16px] p-[24px] cursor-pointer border transition-all duration-300 ${
                  isOpen ? 'border-[#095F6D]/20 shadow-md' : 'border-[#EBF4F4] shadow-sm hover:border-[#095F6D]/30'
                }`}
              >
                {/* Sual Hissəsi və İkon */}
                <div className="flex justify-between items-center gap-[24px]">
                  <h3 className={`text-[20px] font-medium transition-colors duration-300 ${
                    isOpen ? 'text-[#095F6D]' : 'text-[#095F6D]' // İki halda da eyni rəng qalıb, istəsən dəyişərsən
                  }`}>
                    {faq.question}
                  </h3>
                  
                  {/* Plus Minus İkonu */}
                  <div className={`w-[32px] h-[32px] rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                    isOpen ? 'bg-[#095F6D] text-white rotate-180' : 'bg-[#EBF4F4] text-[#095F6D] rotate-0'
                  }`}>
                    {isOpen ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                      </svg>
                    )}
                  </div>
                </div>

                {/* Cavab Hissəsi*/}
                <div 
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 mt-[16px]' : 'grid-rows-[0fr] opacity-0 mt-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-[16px] font-normal text-[#5E929D] leading-[26px]">
                      {faq.answer}
                    </p>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
};

export default FAQ;