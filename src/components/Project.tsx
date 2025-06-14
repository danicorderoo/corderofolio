import React from 'react'
import CardProject from './CardProject'
import { useTranslation } from '@/hooks/useTranslation';
import { useTranslatedData } from '@/utils/data';

const Project = () => {
    const { t } = useTranslation();
    const { DATA_PROJECTS } = useTranslatedData();

    return (
        <div
            id="projects"
            className='flex flex-col items-center justify-center gap-2 md:gap-10 w-full p-4 md:p-10'
        >
            <div className='flex flex-col gap-0 items-center justify-center text-center px-4'>
                <h1 className='text-2xl sm:text-3xl md:text-4xl text-white font-bold tracking-widest'>{t.projects.section.title}</h1>
                <h4 className='text-lg md:text-xl text-cyan-700 font-medium'>{t.projects.section.subtitle}</h4>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-[1440px] mx-auto justify-items-center'>
                {DATA_PROJECTS.map((item) => {
                    return (
                        <div
                            key={item.key}
                            data-aos="flip-down"
                            data-aos-delay={item.key * 100}
                            className='h-full flex'
                        >
                            <CardProject
                                key={item.key}
                                image={item.image}
                                link={item.link}
                                text={item.text}
                                title={item.title}
                            />
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Project