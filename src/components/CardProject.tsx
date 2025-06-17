import Link from 'next/link'
import React from 'react'
import { Icon } from "@iconify/react"
import Image from 'next/image';
import { useTranslation } from '@/hooks/useTranslation';

interface CardProjectProps {
    image: string,
    title: string | undefined,
    text: string | undefined,
    link: string,
}

function CardAbout({ image, link, text, title }: CardProjectProps) {
    const { t } = useTranslation();

    return (
        <section className='bg-[#1e1d30] p-4 md:p-6 rounded-lg w-full max-w-xs md:max-w-none text-white flex flex-col gap-3 md:gap-4 hover:scale-[1.02] transition-transform duration-300'>
            {image && (
                <div className='flex justify-center'>
                    <Image
                        src={image}
                        alt={title ?? "imagen"}
                        width={300}
                        height={120}
                        className='rounded-lg h-46 w-full'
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
                    {t?.buttons.seeProject}
                    <Icon
                        icon={"material-symbols:eye-tracking-outline-rounded"}
                        className='text-cyan-700 scale-90 group-hover:scale-120 transition-transform duration-300 ease-in-out'
                    />
                </Link>
            </div>
        </section>
    )
}

export default CardAbout