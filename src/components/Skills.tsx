import { useTranslation } from '@/hooks/useTranslation';
import { Skill } from '@/types/@types';
import { Icon } from '@iconify/react/dist/iconify.js';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Skills() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const { t } = useTranslation();

    const SKILLS: Skill[] = [
        {
            name: "React",
            icon: (props) => <Icon icon="mdi:react" {...props} />,
            level: 90,
            years: 4,
            keywords: ["Hooks", "Context", "Redux", "Zustand"],
        },
        {
            name: "Next.js",
            icon: (props) => <Icon icon="teenyicons:nextjs-outline" {...props} />,
            level: 85,
            years: 3,
            keywords: ["App Router", "SSR", "API Routes"],
        },
        {
            name: "TypeScript",
            icon: (props) => <Icon icon="devicon:typescript" {...props} />,
            level: 80,
            years: 3,
            keywords: ["Interfaces", "Generics", "Type Inference"],
        },
        {
            name: "Node.js",
            icon: (props) => <Icon icon="devicon:nodejs" {...props} />,
            level: 75,
            years: 3,
            keywords: ["Express", "REST APIs", "JWT"],
        },
        {
            name: "Tailwind CSS",
            icon: (props) => <Icon icon="devicon:tailwindcss" {...props} />,
            level: 85,
            years: 3,
            keywords: ["Utility-first", "Responsive", "Dark Mode"],
        },
        {
            name: "JavaScript",
            icon: (props) => <Icon icon="devicon:javascript" {...props} />,
            level: 90,
            years: 4,
            keywords: ["ES6+", "Async/Await", "DOM"],
        },
        {
            name: "PostgreSQL",
            icon: (props) => <Icon icon="devicon:postgresql" {...props} />,
            level: 70,
            years: 4,
            keywords: ["Schemas", "Relations", "Queries"],
        },
        {
            name: "MongoDB",
            icon: (props) => <Icon icon="devicon:mongodb" {...props} />,
            level: 65,
            years: 3,
            keywords: ["Aggregation", "Mongoose", "NoSQL"],
        },
        {
            name: "NestJS",
            icon: (props) => <Icon icon="devicon:nestjs" {...props} />,
            level: 60,
            years: 1,
            keywords: ["Modules", "Microservices", "Decorators"],
        },
        {
            name: "Git",
            icon: (props) => <Icon icon="devicon:git" {...props} />,
            level: 80,
            years: 4,
            keywords: ["GitFlow", "Rebase", "CI/CD"],
        },
        {
            name: "Remix",
            icon: (props) => <Icon icon="simple-icons:remix" {...props} />,
            level: 65,
            years: 1,
            keywords: ["Loaders", "Actions", "Nested Routes"],
        },
        {
            name: "Docker",
            icon: (props) => <Icon icon="devicon:docker" {...props} />,
            level: 50,
            years: 1,
            keywords: ["Containers", "Images", "Compose"],
        }
    ];

    return (
        <div
            ref={ref}
            className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl mx-auto justify-items-center'
        >
            {SKILLS.map((skill) => (
                <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="group relative bg-[#1e1d30] p-4 md:p-6 rounded-lg w-full max-w-[300px] sm:max-w-none text-white flex flex-col gap-3 md:gap-4 hover:scale-[1.02] transition-transform duration-300 overflow-hidden"
                >
                    <div className="flex items-center gap-3 mb-2">
                        <skill.icon className="text-2xl text-cyan-400" />
                        <h3 className="font-medium">{skill.name}</h3>
                    </div>

                    <div className="w-full bg-gray-700 rounded-full h-1.5 overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={isInView ? { width: `${skill.level}%` } : {}}
                            transition={{
                                duration: 1.5,
                                delay: 0.3,
                                type: 'spring',
                                damping: 10
                            }}
                            className="bg-cyan-500 h-full rounded-full"
                        />
                    </div>

                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ delay: 1.8 }}
                        className="text-xs text-gray-400 mt-1 block"
                    >
                        {skill.level}%
                    </motion.span>

                    {/* Keywords chips - Aparecen al hacer hover */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileHover={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 bg-[#1e1d30]/90 backdrop-blur-sm rounded-lg flex flex-col flex-wrap items-center justify-center gap-2 p-4 pointer-events-none group-hover:pointer-events-auto"
                    >
                        <p className='text-white text-lg font-extralight'>{`${t.generic.experience}: ${skill.years} ${t.generic.years}`}</p>
                        <div className='flex flex-wrap items-center justify-center gap-2'>
                            {skill?.keywords.map((keyword) => (
                                <span
                                    key={keyword}
                                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-cyan-500/20 text-cyan-400"
                                >
                                    {keyword}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    <div className="absolute inset-0 bg-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity -z-10 rounded-xl" />
                </motion.div>
            ))}
        </div>
    );
}