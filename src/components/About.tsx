import React from 'react'
import CardAbout from './CardAbout'
import { DATA_ABOUTS } from "@/utils/data"

const About = () => {
    return (
        <div
            id="about"
            className='flex flex-col items-center justify-center gap-10 w-full p-4 md:p-10 min-h-[90vh]'
        >
            <div className='flex flex-col gap-2 items-center justify-center text-center px-4'>
                <h1 className='text-2xl sm:text-3xl md:text-4xl text-white font-bold tracking-widest'>WHAT I DO</h1>
                <h4 className='text-lg md:text-xl text-cyan-700 font-medium'>My Services</h4>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl mx-auto justify-items-center'>
                {DATA_ABOUTS.map((item) => (
                    <div
                        key={item.key}
                        data-aos="flip-down"
                        data-aos-delay={item.key * 100}
                        className='h-full flex'
                    >
                        <CardAbout
                            image={item.image}
                            link={item.link}
                            text={item.text}
                            title={item.title}
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default About