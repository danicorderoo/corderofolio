import Link from 'next/link'
import React from 'react'
import { Icon } from "@iconify/react"
import Image from 'next/image';

interface CardProjectProps {
    image: string,
    title: string,
    text: string,
    link: string,
}

function CardAbout({ image, link, text, title }: CardProjectProps) {
    return (
        <section className='bg-[#1e1d30] p-4 md:p-6 rounded-lg w-full max-w-xs md:max-w-none text-white flex flex-col gap-3 md:gap-4 hover:scale-[1.02] transition-transform duration-300'>
            {image && (
                <div className='flex justify-center'>
                    <Image
                        src={image}
                        alt={title}
                        width={300}
                        height={80}
                        className='rounded-lg h-40 w-full'
                    />
                </div>
            )}

            <h3 className='text-lg md:text-xl font-semibold text-center md:text-left'>{title}</h3>

            <p className='text-sm md:text-base text-gray-300 text-center md:text-left'>
                {text}
            </p>

            <div className='mt-auto pt-2 md:pt-4 flex justify-center md:justify-start'>
                <Link
                    href={link}
                    className='flex w-fit gap-2 items-center hover:underline underline-black group text-sm md:text-base'
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    See Project
                    <Icon
                        icon={"material-symbols:arrow-forward"}
                        className='text-cyan-700 group-hover:translate-x-1 transition-transform duration-200'
                    />
                </Link>
            </div>
        </section>
    )
}

export default CardAbout