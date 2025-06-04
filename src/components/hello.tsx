import Link from "next/link";
import Image from 'next/image';

export default function Hello() {
    return (
        <div
            id="hello"
            data-aos="fade-up"
            data-aos-delay="50"
            className="flex flex-col lg:flex-row items-center justify-center min-h-screen w-full"
        >
            {/* Contenedor de texto - ahora full width en móvil, mitad en desktop */}
            <div className="flex flex-col gap-3 items-start justify-center w-full lg:w-1/2 h-full bg-[#111111] px-6 py-10 sm:px-12 md:px-20 lg:py-20">
                <p className="text-base md:text-lg text-white">HELLO, I AM</p>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">Daniel Cordero</h1>
                <div className="flex flex-col gap-3">
                    <p className="text-base md:text-lg text-cyan-700">I AM Software engineer</p>
                    <p className="text-sm sm:text-base text-white">
                        Desarrollador Full Stack con 3+ años de experiencia en JavaScript, React, Node.js y Next.js, especializado en crear aplicaciones web escalables, interfaces responsivas (UI/SPA) y backends eficientes con bases de datos SQL/NoSQL. Dominio de tecnologías como NestJS, Remix y Tailwind CSS, y experiencia trabajando en equipos ágiles (SCRUM). Apasionado por soluciones tecnológicas robustas y de alta calidad.
                    </p>
                </div>
                <Link
                    href="#contact"
                    className="mt-6 md:mt-10 text-sm sm:text-base text-white transition-all duration-300 rounded-full px-6 py-2 sm:px-10 sm:py-2 bg-cyan-700 hover:bg-cyan-600"
                >
                    Contact me
                </Link>
            </div>

            {/* Contenedor de imagen - oculto en móvil si es necesario, o ajustado */}
            <div className="flex flex-col items-center justify-center w-full lg:w-1/2 h-full p-10">
                <div className="relative w-full max-w-md h-64 md:h-80 lg:h-96">
                    <Image
                        src={"next.svg"}
                        alt="Daniel Cordero - Developer"
                        fill
                        className="object-contain"
                        priority
                    />
                </div>
            </div>
        </div>
    );
}