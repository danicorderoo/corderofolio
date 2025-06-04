import Link from "next/link";
import { useState, useEffect, PropsWithChildren, MouseEventHandler } from "react";

type NavLinkProps = PropsWithChildren<{
    href: string;
    onClick: MouseEventHandler<HTMLAnchorElement>;
    mobile?: boolean;
}>;

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const closeMenu = () => setIsOpen(false);

    return (
        <header
            data-aos="fade-down"
            data-aos-delay="100"
            className={`sticky top-0 left-0 right-0 z-50 flex items-center justify-between w-full bg-[#111111] h-16 px-4 sm:px-8 md:px-20 py-2 text-white transition-all duration-300 ${scrolled ? "shadow-lg" : ""
                }`}
        >
            {/* Logo */}
            <Link href={"/"} className="z-50">
                <h1 className="text-xl font-bold">Daniel Cordero</h1>
            </Link>

            {/* Menú Desktop */}
            <div className="hidden md:flex items-center gap-6 lg:gap-10">
                <NavLink href="#hello" onClick={closeMenu}>
                    Home
                </NavLink>
                <NavLink href="#about" onClick={closeMenu}>
                    About me
                </NavLink>
                <NavLink href="#projects" onClick={closeMenu}>
                    Projects
                </NavLink>
                <Link
                    href="#contact"
                    className="hover:text-white transition-all duration-300 rounded-full px-6 py-2 text-sm lg:px-8 lg:py-2 lg:text-base bg-cyan-700 hover:bg-cyan-600"
                    onClick={closeMenu}
                >
                    Contact me
                </Link>
            </div>

            {/* Botón Hamburguesa - Solución 2: Usar opacity en lugar de translate inicial */}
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

            {/* Menú Mobile - Solución 3: Usar opacity y visibility para evitar glitch */}
            <div
                className={`fixed md:hidden inset-0 bg-[#111111] flex flex-col items-center justify-center gap-8 text-2xl transition-all duration-300 ${isOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-4"
                    }`}
                style={{ marginTop: "4rem", pointerEvents: isOpen ? "auto" : "none" }}
            >
                <NavLink href="#hello" onClick={closeMenu} mobile>
                    Home
                </NavLink>
                <NavLink href="#about" onClick={closeMenu} mobile>
                    About me
                </NavLink>
                <NavLink href="#projects" onClick={closeMenu} mobile>
                    Projects
                </NavLink>
                <Link
                    href="#contact"
                    className="hover:text-white transition-all duration-300 rounded-full px-10 py-3 bg-cyan-700 hover:bg-cyan-600 text-lg"
                    onClick={closeMenu}
                >
                    Contact me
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