import { useTranslation } from "@/hooks/useTranslation";
import { getProjectsData } from "@/utils/data";
import Link from "next/link";
import Spline from "@splinetool/react-spline";

export default function Home() {
    const { data } = getProjectsData();
    const { t } = useTranslation();

    return (
        <div
            id="hello"
            data-aos="fade-up"
            data-aos-delay="50"
            className="flex flex-col lg:flex-row items-start md:items-center justify-start md:justify-center gap-10 w-full p-4 md:p-10 max-w-[1440px]"
        >
            <div className="flex flex-col gap-1 items-start justify-center w-full lg:w-1/2 bg-[#111111] py-10 md:py-30">
                {/* <p className="text-base md:text-lg text-white">{t.home.greeting}</p> */}
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">{data.name}</h1>
                <div className="flex flex-col gap-3">
                    <p className="text-base md:text-lg text-cyan-700">{t.home.title}</p>
                    <p className="text-sm sm:text-base text-white">{t.home.description}</p>
                </div>
                <Link
                    href="#contact"
                    className="mt-6 md:mt-10 text-sm sm:text-base text-white transition-all duration-300 rounded-full px-6 py-2 sm:px-10 sm:py-2 bg-cyan-700 hover:bg-cyan-600"
                >
                    {t.buttons.contactMe}
                </Link>
            </div>

            {/* Contenedor de imagen - oculto en móvil si es necesario, o ajustado */}
            <div className="relative flex flex-col items-center justify-center w-full lg:w-1/2 p-10">
                <div className=" w-full ">
                    <Spline
                        scene="https://prod.spline.design/1ASrxNnK2mKL0ezY/scene.splinecode"
                    />
                </div>
            </div>
        </div>
    );
}