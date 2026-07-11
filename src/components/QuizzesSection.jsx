import React from "react";

const QuizzesSection = () => {
  const quizzesData = [
    {
      id: 1,
      title: "SAT",
      questionsCount: "20 sual",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5E929D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
      ),
    },
    {
      id: 2,
      title: "İngilis dili",
      questionsCount: "20 sual",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5E929D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <line x1="9" y1="21" x2="9" y2="9" />
        </svg>
      ),
    },
    {
      id: 3,
      title: "Məntiq",
      questionsCount: "20 sual",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5E929D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
      ),
    },
    {
      id: 4,
      title: "Duolingo",
      questionsCount: "20 sual",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5E929D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="w-full max-w-[1440px] mx-auto py-16 px-8 md:px-16 font-['Poppins',_sans-serif] relative">
      
      {/* Arxa fon damalı (Grid) effekti*/}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,#8080801a_1px,transparent_1px),linear-gradient(to_bottom,#8080801a_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      
      <div className="relative z-10">
        {/* Başlıq */}
        <h2 className="text-[36px] font-medium text-[#255460] mb-10">
          Quizlər
        </h2>

        {/* Kartların siyahısı */}
        <div className="flex flex-wrap gap-6">
          {quizzesData.map((quiz) => (
            <div
              key={quiz.id}
              className="flex flex-col w-[302px] h-[170px] rounded-[16px] p-[24px] border border-white backdrop-blur-[24px] shadow-[0_1px_4px_0_rgba(0,0,0,0.25)]"
              style={{
                background: "linear-gradient(180deg, #E8F2FC 0%, #F8FCFF 90%, #EBF5FD 100%)",
              }}
            >
              {/* Üst hissə  */}
              <div className="flex gap-[16px] mb-auto">
                
                {/* İkon qutusu */}
                <div className="w-[44px] h-[44px] rounded-[8px] bg-[#EEFAFC] p-[10px] flex items-center justify-center shrink-0">
                  {quiz.icon}
                </div>

                {/* Mətnlər */}
                <div className="flex flex-col justify-center">
                  <h3 className="font-semibold text-[18px] leading-[24px] text-[#095F6D]">
                    {quiz.title}
                  </h3>
                  <p className="font-normal text-[14px] leading-[22px] text-[#5E929D]">
                    {quiz.questionsCount}
                  </p>
                </div>
              </div>

              {/* Düymə (Başla) */}
              <button className="w-full bg-[#095F6D] hover:bg-[#074b56] transition-colors text-white rounded-[8px] py-[10px] flex items-center justify-center gap-2 text-[16px] font-medium">
                Başla
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 13L13 1M13 1H4M13 1V10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuizzesSection;