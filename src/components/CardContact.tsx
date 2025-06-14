import React from 'react'
import { Icon } from '@iconify/react/dist/iconify.js';
import Link from 'next/link';

interface CardProjectProps {
    image: string,
    title: string | undefined,
    text: string | undefined,
    link: string,
    cta: string | undefined
}

function CardContact({ image, link, cta, text, title }: CardProjectProps) {
    return (
        <section className='bg-[#292931] p-4 md:p-6 rounded-lg w-full max-w-xs md:max-w-none text-white flex flex-col items-center justify-center gap-3 md:gap-4 hover:scale-[1.02] transition-transform duration-300'>

            <div className='flex gap-4 justify-start items-center w-full'>
                {image && (
                    <div className='flex justify-center'>
                        <Icon
                            icon={image}
                            className='w-12 h-12 md:w-14 md:h-14 text-cyan-700'
                        />
                    </div>
                )}

                <h3 className='text-lg md:text-xl font-semibold text-center'>{title}</h3>
            </div>

            <p className='text-sm md:text-base text-gray-300 text-justify'>
                {text}
            </p>
            <div className='mt-auto pt-2 md:pt-4 flex justify-end w-full'>
                <Link
                    href={link}
                    className='flex w-fit gap-2 items-center hover:underline underline-black group text-sm md:text-base'
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {cta}
                    <Icon
                        icon={"material-symbols:arrow-forward"}
                        className='text-cyan-700 group-hover:translate-x-1 transition-transform duration-200'
                    />
                </Link>
            </div>
        </section>
    )
}

export default CardContact