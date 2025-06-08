import React from 'react'
import { DATA_CONTACTS } from "@/utils/data"
import CardContact from './CardContact'

const Project = () => {
    return (
        <div
            id="contact"
            className='flex flex-col items-center justify-center gap-10 w-full p-4 md:p-10 min-h-[90vh]'
        >
            <div className='flex flex-col gap-2 items-center justify-center text-center px-4'>
                <h1 className='text-2xl sm:text-3xl md:text-4xl text-white font-bold tracking-widest'>CONTACT</h1>
                <h4 data-aos="zoom-in" data-aos-delay={100} className='text-lg md:text-xl text-cyan-700 font-medium'>I am Here.</h4>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl mx-auto justify-items-center'>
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