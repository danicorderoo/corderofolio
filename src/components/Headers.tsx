import Link from "next/link";
import { useState, PropsWithChildren, MouseEventHandler } from "react";
import { useTranslation } from '../hooks/useTranslation';
import { getProjectsData } from "@/utils/data";
import { useLanguage } from "@/context/LanguageContext";

type NavLinkProps = PropsWithChildren<{
    href: string;
    onClick: MouseEventHandler<HTMLAnchorElement>;
    mobile?: boolean;
}>;

export default function Headers() {
    const { data } = getProjectsData();
    const [isOpen, setIsOpen] = useState(false);
    const { t } = useTranslation();
    const { lang, toggleLanguage } = useLanguage();

    const closeMenu = () => setIsOpen(false);

    return (
        <header
            data-aos="fade-down"
            data-aos-delay="100"
            className={`sticky top-0 left-0 right-0 z-50 flex items-center justify-between w-full bg-[#111111] h-16 px-4 sm:px-8 md:px-20 py-2 text-white transition-all duration-300}`}
        >
            {/* Logo */}
            <Link href={"/"} className="z-50">
                <h1 className="text-xl font-bold">{data.name}</h1>
            </Link>

            {/* Menú Desktop */}
            <div className="hidden md:flex items-center gap-4 lg:gap-8">
                <NavLink href="#hello" onClick={closeMenu}>
                    {t?.header?.home}
                </NavLink>
                <NavLink href="#about" onClick={closeMenu}>
                    {t?.header?.about}
                </NavLink>
                <NavLink href="#projects" onClick={closeMenu}>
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
                    className="hover:text-white transition-all duration-300 rounded-full px-6 py-2 text-sm lg:px-8 lg:py-2 lg:text-base bg-cyan-700 hover:bg-cyan-600"
                    onClick={closeMenu}
                >
                    {t?.buttons?.contactMe}
                </Link>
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
                <NavLink href="#hello" onClick={closeMenu} mobile>
                    {t?.header?.home}
                </NavLink>
                <NavLink href="#about" onClick={closeMenu} mobile>
                    {t?.header?.about}
                </NavLink>
                <NavLink href="#projects" onClick={closeMenu} mobile>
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
                    className="hover:text-white transition-all duration-300 rounded-full px-10 py-3 bg-cyan-700 hover:bg-cyan-600 text-lg"
                    onClick={closeMenu}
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