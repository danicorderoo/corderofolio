import Link from "next/link";
import { useState, PropsWithChildren, MouseEventHandler } from "react";
import { useTranslation } from '../hooks/useTranslation';
import { useLanguage } from "@/context/LanguageContext";
import Image from 'next/image';

type NavLinkProps = PropsWithChildren<{
    href: string;
    onClick: MouseEventHandler<HTMLAnchorElement>;
    mobile?: boolean;
}>;

export default function Headers() {
    const [isOpen, setIsOpen] = useState(false);
    const { t } = useTranslation();
    const { lang, toggleLanguage } = useLanguage();

    const closeMenu = () => setIsOpen(false);

    const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        closeMenu();
        const element = document.getElementById(id);
        if (element) {
            const yOffset = -60; // Ajusta según la altura de tu header
            const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    };
    return (
        <header
            data-aos="fade-down"
            data-aos-delay="100"
            className={`sticky top-0 left-0 right-0 z-50 flex items-center justify-center w-full bg-transparent h-[7vh] px-4 sm:px-8 md:px-20 py-4 text-white transition-all duration-300}`}
        >
            <div className="flex items-center justify-between  w-full bg-transparent md:bg-[#000] max-w-[1440px] mx-auto justify-items-center">
                {/* Logo */}
                <Link href={"/"} className="z-50">
                    <Image
                        src={"/favicon.png"}
                        alt={"DC"}
                        width={38}
                        height={38}
                    />
                </Link>

                {/* Menú Desktop */}
                <div className="hidden md:flex items-center justify-center justify-items-center gap-4 lg:gap-8">
                    <NavLink
                        href="#hello"
                        onClick={(e) => handleSmoothScroll(e, 'hello')}
                    >
                        {t?.header?.home}
                    </NavLink>
                    <NavLink
                        href="#about"
                        onClick={(e) => handleSmoothScroll(e, 'about')}
                    >
                        {t?.header?.about}
                    </NavLink>
                    <NavLink
                        href="#projects"
                        onClick={(e) => handleSmoothScroll(e, 'projects')}
                    >
                        {t?.header?.projects}
                    </NavLink>

                    {/* Botón de cambio de idioma */}
                    <button
                        onClick={toggleLanguage}
                        className="px-3 py-1 text-sm rounded-md bg-gray-800 hover:bg-gray-700 transition-colors"
                        aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a español'}
                    >
                        {lang === 'es' ? 'EN' : 'ES'}
                    </button>

                    <Link
                        href="#contact"
                        className="my-4 inline-block text-sm sm:text-base text-white transition-all duration-300 rounded-full px-8 py-1 sm:px-10 sm:py-2 bg-cyan-600 hover:bg-cyan-500 shadow-lg hover:shadow-cyan-500/20 font-medium"
                    >
                        {t.buttons.contactMe}
                    </Link>
                </div>
            </div>

            {/* Botón Hamburguesa */}
            <button
                className="md:hidden z-50 p-2 focus:outline-none"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle menu"
            >
                <div className="w-6 flex flex-col gap-1.5">
                    <span className={`h-0.5 bg-white transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`}></span>
                    <span className={`h-0.5 bg-white transition-all duration-300 ${isOpen ? "opacity-0" : "opacity-100"}`}></span>
                    <span className={`h-0.5 bg-white transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
                </div>
            </button>

            {/* Menú Mobile */}
            <div
                className={`fixed md:hidden inset-0 bg-[#111111] flex flex-col items-center justify-center gap-8 text-2xl transition-all duration-300 ${isOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-4"
                    }`}
                style={{ marginTop: "4rem", pointerEvents: isOpen ? "auto" : "none" }}
            >
                <NavLink
                    href="#hello"
                    onClick={(e) => handleSmoothScroll(e, 'hello')}
                    mobile
                >
                    {t?.header?.home}
                </NavLink>
                <NavLink
                    href="#about"
                    onClick={(e) => handleSmoothScroll(e, 'about')}
                    mobile
                >
                    {t?.header?.about}
                </NavLink>
                <NavLink
                    href="#projects"
                    onClick={(e) => handleSmoothScroll(e, 'projects')}
                    mobile
                >
                    {t?.header?.projects}
                </NavLink>

                {/* Botón de idioma en móvil */}
                <button
                    onClick={() => {
                        toggleLanguage();
                        closeMenu();
                    }}
                    className="px-6 py-2 text-lg rounded-md bg-gray-800 hover:bg-gray-700 transition-colors"
                >
                    {lang === 'es' ? 'English' : 'Español'}
                </button>

                <Link
                    href="#contact"
                    onClick={(e) => handleSmoothScroll(e, 'contact')}
                    className="hover:text-white transition-all duration-300 rounded-full px-10 py-1 bg-cyan-700 hover:bg-cyan-600 text-lg"
                >
                    {t?.buttons?.contactMe}
                </Link>
            </div>
        </header>
    );
}

function NavLink({ href, onClick, children, mobile = false }: NavLinkProps) {
    return (
        <Link
            href={href}
            className={`hover:text-white transition-all duration-300 ${mobile ? "text-2xl" : "hover:underline"
                }`}
            onClick={onClick}
        >
            {children}
        </Link>
    );
}