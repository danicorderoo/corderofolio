import React from 'react'
import Image from 'next/image';

interface CardProjectProps {
    image: string,
    title: string | undefined,
    text: string | undefined,
}

function CardAbout({ image, text, title }: CardProjectProps) {

    return (
        <section className='bg-[#1e1d30] p-4 md:p-6 rounded-lg w-full max-w-xs md:max-w-none text-white flex flex-col gap-3 md:gap-4 hover:scale-[1.02] transition-transform duration-300'>
            {image && (
                <div className='flex justify-center md:justify-start'>
                    <Image
                        src={image}
                        alt={title ?? "imagen"}
                        width={48}
                        height={48}
                        className='w-12 h-12 md:w-14 md:h-14 object-contain'
                    />
                </div>
            )}

            <h3 className='text-lg md:text-xl font-semibold text-center md:text-left'>{title}</h3>

            <p className='text-sm md:text-base text-gray-300 text-center md:text-left'>
                {text}
            </p>

        </section>
    )
}

export default CardAbout