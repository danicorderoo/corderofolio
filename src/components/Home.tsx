// components/HeroParticles.tsx
import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import { motion } from "framer-motion";
import Link from "next/link";
import { getProjectsData } from "@/utils/data";
import { useTranslation } from "@/hooks/useTranslation";
import type { Engine } from "tsparticles-engine";
import Spline from '@splinetool/react-spline';

export default function Home() {
    const { data } = getProjectsData();
    const { t } = useTranslation();

    const particlesInit = useCallback(async (engine: Engine) => {
        await loadSlim(engine);
    }, []);

    // Animaciones
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    return (
        <section className="relative min-h-screen w-full max-w-[1440px] overflow-hidden text-white flex items-start justify-center">
            {/* Contenedor del Spline con posición fija */}
            <div className="absolute w-full ">
                <Spline
                    scene="https://prod.spline.design/1liACwFIbwfh9k4B/scene.splinecode"
                />
                <div className="absolute bottom-0 left-0 right-0 h-15 bg-[#000]"></div>
            </div>

            {/* Contenido principal con animaciones */}
            <motion.div
                id="hello"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="flex max-w-[1440px] flex-col items-start justify-start w-full m-4 md:m-10 relative z-20 h-full"
            >
                <motion.div
                    variants={itemVariants}
                    className="flex flex-col gap-6 items-start justify-start w-full lg:w-1/2 backdrop-blur-sm rounded-xl p-8 md:p-12 bg-transparent bg-opacity-20"
                >
                    <motion.h1
                        variants={itemVariants}
                        className="text-4xl sm:text-5xl md:text-6xl font-bold text-white text-left"
                    >
                        {data.name}
                    </motion.h1>

                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col gap-4 items-start justify-center text-left"
                    >
                        <motion.p
                            variants={itemVariants}
                            className="text-lg md:text-xl text-cyan-400 font-medium"
                        >
                            {t.home.title}
                        </motion.p>
                        <motion.p
                            variants={itemVariants}
                            className="text-base sm:text-lg text-gray-300 max-w-2xl"
                        >
                            {t.home.description}
                        </motion.p>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <Link
                            href="#contact"
                            className="mt-6 inline-block text-sm sm:text-base text-white transition-all duration-300 rounded-full px-8 py-1 sm:px-10 sm:py-2 bg-cyan-600 hover:bg-cyan-500 shadow-lg hover:shadow-cyan-500/20 font-medium"
                        >
                            {t.buttons.contactMe}
                        </Link>
                    </motion.div>
                </motion.div>
            </motion.div>
        </section>
    );
}