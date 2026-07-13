const weeklySchedule = [
  { id: 1, day: "Bazar ertəsi", hours: "10:00–22:00" },
  { id: 2, day: "Çərşənbə axşamı", hours: "10:00–22:00" },
  { id: 3, day: "Çərşənbə", hours: "10:00–22:00" },
  { id: 4, day: "Cümə axşamı", hours: "10:00–22:00" },
  { id: 5, day: "Cümə", hours: "10:00–22:00" },
  { id: 6, day: "Şənbə", hours: "10:00–22:00" },
  { id: 7, day: "Bazar", hours: "10:00–22:00" },
];

const WHATSAPP_NUMBER = "994519597721";
const WHATSAPP_MESSAGE =
  "Salam, dərs cədvəlləri haqqında məlumat almaq istəyirəm.";

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`;

const CourseSchedule = () => {
  return (
    <section className="w-full bg-[#EEF4FE] font-['Poppins',_sans-serif]">
      <div className="mx-auto max-w-[1440px] px-8 py-16 md:px-16">
        <h2 className="mb-8 text-[32px] font-medium text-[#255460] md:text-[36px]">
          Dərs cədvəli
        </h2>

        <div className="flex flex-col gap-12 lg:flex-row lg:items-stretch lg:justify-between lg:gap-20">
          <div className="w-full flex-1 lg:max-w-[700px]">
            <div className="overflow-hidden rounded-xl border border-[#D5E4E8] bg-white/70 shadow-sm">
              <table className="w-full border-collapse text-left">
                <thead className="bg-white/80 text-[#255460]">
                  <tr className="border-b border-[#CADDE2]">
                    <th className="px-5 py-4 text-base font-semibold md:px-6 md:text-lg">
                      Gün
                    </th>
                    <th className="px-5 py-4 text-right text-base font-semibold md:px-6 md:text-lg">
                      Saat
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {weeklySchedule.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-[#DCE8EB] text-[#3E7D89] last:border-b-0"
                    >
                      <td className="px-5 py-4 text-base font-medium md:px-6 md:text-lg">
                        {item.day}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right text-base font-medium md:px-6 md:text-lg">
                        {item.hours}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex w-full flex-col justify-center lg:w-[628px]">
            <h3 className="mb-6 text-[30px] font-medium leading-tight text-[#095F6D] md:text-[36px] md:leading-[44px]">
              Fərdi dərslərimiz də mövcuddur
            </h3>
            <p className="mb-8 text-base font-normal leading-7 text-[#255460] md:text-[18px] md:leading-[28px]">
              Qrup dərslərimizdən əlavə, sizə uyğun proqram və saat üzrə xüsusi fərdi
              dərslərimiz də mövcuddur. Ətraflı məlumat almaq və özünüzə uyğun vaxt
              təyin etmək üçün bizimlə WhatsApp vasitəsilə əlaqə saxlayın.
            </p>
            <div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-button inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-lg bg-[#0E7A83] px-6 py-3 text-base font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#095F6D] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A83] sm:w-auto"
              >
                <img
                  src="/assets/img/whsatsapp.jpg"
                  alt=""
                  aria-hidden="true"
                  className="whatsapp-button__icon h-6 w-6 rounded-full object-cover"
                />
                WhatsApp ilə əlaqə
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseSchedule;
