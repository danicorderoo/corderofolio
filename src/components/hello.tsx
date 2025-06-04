import Link from "next/link";
import Image from 'next/image';

export default function Hello() {
    return (
        <div data-aos="fade-up" data-aos-delay="100" className="flex items-center justify-center h-[90vh] w-full">
            <div className="flex flex-col gap-3 items-start justify-center w-1/2 h-full bg-[#111111] px-20 py-10">
                <p className="text-normal text-white">HELLO, I AM</p>
                <h1 className="text-5xl font-bold text-white">Daniel Cordero</h1>
                <div className="flex flex-col gap-3">
                    <p className="text-normal text-cyan-700">I AM Software engineer</p>
                    <p className="text-normal text-white">
                        Desarrollador Full Stack con 3+ años de experiencia en JavaScript, React, Node.js y Next.js, especializado en crear aplicaciones web escalables, interfaces responsivas (UI/SPA) y backends eficientes con bases de datos SQL/NoSQL. Dominio de tecnologías como NestJS, Remix y Tailwind CSS, y experiencia trabajando en equipos ágiles (SCRUM). Apasionado por soluciones tecnológicas robustas y de alta calidad.
                    </p>
                </div>
                <Link href="#contact" className="mt-10 text-white transition-all duration-300 rounded-full px-10 py-2 bg-cyan-700 hover:bg-cyan-600">
                    <h2>Contact me</h2>
                </Link>
            </div>
            <div className="flex flex-col items-center justify-center w-1/2 h-full">
                <Image width={200} height={100} src={"next.svg"} alt={""} />
            </div>
        </div>
    );
}