import Link from "next/link";
import { Icon } from "@iconify/react";

export default function Footers() {
    return (
        <footer data-aos="fade-up"
            data-aos-delay="100" className="sticky w-full bottom-0 left-0 right-0 z-50 bg-[#1E1D30] border-t border-gray-700/50 backdrop-blur-sm">
            <div className="container mx-auto px-4 py-3">
                <div className="flex flex-wrap items-center justify-center gap-6">
                    <SocialLink
                        href="https://github.com/danicorderoo"
                        icon="mdi:github"
                        label="GitHub"
                    />
                    <SocialLink
                        href="https://www.linkedin.com/in/dcordero-ing"
                        icon="mdi:linkedin"
                        label="LinkedIn"
                    />
                    <SocialLink
                        href="https://wa.me/+584129008319"
                        icon="mdi:whatsapp"
                        label="WhatsApp"
                    />
                    <SocialLink
                        href="mailto:soydcordero@gmail.com"
                        icon="mdi:email"
                        label="Email"
                    />
                </div>
            </div>
        </footer>
    );
}

// Componente SocialLink (se mantiene igual)
function SocialLink({ href, icon, label }: { href: string; icon: string; label: string }) {
    return (
        <Link
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray-300 hover:text-cyan-400 transition-colors group"
            aria-label={label}
        >
            <Icon
                icon={icon}
                className="w-6 h-6 group-hover:scale-125 transition-transform duration-200"
            />
            <span className="sr-only">{label}</span>
        </Link>
    );
}