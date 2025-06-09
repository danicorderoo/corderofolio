import { Skill } from '@/types/@types';
import { Icon } from '@iconify/react/dist/iconify.js';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function Skills() {
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        setAnimate(true);
    }, []);

    const SKILLS: Skill[] = [
        {
            name: "React",
            icon: (props) => <Icon icon="mdi:react" {...props} />,
            level: 90,
            years: 4,
            keywords: ["Hooks", "Context", "Redux"],
        },
        // ...
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {SKILLS.map((skill) => (
                <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="group relative bg-white/5 p-4 rounded-xl border border-white/10 hover:border-cyan-400/30 transition-all"
                >
                    <div className="flex items-center gap-3 mb-2">
                        <skill.icon className="text-2xl text-cyan-400" />
                        <h3 className="font-medium">{skill.name}</h3>
                    </div>

                    <div className="w-full bg-gray-700 rounded-full h-1.5 overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: animate ? `${skill.level}%` : 0 }}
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
                        animate={{ opacity: animate ? 1 : 0 }}
                        transition={{ delay: 1.8 }}
                        className="text-xs text-gray-400 mt-1 block"
                    >
                        {skill.level}%
                    </motion.span>

                    <div className="absolute inset-0 bg-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity -z-10 rounded-xl" />
                </motion.div>
            ))}
        </div>
    );
}