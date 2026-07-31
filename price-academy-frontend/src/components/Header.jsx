import { useEffect, useRef, useState } from "react";
import { Home, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import useScrollToSection from "../hooks/useScrollToSection";

const navigationItems = [
    { label: "Ana səhifə", type: "home", to: "/" },
    { label: "Xidmətlər", type: "scroll", to: "/", sectionId: "services" },
    { label: "Dərs nümunələri", type: "scroll", to: "/", sectionId: "lesson-samples" },
    { label: "Dərs izahları", type: "scroll", to: "/", sectionId: "lesson-explanations" },
    { label: "Müəllimlər", type: "scroll", to: "/", sectionId: "teachers" },
    { label: "Dərs cədvəli", type: "route", to: "/lesson-schedule" },
    { label: "Əyləncə", type: "route", to: "/entertainment" },
    { label: "Quizlər", type: "route", to: "/quizzes" },
];

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const mobileMenuButtonRef = useRef(null);
    const menuRef = useRef(null);
    const location = useLocation();
    const scrollToSection = useScrollToSection();

    useEffect(() => {
        if (!isMenuOpen) return undefined;

        const handlePointerDown = (event) => {
            const clickedInsideMenu = menuRef.current?.contains(event.target);
            const clickedMenuButton = mobileMenuButtonRef.current?.contains(event.target);

            if (!clickedInsideMenu && !clickedMenuButton) {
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

    const isNavigationItemActive = (item) => {
        if (item.type === "scroll") {
            return location.pathname === "/"
                && (location.state?.scrollTo === item.sectionId || location.hash === `#${item.sectionId}`);
        }

        if (item.type === "home") {
            return location.pathname === "/" && !location.state?.scrollTo;
        }

        return location.pathname === item.to;
    };

    const renderNavigationItem = (item, isMobile = false) => {
        const navigationState = item.type === "scroll"
            ? { scrollTo: item.sectionId }
            : item.type === "home"
                ? { scrollToTop: true }
                : undefined;
        const isActive = isNavigationItemActive(item);
        const destination = item.type === "scroll"
            ? { pathname: item.to, hash: `#${item.sectionId}` }
            : item.to;

        return (
            <Link
                key={item.label}
                to={destination}
                state={navigationState}
                onClick={(event) => {
                    setIsMenuOpen(false);

                    if (item.type === "scroll") {
                        event.preventDefault();
                        scrollToSection(item.sectionId);
                    }
                }}
                className={isMobile
                    ? `flex items-center gap-2 rounded-lg px-4 py-3 text-[16px] text-[#095F6D] transition-colors hover:bg-white/70 ${isActive ? "bg-white font-medium shadow-sm" : ""}`
                    : `flex items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-2 text-[11px] text-[#095F6D] transition-colors hover:bg-white/70 xl:px-2 xl:text-[13px] 2xl:text-[15px] ${isActive ? "bg-white font-medium" : ""}`
                }
            >
                {item.type === "home" && <Home size={isMobile ? 18 : 16} />}
                <span>{item.label}</span>
            </Link>
        );
    };

    return (
        <header className="sticky top-0 z-50 flex h-[76px] w-full items-center justify-center border-b border-gray-100 bg-[#EEF4FE]">
            <div className="flex h-full w-full max-w-[1440px] items-center justify-between px-6 md:px-12 lg:px-4 xl:px-8 2xl:px-12">
                <div className="flex flex-shrink-0 items-center gap-3">
                    <div className="flex h-[44px] w-[44px] flex-shrink-0 items-center justify-center">
                        <img
                            src="/logo.svg"
                            alt="Price Academy Logo"
                            className="h-full w-full object-contain"
                        />
                    </div>
                    <span className="whitespace-nowrap text-[18px] font-normal text-[#095F6D] lg:text-[14px] xl:text-[16px] 2xl:text-[18px]">
                        Price Academy
                    </span>
                </div>

                <nav
                    className="hidden min-w-0 flex-1 items-center justify-center gap-1 px-2 lg:flex xl:gap-2 xl:px-4 2xl:gap-3"
                    aria-label="Əsas menyu"
                >
                    {navigationItems.map((item) => renderNavigationItem(item))}
                </nav>

                <div className="hidden flex-shrink-0 items-center gap-3 text-[#095F6D] lg:flex xl:gap-5 2xl:gap-6">
                    <button
                        type="button"
                        className="transition-opacity hover:opacity-80"
                        aria-label="Əlaqə bölməsinə keç"
                        onClick={() => scrollToSection("contact-location")}
                    >
                        <svg className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.387a12.035 12.035 0 01-7.108-7.108c-.155-.44.011-.927.387-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                        </svg>
                    </button>

                    <button
                        type="button"
                        className="transition-opacity hover:opacity-80"
                        aria-label="Ünvan bölməsinə keç"
                        onClick={() => scrollToSection("contact-location")}
                    >
                        <svg className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                        </svg>
                    </button>

                    <Link
                        to="/admin/login"
                        className="transition-opacity hover:opacity-80"
                        aria-label="Admin giriş səhifəsinə keç"
                    >
                        <svg className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                        </svg>
                    </Link>
                </div>

                <button
                    ref={mobileMenuButtonRef}
                    type="button"
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMenuOpen}
                    aria-controls="navigation-menu"
                    className="text-[#095F6D] transition-opacity hover:opacity-80 lg:hidden"
                    onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
                >
                    {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            <div
                ref={menuRef}
                id="navigation-menu"
                className={`absolute left-0 top-[76px] z-[60] w-full overflow-hidden border-b border-gray-100 bg-[#EEF4FE] shadow-lg transition-all duration-300 ease-in-out lg:hidden ${
                    isMenuOpen
                        ? "max-h-[calc(100vh-76px)] overflow-y-auto opacity-100"
                        : "pointer-events-none max-h-0 border-b-0 opacity-0 shadow-none"
                }`}
            >
                <nav
                    className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-0 px-6 py-5 md:grid-cols-2 md:px-12"
                    aria-label="Mobil menyu"
                >
                    {navigationItems.map((item, index) => (
                        <div
                            key={item.label}
                            className="transition-all duration-300 ease-out"
                            style={{
                                transitionDelay: isMenuOpen ? `${index * 50}ms` : "0ms",
                                opacity: isMenuOpen ? 1 : 0,
                                transform: isMenuOpen ? "translateY(0)" : "translateY(-10px)",
                            }}
                        >
                            {renderNavigationItem(item, true)}
                        </div>
                    ))}
                </nav>
            </div>
        </header>
    );
};

export default Header;
