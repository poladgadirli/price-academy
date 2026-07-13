import { useState } from "react";
import hamburgerIcon from "../image/hamburger-icon.png";

const Header = () => {
    // Mobil menyunun açılıb-bağlanması idare
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navLinks = [
        { label: "Xidmətlər", href: "#services" },
        { label: "Dərs nümunələri", href: "#lesson-samples" },
        { label: "Dərs izahları", href: "#lesson-explanations" },
        { label: "Müəllimlər", href: "#teachers" },
    ];

    return (
        
        <header className="w-full bg-[#EEF4FE] h-[76px] flex items-center justify-center border-b border-gray-100 sticky top-0 z-50">
            {/* Mobil üçün sağ-sol boşluqları biraz yığdıq: px-6 md:px-12 */}
            <div className="w-full max-w-[1440px] h-full px-6 md:px-12 flex items-center justify-between">

                {/* Sol Tərəf: Loqo və Yazı */}
                <div className="flex items-center gap-3">
                    <div className="w-[44px] h-[44px] flex items-center justify-center flex-shrink-0">
                        <img
                            src="/logo.svg"
                            alt="Price Academy Logo"
                            className="w-full h-full object-contain"
                        />
                    </div>
                    <span className="text-[18px] font-normal text-[#095F6D] whitespace-nowrap self-center">
                        Price Academy
                    </span>
                    <button
                        type="button"
                        aria-label="Open menu"
                        className="hidden lg:inline-flex w-[28px] h-[28px] items-center justify-center flex-shrink-0 ml-5 hover:opacity-80 transition-opacity"
                    >
                        <img
                            src={hamburgerIcon}
                            alt=""
                            className="w-full h-full object-contain mix-blend-multiply"
                        />
                    </button>
                </div>

                {/* Orta Tərəf*/}
                <nav className="hidden lg:flex items-center gap-5 xl:gap-10" aria-label="Əsas menyu">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-[15px] xl:text-[18px] font-normal text-[#095F6D] whitespace-nowrap hover:opacity-80 transition-opacity"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* Sağ Tərəf: İkonlar Qrupu */}
                <div className="hidden lg:flex items-center gap-6 text-[#095F6D]">
                    <button className="hover:opacity-80 transition-opacity">
                        <svg className="w-[22px] h-[22px]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.387a12.035 12.035 0 01-7.108-7.108c-.155-.44.011-.927.387-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                        </svg>
                    </button>

                    <button className="hover:opacity-80 transition-opacity">
                        <svg className="w-[22px] h-[22px]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                        </svg>
                    </button>

                    <button className="hover:opacity-80 transition-opacity">
                        <svg className="w-[22px] h-[22px]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                        </svg>
                    </button>
                </div>

                {/*  Menyu İkonu  */}
                <button 
                    className="lg:hidden text-[#095F6D] hover:opacity-80 transition-opacity"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? (
                        // x iconu
                        <svg className="w-[28px] h-[28px]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        // Burger İkonu
                        <svg className="w-[28px] h-[28px]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                        </svg>
                    )}
                </button>

            </div>

            {/* Mobil Açılan Menyu Hissəsi */}
            {isMenuOpen && (
                <div className="absolute top-[76px] left-0 w-full bg-[#EEF4FE] border-b border-gray-100 shadow-md flex flex-col items-center gap-6 py-6 lg:hidden">
                    <nav className="flex flex-col items-center gap-6" aria-label="Mobil menyu">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={() => setIsMenuOpen(false)}
                                className="text-[18px] font-normal text-[#095F6D] hover:opacity-80 transition-opacity"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>
                    
                    {/* Mobil menyu üçün ikonlar */}
                    <div className="flex items-center gap-8 text-[#095F6D] mt-2">
                        <button className="hover:opacity-80 transition-opacity">
                            <svg className="w-[24px] h-[24px]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.387a12.035 12.035 0 01-7.108-7.108c-.155-.44.011-.927.387-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                            </svg>
                        </button>
                        <button className="hover:opacity-80 transition-opacity">
                            <svg className="w-[24px] h-[24px]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                            </svg>
                        </button>
                        <button className="hover:opacity-80 transition-opacity">
                            <svg className="w-[24px] h-[24px]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                            </svg>
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
