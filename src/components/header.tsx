import Link from "next/link";

export default function Header() {
    return (
        <header data-aos="fade-down" data-aos-delay="100" className="sticky top-0 left-0 right-0 z-50 flex items-center justify-between w-full bg-[#111111] h-16 px-20 py-2 text-white">
            <h1>Daniel Cordero</h1>
            <div className="flex items-center gap-10">
                <Link href="/" className="hover:text-white transition-all duration-300 hover:underline">
                    <h2>Home</h2>
                </Link>
                <Link href="/about" className="hover:text-white transition-all duration-300 hover:underline hover:color-cyan-700" >
                    <h2>About me</h2>
                </Link>
                <Link href="/projects" className="hover:text-white transition-all duration-300 hover:underline">
                    <h2>Projects</h2>
                </Link>
                <Link href="#contact" className="hover:text-white transition-all duration-300 rounded-full px-10 py-2 bg-cyan-700 hover:bg-cyan-600">
                    <h2>Contact me</h2>
                </Link>
            </div>
        </header>
    );
}