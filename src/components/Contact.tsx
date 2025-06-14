import React from 'react'
import CardContact from './CardContact'
import { useTranslation } from '@/hooks/useTranslation';
import { useTranslatedData } from '@/utils/data';


const Project = () => {
    const { t } = useTranslation();
    const { DATA_CONTACTS } = useTranslatedData();

    return (
        <div
            id="contact"
            className='flex flex-col items-center justify-center gap-2 w-full p-4 md:gap-10 md:p-10 md:pb-20'
        >
            <div className='flex flex-col gap-0 items-center justify-center text-center px-4'>
                <h1 className='text-2xl sm:text-3xl md:text-4xl text-white font-bold tracking-widest'>{t.contact.section.title}</h1>
                <h4 data-aos="zoom-in" data-aos-delay={100} className='text-lg md:text-xl text-cyan-700 font-medium'>{t.contact.section.subtitle}</h4>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-[1440px] mx-auto justify-items-center'>
                {DATA_CONTACTS.map((item) => {
                    return (
                        <div
                            key={item.key}
                            data-aos="flip-down"
                            data-aos-delay={item.key * 400}
                            className='h-full flex'
                        >
                            <CardContact
                                key={item.key}
                                image={item.image}
                                link={item.link}
                                text={item.text}
                                title={item.title}
                                cta={item.cta}
                            />
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Project