import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import homeIcon from "../image/home.png";

const Header = () => {
    // Mobil menyunun açılıb-bağlanması idare
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const desktopMenuButtonRef = useRef(null);
    const mobileMenuButtonRef = useRef(null);
    const menuRef = useRef(null);
    const navLinks = [
        { label: "Xidmətlər", href: "#services" },
        { label: "Dərs nümunələri", href: "#lesson-samples" },
        { label: "Dərs izahları", href: "#lesson-explanations" },
        { label: "Müəllimlər", href: "#teachers" },
    ];
    const menuLinks = [
        { label: "Müəllimlər", to: "/teachers" },
        { label: "Xidmətlər", to: "/services" },
        { label: "Dərs nümunələri", to: "/lesson-samples" },
        { label: "Dərs cədvəli", to: "/lesson-schedule" },
        { label: "Əyləncə", to: "/entertainment" },
        { label: "Quizlər", to: "/quizzes" },
    ];

    useEffect(() => {
        if (!isMenuOpen) return undefined;

        const handlePointerDown = (event) => {
            const clickedInsideMenu = menuRef.current?.contains(event.target);
            const clickedDesktopButton = desktopMenuButtonRef.current?.contains(event.target);
            const clickedMobileButton = mobileMenuButtonRef.current?.contains(event.target);

            if (!clickedInsideMenu && !clickedDesktopButton && !clickedMobileButton) {
                setIsMenuOpen(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setIsMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("mousedown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isMenuOpen]);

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
                        ref={desktopMenuButtonRef}
                        type="button"
                        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isMenuOpen}
                        aria-controls="navigation-menu"
                        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
                        className="hidden lg:inline-flex w-[28px] h-[28px] items-center justify-center flex-shrink-0 ml-5 text-[#095F6D] hover:opacity-80 transition-opacity"
                    >
                        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                    <Link
                        to="/"
                        aria-label="Ana səhifə"
                        onClick={() => setIsMenuOpen(false)}
                        className="hidden lg:inline-flex h-[28px] w-[28px] flex-shrink-0 items-center justify-center transition-opacity hover:opacity-80"
                    >
                        <img
                            src={homeIcon}
                            alt=""
                            className="h-full w-full object-contain mix-blend-multiply"
                        />
                    </Link>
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
                    ref={mobileMenuButtonRef}
                    type="button"
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMenuOpen}
                    aria-controls="navigation-menu"
                    className="lg:hidden text-[#095F6D] hover:opacity-80 transition-opacity"
                    onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
                >
                    {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

            </div>

            {isMenuOpen && (
                <div
                    ref={menuRef}
                    id="navigation-menu"
                    className="absolute top-[76px] left-0 z-[60] w-full border-b border-gray-100 bg-[#EEF4FE] shadow-lg"
                >
                    <nav
                        className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-2 px-6 py-5 md:grid-cols-2 md:px-12 lg:max-w-md lg:grid-cols-1"
                        aria-label="Navigation menu"
                    >
                        {menuLinks.map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                onClick={() => setIsMenuOpen(false)}
                                className={({ isActive }) =>
                                    `rounded-lg px-4 py-3 text-[17px] font-normal text-[#095F6D] transition-colors hover:bg-white/70 ${
                                        isActive ? "bg-white font-medium shadow-sm" : ""
                                    }`
                                }
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;
